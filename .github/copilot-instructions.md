# Repository Instructions

- All React forms must use React Hook Form with a Zod schema as the single validation source. Do not duplicate validation rules inside components.

- Every form field must have a visible programmatic label. Invalid fields must use `aria-invalid`, and validation messages must be connected with `aria-describedby`.

- Every form change must include tests for invalid and valid submission paths. Before completion, run `npm test -- --run` and `npm run build`.

- Do not add a UI library or production dependency unless the task explicitly requires it and the reason is documented.

- Success and error states must be communicated using an appropriate live region and must not depend only on color.
