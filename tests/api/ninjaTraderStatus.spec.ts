import { test } from '@playwright/test';
import { NinjaTraderStatusClient } from '../../api/clients/NinjaTraderStatusClient';
import { NinjaTraderStatusSteps } from '../../steps/api/NinjaTraderStatusSteps';
import { configureStagingRequestAccess } from '../support/stagingAccess';

const EXPECTED_UNAUTHORIZED_STATUS = 401;
const EXPECTED_UNAUTHORIZED_ERROR = 'Unauthorized.';
const INVALID_DEVICE_TOKEN = 'invalid-device-token';

test.describe('NinjaTrader status API', () => {

    test.beforeEach(async ({ request, baseURL }) => {
        await configureStagingRequestAccess(request, baseURL);
    });

    test('NinjaTrader status rejects requests without a device token', async ({ request }) => {

        const statusSteps = new NinjaTraderStatusSteps(new NinjaTraderStatusClient(request));

        await statusSteps.verifyUnauthorizedRequestIsRejected(
            EXPECTED_UNAUTHORIZED_STATUS,
            EXPECTED_UNAUTHORIZED_ERROR,
        );
    });

    test('NinjaTrader status rejects requests with an invalid device token', async ({ request }) => {

        const statusSteps = new NinjaTraderStatusSteps(new NinjaTraderStatusClient(request));

        await statusSteps.verifyUnauthorizedRequestIsRejected(
            EXPECTED_UNAUTHORIZED_STATUS,
            EXPECTED_UNAUTHORIZED_ERROR,
            INVALID_DEVICE_TOKEN
        );
    });
});