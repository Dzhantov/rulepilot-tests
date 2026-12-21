import { expect } from '@playwright/test';
import { buildWaitlistRequest } from '../../api/builders/WaitlistRequestBuilder';
import type { WaitlistClient } from '../../api/clients/WaitlistClient';
import { waitlistEntryExists } from '../../tests/support/waitlistCleanup';
import { Client } from 'pg';

export class WaitlistSteps {
    constructor(private readonly client: WaitlistClient) { }

    async verifyInvalidEmailIsRejected(
        email: string | undefined,
        expectedStatus: number,
        expectedError: string,
    ) {
        const payload = buildWaitlistRequest(email);
        const response = await this.client.submit(payload);

        expect(response.status()).toBe(expectedStatus);
        expect(await response.json()).toEqual({ error: expectedError });
    }

    async verifyEmailIsAccepted(email: string, expectedStatus: number) {
        const response = await this.client.submit(buildWaitlistRequest(email));

        expect(response.status()).toBe(expectedStatus);
        expect(await response.json()).toEqual({ success: true });
    }

    async verifyEntryExists(db: Client, email: string) {
        expect(await waitlistEntryExists(db, email)).toBe(true);
    }

    async verifyEntryDoesNotExist(db: Client, email: string) {
        expect(await waitlistEntryExists(db, email)).toBe(false);
    }
}
