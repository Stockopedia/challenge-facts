import type { DataResolver } from "../resolvers/DataResolver";
import type { OperatorRegistry } from "../operators/OperatorRegistry";
import type { DSLQuery, Operand } from "./types";
import { InvalidNumericResultError } from "../errors";

export class ExpressionInterpreter {
  constructor(
    private readonly dataResolver: DataResolver,
    private readonly operatorRegistry: OperatorRegistry,
  ) {}

  evaluate(query: DSLQuery): number {
    const securityId = this.dataResolver.getSecurityId(query.security);

    return this.evaluateOperand(query.expression, securityId);
  }

  private evaluateOperand(operand: Operand, securityId: number): number {
    if (typeof operand === "string") {
      return this.dataResolver.getAttributeValue(operand, securityId);
    }

    if (typeof operand === "number") {
      return operand;
    }

    const left = this.evaluateOperand(operand.a, securityId);
    const right = this.evaluateOperand(operand.b, securityId);

    const strategy = this.operatorRegistry.get(operand.fn);

    const result = strategy.execute(left, right);

    if (!Number.isFinite(result)) {
      throw new InvalidNumericResultError();
    }

    return result;
  }
}
