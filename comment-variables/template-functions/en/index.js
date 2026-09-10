import { atHandTemplateFunction as atHand } from "@lutherts/error-handling";

export const enTemplateFunctions = {
  // #ATHAND#
  atHand,
  // #PARSEROBJECTS#
  parserObjects: {
    beforeComposed: (/** @type {string} */ string) => {
      const parts = string.split("§");
      const part1 = parts[1];
      const part2 = parts[2];

      return /** @type {const} */ (
        `\`${part1}\` object for instances of the \`ESLint\` and \`Linter\` classes ${part2}`
      );
    },
    afterComposed: (/** @type {string} */ string) => string,
  },
  // #DEFGETSOURCECODEFROM#
  defGetSourceCodeFrom: {
    beforeComposed: (/** @type {string} */ string) => {
      const parts = string.split("§");
      const part1 = parts[1];

      return /** @type {const} */ (
        `Gets the $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#ESLINTSOURCECODE from its ${part1}`
      );
    },
    afterComposed: (/** @type {string} */ string) => string,
  },
  // #DEFASSERT#
  defAssert: {
    beforeComposed: (/** @type {string} */ string) => {
      const parts = string.split("§");
      const part1 = parts[1];

      return /** @type {const} */ (
        `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#_ASSERTS that \`$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMCODE\` or \`$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMPATH\` ${part1} $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#WHENITSHOULD.`
      );
    },
    afterComposed: (/** @type {string} */ string) => string,
  },

  // #LIBRARYSTATUSES#
  libraryStatuses: {
    beforeComposed: (/** @type {string} */ string) => string,
    afterComposed: (/** @type {string} */ string) => {
      const parts = string.split("§");
      const part1 = parts[1];
      const part2 = parts[2];

      return /** @type {const} */ (`${part1.toUpperCase()}${part2}`);
    },
  },
};
