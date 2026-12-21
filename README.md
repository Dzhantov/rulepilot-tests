# RulePilot UI and API Tests

NOTE! This public repository demonstrates the test framework. Running the suite against RulePilot requires authorized access to its staging deployment. Copy .env.example to .env and configure the required staging URL and Vercel automation bypass secret. These values are intentionally omitted from the repository. Do not run this suite against production or staging.

## Test environments and authorized use

This repository is public so contributors can review the test framework
and suggest changes. Public access to the code does not grant permission
to run automated tests against RulePilot-hosted environments.

- **Staging:** The full UI suite is intended for authorized maintainers
  with approved staging access and dedicated test accounts.
- **Production:** Do not run this suite against live RulePilot.
  Production checks are handled separately by the team's scheduled
  internal workflows.
- **External contributors:** You can review the code, propose test changes,
  and run `npm ci` followed by `npm run typecheck` without connecting to
  staging or production.

Hosted environment URLs, access secrets, and test account credentials
are not provided by this repository.

UI and API tests for RulePilot, built with Playwright and TypeScript.
The suite covers public navigation and key authentication flows.

## Framework structure

| Layer | Responsibility |
| --- | --- |
| [Specs](./tests/ui/) | Follow the test case scenario |
| [Page Objects](./pages/) | Define locators and actions such as opening a page, filling fields, or clicking a link. |
| [Steps](./steps/) | Group reusable flows and own UI/API assertions. Specs call named verification methods instead of using `expect` directly in the spec files. |
| [Test support](./tests/support/) | Handles shared setup, including access to the protected staging deployment. |
| [Configuration](./config/) | Holds shared application routes. |

For example, the short-password sign-up spec opens the registration page,
submits the form through the Page Object, and calls a Steps method to verify
the validation message. The spec reads as a scenario without exposing
selectors or assertion details.

## AI-assisted contributions

[AGENTS.md](./AGENTS.md) gives coding agents the repository-specific
instructions for working on this test suite. Before changing tests,
read the [Playwright guide](./docs/testing/playwright.md).

- Specs describe user scenarios. Page Objects own locators and actions.
  Steps own UI assertions, so specs and Page Objects do not call `expect`.
- Keep fixed test inputs and expected values in named constants rather
  than inline in test bodies. The Forgot Password flow keeps its
  non-secret test emails and expected messages in `ForgotPasswordPage.ts`.
- Read environment-specific values and credentials from environment
  variables. Never hard-code or commit secrets.
- When asked for guidance or review, explain what to change. Edit files
  when implementation is requested.
  
## Run locally

1. Run `npm ci` and `npx playwright install chromium`.
2. Copy `.env.example` to `.env` and configure the target environment.
   For staging, set the Vercel automation bypass secret. The successful
   sign-in test also needs `TEST_SIGN_IN_EMAIL` and `TEST_SIGN_IN_PASSWORD`.
   Keep real credentials out of Git.
3. Run `npm test` for the suite or `npm test -- tests/ui/signUp.spec.ts`
   for a single spec.
4. Run `npm run typecheck` to check TypeScript.
