import { securities, attributes, facts } from '../data/data'
import { DataResolver } from "./resolvers/DataResolver"

import { SubtractionStrategy } from "./strategies/SubtractionStrategy";
import { OperatorRegistry } from "./operators/OperatorRegistry";

import { DSLValidator } from "./interpreters/DSLValidator";
import { ExpressionInterpreter } from "./interpreters/ExpressionInterpreter";

const dataResolver = new DataResolver(
  securities,
  attributes,
  facts
);

const operatorRegistry = new OperatorRegistry([
  new SubtractionStrategy(),
]);

const validator = new DSLValidator();

const interpreter = new ExpressionInterpreter(
  dataResolver,
  operatorRegistry
);

export const runDSL = (input: string): number => {
  const query = validator.parse(input);

  return interpreter.evaluate(query);
};