import { test } from '@playwright/test';
import { WaitlistSteps } from '../../steps/api/WaitlistSteps';
import { WaitlistClient } from '../../api/clients/WaitlistClient';
import { configureStagingRequestAccess } from '../support/stagingAccess';
import { cleanupWaitlistEntry, createWaitlistCleanupClient, verifyWaitlistCleanupPermissions } from '../support/waitlistCleanup';
import { randomUUID } from 'crypto';

const INVALID_EMAIL = 'invalid-email';
const EXPECTED_INVALID_EMAIL_STATUS = 422;
const EXPECTED_INVALID_EMAIL_ERROR = 'Invalid email.';
const EXPECTED_SUCCESS_STATUS = 200;
const WAITLIST_TEST_EMAIL_DOMAIN = 'example.test';

test.describe('Waitlist API tests', () => {

    test.beforeEach(async ({ request, baseURL }) => {
        await configureStagingRequestAccess(request, baseURL);
    });

    test('Waitlist accepts valid email', async ({ request }) => {
        
        // Generating random email on each run to avoid conflicts with existing entries in the waitlist table
        const email = `waitlist-e2e-${randomUUID()}@${WAITLIST_TEST_EMAIL_DOMAIN}`;
        const db = createWaitlistCleanupClient();
        const waitlistSteps = new WaitlistSteps(new WaitlistClient(request));

        try {
            await db.connect();
            await verifyWaitlistCleanupPermissions(db);

            // Create the record in the DB and verify it exists before cleanup.
            try {
                await waitlistSteps.verifyEmailIsAccepted(email, EXPECTED_SUCCESS_STATUS);
                await waitlistSteps.verifyEntryExists(db, email);
            } finally {
                await cleanupWaitlistEntry(db, email);
            }
            // Checking the record has been deleted from the DB by the cleanup
            await waitlistSteps.verifyEntryDoesNotExist(db, email);
        } finally {
            await db.end();
        }
    });

    test('Invalid email is rejected', async ({ request }) => {

        const waitlistSteps = new WaitlistSteps(new WaitlistClient(request));
        await waitlistSteps.verifyInvalidEmailIsRejected(
            INVALID_EMAIL,
            EXPECTED_INVALID_EMAIL_STATUS,
            EXPECTED_INVALID_EMAIL_ERROR
        );
    });

    test('Waitlist rejects request without an email', async ({ request }) => {
        const waitlistSteps = new WaitlistSteps(new WaitlistClient(request));
        await waitlistSteps.verifyInvalidEmailIsRejected(
            undefined,
            EXPECTED_INVALID_EMAIL_STATUS,
            EXPECTED_INVALID_EMAIL_ERROR
        );
    });
}) 
