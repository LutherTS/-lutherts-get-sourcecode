export const frTemplateFunctions = {
  // #PARSEROBJECTS#
  parserObjects: {
    beforeComposed: (/** @type {string} */ string) => {
      const parts = string.split("§");
      const part1 = parts[1];
      const part2 = parts[2];

      return /** @type {const} */ (
        `Objet \`${part1}\` pour instances de classes \`ESLint\` et \`Linter\` ${part2}`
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
        `Obtient l'$COMMENT#FR#COMPOSEDVARIABLESEXCLUSIVES#ESLINTSOURCECODE à partir de ${part1}`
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
        `$COMMENT#FR#COMPOSEDVARIABLESEXCLUSIVES#_ASSERTS que \`$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMCODE\` ou \`$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMPATH\` ${part1} $COMMENT#FR#COMPOSEDVARIABLESEXCLUSIVES#WHENITSHOULD.`
      );
    },
    afterComposed: (/** @type {string} */ string) => string,
  },
};
