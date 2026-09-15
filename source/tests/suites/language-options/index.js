import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // object identifiers
  TYPESCRIPT_AND_JSX_COMPATIBLE_IDENTIFIER,
  // property identifiers
  PARSER_IDENTIFIER,
  PARSER_OPTIONS_IDENTIFIER,
  P_ECMA_FEATURES_IDENTIFIER,
  P_E_JSX_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").TypeScriptAndJSXCompatible} TypeScriptAndJSXCompatible
 */

/* languageOptionsSuite */

export const languageOptionsSuite = (
  /** @type {TypeScriptAndJSXCompatible} */ typeScriptAndJSXCompatible,
) => {
  describe(TYPESCRIPT_AND_JSX_COMPATIBLE_IDENTIFIER, () => {
    // initial tests

    it(`should be an object`, () => {
      const typeScriptAndJSXCompatibleType = typeof typeScriptAndJSXCompatible;
      assert.strictEqual(typeScriptAndJSXCompatibleType, "object");
    });

    it(`\`${PARSER_IDENTIFIER}\` key's value should be truthy`, () => {
      assert.strictEqual(!!typeScriptAndJSXCompatible.parser, true);
    });

    it(`\`${PARSER_OPTIONS_IDENTIFIER}\` key's value should be an object`, () => {
      const parserOptionsType =
        typeof typeScriptAndJSXCompatible?.parserOptions;
      assert.strictEqual(parserOptionsType, "object");
    });

    it(`\`${P_ECMA_FEATURES_IDENTIFIER}\` key's value should be an object`, () => {
      const pEcmaFeaturesType =
        typeof typeScriptAndJSXCompatible?.parserOptions?.ecmaFeatures;
      assert.strictEqual(pEcmaFeaturesType, "object");
    });

    it(`\`${P_E_JSX_IDENTIFIER}\` key's value should be true`, () => {
      assert.strictEqual(
        typeScriptAndJSXCompatible?.parserOptions?.ecmaFeatures?.jsx,
        true,
      );
    });
  });
};
