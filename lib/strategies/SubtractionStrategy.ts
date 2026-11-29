import type { OperatorStrategy } from "../operators/operatorStrategy";

export class SubtractionStrategy implements OperatorStrategy {
  readonly operator = "-";

  execute(left: number, right: number): number {
    return left - right;
  }
}
