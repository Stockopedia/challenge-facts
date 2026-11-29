export interface Expression {
  fn: string;
  a: Operand;
  b: Operand;
}

export type Operand = string | number | Expression;

export interface DSLQuery {
  security: string;
  expression: Expression;
}
