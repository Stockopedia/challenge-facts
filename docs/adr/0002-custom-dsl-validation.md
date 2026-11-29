# 2. Validate the DSL with custom type guards

Status: Accepted

## Context

The application must distinguish malformed JSON from valid JSON that does not match the DSL
structure. Introducing a validation library such as Zod was not assumed to be permitted for this
exercise.

## Decision

Use `JSON.parse` and custom recursive type guards in `DSLValidator` instead of adding a validation
dependency. Parsing starts with `unknown`; the guards check the query and its nested operands before
returning a typed query. Malformed JSON and invalid DSL structure produce separate errors for the
UI to display.

Structure validation is separate from evaluation: the validator accepts a non-empty operator token
without checking the registry, while unsupported operators and failed security, attribute or fact
lookups are reported during evaluation.

## Alternatives and consequences

- A schema library such as Zod could centralize schemas, offer more detailed validation errors and
  reduce maintenance as the DSL grows, at the cost of an additional dependency.
- Custom guards keep the dependency footprint unchanged and are sufficient for the current small
  schema, but they must be maintained and tested alongside the TypeScript types as the DSL evolves.
- Current structure errors are generic rather than field-specific, and extra properties are
  accepted. Revisit this decision if richer diagnostics, stricter schemas or more complex
  expressions are needed.
