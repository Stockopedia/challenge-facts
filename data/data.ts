import { Security } from "../models/security";
import securitiesJson from "./securities.json";
import factsJson from "./facts.json";
import attributesJson from "./attributes.json";
import { Attribute } from "../models/attribute";
import { Fact } from "../models/fact";

export const securities = securitiesJson satisfies Security[];
export const facts = factsJson satisfies Fact[];
export const attributes = attributesJson satisfies Attribute[];
