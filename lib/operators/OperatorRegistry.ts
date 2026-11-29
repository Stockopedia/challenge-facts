import type { OperatorStrategy } from "./operatorStrategy";
import { DuplicateOperatorError, UnsupportedOperatorError } from "../errors";

export class OperatorRegistry {
  private readonly strategies = new Map<string, OperatorStrategy>();

  constructor(strategies: OperatorStrategy[]) {
    for (const strategy of strategies) {
      this.register(strategy);
    }
  }

  register(strategy: OperatorStrategy): void {
    if (this.strategies.has(strategy.operator)) {
      throw new DuplicateOperatorError(strategy.operator);
    }

    this.strategies.set(strategy.operator, strategy);
  }

  get(operator: string): OperatorStrategy {
    const strategy = this.strategies.get(operator);

    if (!strategy) {
      throw new UnsupportedOperatorError(operator);
    }

    return strategy;
  }
}
