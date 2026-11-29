import type { Security } from "../../models/security";
import type { Attribute } from "../../models/attribute";
import type { Fact } from "../../models/fact";
import {
  AttributeNotFoundError,
  FactNotFoundError,
  SecurityNotFoundError,
} from "../errors";

export class DataResolver {
  constructor(
    private readonly securities: Security[],
    private readonly attributes: Attribute[],
    private readonly facts: Fact[],
  ) {}

  getSecurityId(symbol: string): number {
    const security = this.securities.find((item) => item.symbol === symbol);

    if (!security) {
      throw new SecurityNotFoundError(symbol);
    }

    return security.id;
  }

  getAttributeValue(attributeName: string, securityId: number): number {
    const attribute = this.attributes.find(
      (item) => item.name === attributeName,
    );

    if (!attribute) {
      throw new AttributeNotFoundError(attributeName);
    }

    const fact = this.facts.find(
      (item) =>
        item.security_id === securityId && item.attribute_id === attribute.id,
    );

    if (!fact) {
      throw new FactNotFoundError(attributeName);
    }

    return fact.value;
  }
}
