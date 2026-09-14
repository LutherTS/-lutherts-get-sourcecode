import { resolvedConfigData as commentVariablesData } from "../../comments.config.mjs";

/* runtimeVariables */

const runtimeVariables =
  commentVariablesData.en.composedVariablesExclusives.runtimeVariables;

/* errors */

export const errorMessages = runtimeVariables.errors.messages;
export const errorStatuses = runtimeVariables.errors.statuses;
export const errorStatusesLibrary = runtimeVariables.errors.statuses.library;

/* miscellaneous */

export const miscellaneous = runtimeVariables.miscellaneous;

/* identifiers */

export const objectIdentifiers = runtimeVariables.identifiers.objects;
export const functionIdentifiers = runtimeVariables.identifiers.functions;
export const argumentIdentifiers = runtimeVariables.identifiers.arguments;
export const propertyIdentifiers = runtimeVariables.identifiers.properties;
