import type { BrowserContext } from '@playwright/test';
import { getVercelOidcToken } from '@vercel/oidc';

async function developmentAccess() {
  try {
    const token = await getVercelOidcToken({ expirationBufferMs: 60_000 });
    const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString());
    const slug = /^[a-z0-9-]+$/;
    if (
      claims.environment !== 'development' ||
      typeof claims.project !== 'string' || !slug.test(claims.project) ||
      typeof claims.owner !== 'string' || !slug.test(claims.owner) ||
      !Number.isFinite(claims.exp) || claims.exp * 1000 <= Date.now()
    ) {
      throw new Error();
    }

    // Vercel validates the signature. Use the claims only to pin the recipient.
    const origin = `https://${claims.project}-git-staging-${claims.owner}.vercel.app`;
    return { token, origin };
  } catch {
    // Never pass SDK errors containing authentication details to the reporter.
    throw new Error('Staging requires Vercel CLI login and a linked project. Run npx vercel login and check npx vercel link.');
  }
}

export async function configureStagingAccess(context: BrowserContext, baseURL?: string) {
  if (process.env.TEST_ENV === 'prod') return;

  const { origin } = await developmentAccess();
  if (baseURL !== origin && baseURL !== origin + '/') {
    throw new Error('STAGE_BASE_URL must match the staging branch of the linked Vercel project.');
  }

  // Never use global headers: third-party requests and redirects must not inherit the token.
  const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (!secret) {
    throw new Error('Set VERCEL_AUTOMATION_BYPASS_SECRET for staging tests.');
  }

  await context.request.get(origin, {
    headers: {
      'x-vercel-protection-bypass': secret,
      'x-vercel-set-bypass-cookie': 'true',
    },
    maxRedirects: 0,
  });

  const cookies = await context.cookies(origin);
  if (!cookies.some(({ name }) => name === '_vercel_jwt')) {
    throw new Error('Vercel did not issue a staging bypass cookie.');
  };
}
