import { describe, it } from "node:test";

import {
  // function identifiers
  GET_SOURCECODE_FROM_CODE_IDENTIFIER,
  GET_SOURCECODE_FROM_PATH_IDENTIFIER,
  // argument identifiers
  CODE_IDENTIFIER,
  ABSOLUTE_PATH_IDENTIFIER,
  // error messages
  CODE_SUPPOSED_TO_BE_STRING_MESSAGE,
  ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
  ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
} from "../../../comment-variables/items.js";

import { assertFailureWithMessage } from "../../utilities/index.js";

/**
 * @typedef {import("../../../types/index.ts").GetSourceCodeFromCode} GetSourceCodeFromCode
 * @typedef {import("../../../types/index.ts").GetSourceCodeFromPath} GetSourceCodeFromPath
 */

/* inputValidationsSuite */

export const inputValidationsSuite = (
  /** @type {GetSourceCodeFromCode} */ getSourceCodeFromCode,
  /** @type {GetSourceCodeFromPath} */ getSourceCodeFromPath,
) => {
  describe(`${GET_SOURCECODE_FROM_CODE_IDENTIFIER} - input validations`, () => {
    it(`should error if \`${CODE_IDENTIFIER}\` is not a string`, () => {
      const getSourceCodeFromCodeResults = getSourceCodeFromCode(2);
      assertFailureWithMessage(
        getSourceCodeFromCodeResults,
        CODE_SUPPOSED_TO_BE_STRING_MESSAGE,
      );
    });
  });

  describe(`${GET_SOURCECODE_FROM_PATH_IDENTIFIER} - input validations`, () => {
    it(`should error if \`${ABSOLUTE_PATH_IDENTIFIER}\` is not a string`, () => {
      const getSourceCodeFromPathResults = getSourceCodeFromPath(2);
      assertFailureWithMessage(
        getSourceCodeFromPathResults,
        ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
      );
    });

    it(`should error if \`${ABSOLUTE_PATH_IDENTIFIER}\` is not absolute`, () => {
      const getSourceCodeFromPathResults =
        getSourceCodeFromPath("does-not-exist.js");
      assertFailureWithMessage(
        getSourceCodeFromPathResults,
        ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
      );
    });
  });
};
