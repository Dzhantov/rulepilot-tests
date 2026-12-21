import type { APIRequestContext } from '@playwright/test';
import type { WaitlistRequest } from '../builders/WaitlistRequestBuilder';
import { WAITLIST_PATH } from '../../config/apiRoutes';

export class WaitlistClient {
    constructor(private readonly request: APIRequestContext) { }

    submit(payload: WaitlistRequest) {
        return this.request.post(WAITLIST_PATH, {
            data: payload,
            maxRedirects: 0,
        });
    };
}