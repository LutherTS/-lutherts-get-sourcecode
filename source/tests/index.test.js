import { describe } from "node:test";

import {
  getSourceCodeFromCode,
  getSourceCodeFromPath,
  typeScriptAndJSXCompatible,
  noInlineConfig,
  // } from "../../source/library/index.ts"; // dev
} from "../../tsdown/library/index.mjs"; // prod

import {
  // function identifiers
  GET_SOURCECODE_FROM_CODE_IDENTIFIER,
  GET_SOURCECODE_FROM_PATH_IDENTIFIER,
} from "../comment-variables/items.js";

import { initialSuite } from "./suites/initial/index.js";
import { inputValidationsSuite } from "./suites/input-validations/index.js";
import { inputOperationsSuite } from "./suites/input-operations/index.js";
import { languageOptionsSuite } from "./suites/language-options/index.js";
import { linterOptionsSuite } from "./suites/linter-options/index.js";

describe(`${GET_SOURCECODE_FROM_CODE_IDENTIFIER} & ${GET_SOURCECODE_FROM_PATH_IDENTIFIER}`, () => {
  // initial tests
  initialSuite(getSourceCodeFromCode, getSourceCodeFromPath);

  // input validations tests
  inputValidationsSuite(getSourceCodeFromCode, getSourceCodeFromPath);

  // input operations tests
  inputOperationsSuite(getSourceCodeFromCode, getSourceCodeFromPath);
});

languageOptionsSuite(typeScriptAndJSXCompatible);
linterOptionsSuite(noInlineConfig);
