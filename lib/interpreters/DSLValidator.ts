import type { DSLQuery, Expression, Operand } from "./types";
import { InvalidDslStructureError, InvalidJsonError } from "../errors";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const isExpression = (value: unknown): value is Expression => {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.fn === "string" &&
    value.fn.length > 0 &&
    isOperand(value.a) &&
    isOperand(value.b)
  );
};

const isOperand = (value: unknown): value is Operand => {
  if (typeof value === "string") {
    return value.length > 0;
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  return isExpression(value);
};

const isDSLQuery = (value: unknown): value is DSLQuery => {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.security === "string" &&
    value.security.length > 0 &&
    isExpression(value.expression)
  );
};

export class DSLValidator {
  parse(input: string): DSLQuery {
    let parsed: unknown;

    try {
      parsed = JSON.parse(input);
    } catch {
      throw new InvalidJsonError();
    }

    if (!isDSLQuery(parsed)) {
      throw new InvalidDslStructureError();
    }

    return parsed;
  }
}
