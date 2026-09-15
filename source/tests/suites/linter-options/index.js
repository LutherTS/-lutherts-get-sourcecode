import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // object identifiers
  NO_INLINE_CONFIG_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").NoInlineConfig} NoInlineConfig
 */

/* linterOptionsSuite */

export const linterOptionsSuite = (
  /** @type {NoInlineConfig} */ noInlineConfig,
) => {
  describe(NO_INLINE_CONFIG_IDENTIFIER, () => {
    // initial tests

    it(`should be an object`, () => {
      const noInlineConfigType = typeof noInlineConfig;
      assert.strictEqual(noInlineConfigType, "object");
    });

    it(`\`${NO_INLINE_CONFIG_IDENTIFIER}\` key's value should be true`, () => {
      assert.strictEqual(noInlineConfig?.noInlineConfig, true);
    });
  });
};
