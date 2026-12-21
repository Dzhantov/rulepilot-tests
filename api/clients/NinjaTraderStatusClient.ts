import type { APIRequestContext } from '@playwright/test';
import { NINJATRADER_STATUS_PATH } from '../../config/apiRoutes';

export class NinjaTraderStatusClient {
    constructor(private readonly request: APIRequestContext) {}

    getStatus(token?: string) {
        return this.request.get(NINJATRADER_STATUS_PATH, {
            maxRedirects: 0,
            headers: token === undefined ? undefined : { Authorization: `Bearer ${token}` },
        });
    }
};