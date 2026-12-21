import { expect } from '@playwright/test';
import type { NinjaTraderStatusClient } from '../../api/clients/NinjaTraderStatusClient';

export class NinjaTraderStatusSteps {
    constructor(private readonly client: NinjaTraderStatusClient) { }

// Verifies unauthorized user can't access the NinjaTrader endpoint used  for live tracking
// and receives the expected error.

    async verifyUnauthorizedRequestIsRejected(
        expectedStatus: number,
        expectedError: string,
        token?: string
    ) {
        const response = await this.client.getStatus(token);

        expect(response.status()).toBe(expectedStatus);
        expect(await response.json()).toEqual({ error: expectedError });
    }
}