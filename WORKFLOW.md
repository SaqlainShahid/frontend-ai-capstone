# AI Workflow Comparison

## Feature

I built the same portfolio Interview Request Form twice from commit `7c9e2dc`. Round one used only “Build a contact form for my portfolio.” Round two used an explicit explore-plan-code-verify workflow with field rules, accessibility criteria, automated tests, and build verification.

## Round One: Vague Prompt

The `round-1-vague` branch changed `app/src/App.tsx`, `App.css`, and `index.css`. It produced a polished responsive contact page with name, email, project-type, and message controls. Validation relied on browser attributes (`required`, `type="email"`, and `minLength={20}`), so errors used browser-dependent wording and were not rendered inline. Labels wrapped their controls and were visible, but invalid controls had no `aria-invalid` or `aria-describedby`. A success panel appeared after valid submission and the form reset. No test file or test script was generated. Generation took about 4 minutes and review/build correction took about 3 minutes.

## Round Two: Specified Prompt

The second workflow first inspected `App.tsx`, `index.css`, `package.json`, and `CLAUDE.md`. It added `app/src/validation/interviewRequestSchema.ts` as the single source for full-name, email, optional-company, and message constraints. `App.tsx` uses React Hook Form with `zodResolver`, explicit `htmlFor`/`id` labels, field-specific inline errors, `aria-invalid`, connected `aria-describedby`, and a polite live region for success. `App.test.tsx` proves visible-label access, required errors, invalid-email rejection, short-message rejection, successful submission, and reset behavior. `npm test -- --run` passed 5/5 tests; `npm run build` and `npm run lint` also passed. Planning and implementation took about 12 minutes; verification and correction took about 5 minutes.

## Specific Differences

Round one kept state and validation in the presentation component and relied on native constraint validation. Round two separates the Zod schema, gives every failure deterministic copy, links errors programmatically, includes the optional company field and maximum lengths, and preserves feedback in an `aria-live="polite"` region. Round one had zero automated tests; round two has five interaction tests and a configured jsdom/Vitest environment.

## AI Mistake Caught

The first Round Two test run exposed missing DOM cleanup between tests. Rendered forms accumulated, so queries found multiple “Send request” buttons and four tests failed. Adding an explicit Testing Library `cleanup()` in `src/test/setup.ts` fixed the isolation problem. The initial Vitest fork pool also timed out on this Windows environment; single-thread configuration made the run reliable.

## Review Effort and Lesson

The precise prompt required more implementation time but reduced ambiguity: acceptance criteria became executable tests instead of manual assumptions. The resulting repository rules now require schema-based form validation, programmatic labels and ARIA error links, live-region feedback, and both invalid and valid submission tests before build completion.
