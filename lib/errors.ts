export class InvalidJsonError extends Error {
  constructor() {
    super("Invalid JSON");
    this.name = "InvalidJsonError";
  }
}

export class InvalidDslStructureError extends Error {
  constructor() {
    super("Invalid DSL structure");
    this.name = "InvalidDslStructureError";
  }
}

export class InvalidNumericResultError extends Error {
  constructor() {
    super("Expression produced an invalid numeric result");
    this.name = "InvalidNumericResultError";
  }
}

export class DuplicateOperatorError extends Error {
  constructor(operator: string) {
    super(`Operator '${operator}' is already registered`);
    this.name = "DuplicateOperatorError";
  }
}

export class UnsupportedOperatorError extends Error {
  constructor(operator: string) {
    super(`Unsupported operator '${operator}'`);
    this.name = "UnsupportedOperatorError";
  }
}

export class SecurityNotFoundError extends Error {
  constructor(symbol: string) {
    super(`Security '${symbol}' not found`);
    this.name = "SecurityNotFoundError";
  }
}

export class AttributeNotFoundError extends Error {
  constructor(attributeName: string) {
    super(`Attribute '${attributeName}' not found`);
    this.name = "AttributeNotFoundError";
  }
}

export class FactNotFoundError extends Error {
  constructor(attributeName: string) {
    super(`No fact found for attribute '${attributeName}'`);
    this.name = "FactNotFoundError";
  }
}