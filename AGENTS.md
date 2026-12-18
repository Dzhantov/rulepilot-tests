# RulePilot test repository

- When asked for guidance or review, explain what to change. Edit files when asked to implement a change.
- Before creating or modifying Playwright specs, page objects, steps, or test helpers, read the [Playwright guide](docs/testing/playwright.md).
- Put UI assertions in `steps/`. UI specs and page objects must not import or call Playwright's `expect`. Before finishing a UI test change, check the changed specs and page objects for direct assertions.
- Do not inline test data or expected values in test bodies. Put fixed values used only by one file in named, module-level `const` declarations immediately after the imports. Reuse shared fixtures or configuration for values used across files. Read environment-specific values and credentials from environment configuration; never hard-code secrets.
- Exception for the Forgot Password flow: keep its non-secret email test data and expected messages as exported module-level constants in [ForgotPasswordPage.ts](pages/ForgotPasswordPage.ts). Import them into specs rather than moving them back into the spec.
