import type { APIRequestContext, BrowserContext } from '@playwright/test';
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

function getGitHubActionsStagingOrigin(): string {
  const configuredUrl = process.env.STAGE_BASE_URL?.trim() ?? '';
  const stagingOrigin = /^https:\/\/[a-z0-9-]+-git-staging-[a-z0-9-]+\.vercel\.app\/?$/;

  if (process.env.TEST_ENV !== 'stage' || !stagingOrigin.test(configuredUrl)) {
    throw new Error('GitHub Actions requires TEST_ENV=stage and a Vercel staging URL.');
  }

  return new URL(configuredUrl).origin;
}

export async function configureStagingAccess(context: BrowserContext, baseURL?: string) {
  await configureStagingRequestAccess(context.request, baseURL);
}

export async function configureStagingRequestAccess(request: APIRequestContext, baseURL?: string) {
  if (process.env.TEST_ENV === 'prod') return;

  const origin = process.env.GITHUB_ACTIONS === 'true'
    ? getGitHubActionsStagingOrigin() : (await developmentAccess()).origin;
    
  if (baseURL !== origin && baseURL !== origin + '/') {
    throw new Error('STAGE_BASE_URL must match the staging branch of the linked Vercel project.');
  }

  // Send the secret only to the verified staging origin, never on a redirect.
  const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (!secret) {
    throw new Error('Set VERCEL_AUTOMATION_BYPASS_SECRET for staging tests.');
  }

  await request.get(origin, {
    headers: {
      'x-vercel-protection-bypass': secret,
      'x-vercel-set-bypass-cookie': 'true',
    },
    maxRedirects: 0,
  });

  const { cookies } = await request.storageState();
  const hostname = new URL(origin).hostname;
  if (!cookies.some(({ name, domain, path }) =>
    name === '_vercel_jwt' && domain === hostname && path === '/'
  )) {
    throw new Error('Vercel did not issue a staging bypass cookie.');
  }
}
