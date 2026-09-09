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

export const objectNames = runtimeVariables.identifiers.objects;
export const functionNames = runtimeVariables.identifiers.functions;
export const argumentNames = runtimeVariables.identifiers.arguments;
export const propertyNames = runtimeVariables.identifiers.properties;
