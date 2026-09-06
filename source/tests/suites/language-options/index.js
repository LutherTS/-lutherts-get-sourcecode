import { describe, it } from "node:test";
import assert from "node:assert";

import {
  TYPESCRIPT_AND_JSX_COMPATIBLE_NAME,
  PARSER_NAME,
  PARSER_OPTIONS_NAME,
  P_ECMA_FEATURES_NAME,
  P_E_JSX_NAME,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").TypeScriptAndJSXCompatible} TypeScriptAndJSXCompatible
 */

/* languageOptionsSuite */

export const languageOptionsSuite = (
  /** @type {TypeScriptAndJSXCompatible} */ typeScriptAndJSXCompatible,
) => {
  describe(TYPESCRIPT_AND_JSX_COMPATIBLE_NAME, () => {
    // initial tests

    it(`should be an object`, () => {
      const typeScriptAndJSXCompatibleType = typeof typeScriptAndJSXCompatible;
      assert.strictEqual(typeScriptAndJSXCompatibleType, "object");
    });

    it(`\`${PARSER_NAME}\` key's value should be truthy`, () => {
      assert.strictEqual(!!typeScriptAndJSXCompatible.parser, true);
    });

    it(`\`${PARSER_OPTIONS_NAME}\` key's value should be an object`, () => {
      const parserOptionsType =
        typeof typeScriptAndJSXCompatible?.parserOptions;
      assert.strictEqual(parserOptionsType, "object");
    });

    it(`\`${P_ECMA_FEATURES_NAME}\` key's value should be an object`, () => {
      const pEcmaFeaturesType =
        typeof typeScriptAndJSXCompatible?.parserOptions?.ecmaFeatures;
      assert.strictEqual(pEcmaFeaturesType, "object");
    });

    it(`\`${P_E_JSX_NAME}\` key's value should be true`, () => {
      assert.strictEqual(
        typeScriptAndJSXCompatible?.parserOptions?.ecmaFeatures?.jsx,
        true,
      );
    });
  });
};
