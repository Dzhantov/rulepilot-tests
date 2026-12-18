---
name: write-playwright-tests
description: Create, update, or review Playwright tests in the RulePilot test repository, including test data, page objects, steps, and test support.
---

# Write Playwright tests

1. Read the [repository Playwright guide](../../../docs/testing/playwright.md) and inspect the nearest similar spec and its helpers before proposing or editing code.
2. Identify the user-visible outcome the spec must prove. Reuse existing page objects, steps, and staging setup where they fit.
3. Review values in the test body: move fixed, file-specific inputs and expected values into named module-level constants directly after imports. Use shared fixtures or configuration for shared values and environment configuration for URLs specific to a deployment and for credentials. Do not treat test titles or locator labels as test data.
4. When implementing changes, validate the affected spec and report what ran. When asked only for guidance or review, explain the changes without editing files.
