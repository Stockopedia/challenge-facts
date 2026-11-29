# 1. Use operator strategies and a registry

Status: Accepted

## Context

The DSL requires one arithmetic operator and a clear way to add more. Expressions can be nested,
so operator selection and execution must work at every level.

## Decision

Represent each operator with an `OperatorStrategy` implementation containing its DSL token and an
`execute` method. Register instances in `OperatorRegistry` when constructing the interpreter.
The interpreter evaluates operands recursively, looks up the strategy by token and executes it.
Subtraction is the currently registered operator.

This separates arithmetic from traversal, data resolution and operator lookup. It supports the
single-responsibility and open/closed principles: adding another binary operator normally means
adding a strategy and registering it, without changing the interpreter's evaluation logic.
See the [extension guide](../../README.md#extending-the-operator-registry).

## Alternatives and consequences

- A map of tokens to functions could provide the same extensibility with less code. The strategy
  interface was chosen to make the operator contract explicit and group each token with its
  implementation; classes are not required to achieve SOLID principles.
- Strategies and the registry add indirection and boilerplate for a single operation. New
  operators must still be registered, and duplicate or unsupported tokens produce explicit errors.
- The current contract accepts two numeric operands. Operators requiring a different number or
  kind of arguments would also require changes to the DSL types, validator and interpreter.
