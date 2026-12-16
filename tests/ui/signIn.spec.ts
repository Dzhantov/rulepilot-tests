import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage';
import { LandingSteps } from '../../steps/LandingPageSteps';
import { configureStagingAccess } from '../support/stagingAccess';

test.describe('SignIn tests', async () => {

    test.beforeEach(async ({ context, baseURL }) => {
    await configureStagingAccess(context, baseURL);
  });

  
})