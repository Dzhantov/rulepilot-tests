# Playwright testing guide

## Where code belongs

- [UI specs](../../tests/ui/) describe user scenarios and call verification methods from Steps instead of importing or calling `expect`. Keep smoke tests focused on visible behavior and navigation, not HTTP status codes.
- [Page objects](../../pages/) own page locators and actions, not assertions. Prefer role- or label-based locators and reuse the ones already defined.
- [Steps](../../steps/) own UI assertions and compose reusable multi-action flows. Pass expected values from the spec and expose only the read-only locators needed by Steps.
- [Test support](../../tests/support/) contains shared setup. Reuse the [staging access helper](../../tests/support/stagingAccess.ts) before the first navigation in a staging browser context. Deployment access and signing into the application are separate.

## Where test values belong

| Value | Location |
| --- | --- |
| Expected route, expected message, or fixed input specific to one spec | Named top-level `const` immediately below imports, e.g. `const EXPECTED_SIGN_UP_URL = '/sign-up';` |
| Forgot Password test emails and expected messages | Exported module-level constants in [ForgotPasswordPage.ts](../../pages/ForgotPasswordPage.ts), even when currently used by only one spec |
| Test data genuinely shared across specs | Reuse an existing fixture or shared test data module where appropriate |
| Base URL, environment-dependent accounts, or credentials | Environment configuration; use [the example environment file](../../.env.example) for documented settings and never commit real secrets |
| Element name or label used to locate a control | Keep it with the locator; no need to extract every locator string or test title into a constant |

Keep values generated for each test inside that test or its fixture. A top-level constant is for fixed values, not state that must be fresh for each run.

## Verify the intended behavior

- For landing-page navigation, click the relevant link and assert the expected destination. A successful click alone doesn't verify where the link leads.
- For successful sign-in, start on the sign-in page and verify an authenticated-only outcome after submitting valid test credentials. Merely seeing the sign-in form isn't proof of authentication.
- Run the affected spec with `npm test -- <spec-path>` and use `npm run typecheck` for TypeScript changes. If staging access or test credentials prevent a run, report that rather than claiming the test passed.
