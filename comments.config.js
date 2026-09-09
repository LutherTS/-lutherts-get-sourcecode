/* data */

import { data } from "./comment-variables/data/index.js";

/* myIgnoresOnly */

const myIgnoresOnly = false; // can be omitted

/* ignores */

const ignores = [
  "**/typedefs/**",
  "source/tests/suites/input-operations/files/fatal/typescript.ts",
  "source/tests/suites/input-operations/files/fatal/javascript.js",
]; // can be omitted

/* lintConfigImports */

const lintConfigImports = false; // can be omitted

/* composedVariablesExclusives */

import { enComposedVariablesExclusives } from "./comment-variables/data/en/index.js";
import { frComposedVariablesExclusives } from "./comment-variables/data/fr/index.js";

const composedVariablesExclusives = [
  ...enComposedVariablesExclusives,
  ...frComposedVariablesExclusives,
];

/* variations */

import { EN, ENGLISH, FR, FRANÇAIS } from "./comment-variables/index.js";
import { enData } from "./comment-variables/data/en/index.js";
import tsConfigJson from "./tsconfig.json" with { type: "json" };

const variations = Object.freeze({
  variants: Object.freeze({
    [EN]: Object.freeze({ label: ENGLISH }),
    [FR]: Object.freeze({ label: FRANÇAIS }),
  }),
  variant: EN,
  referenceData: enData,
  referenceVariant: EN,
  allowIncompleteVariations: false,
  public: [EN, FR], // can be omitted, otherwise must include `variations.referenceVariant` as its first element
  docCommandData: Object.freeze({
    declarationDir: tsConfigJson.compilerOptions.declarationDir,
    rootDir: tsConfigJson.compilerOptions.rootDir,
  }), // can be omitted
});

/* libraries */

import { resolvedPublicData as getSourceCodeCommentVariablesData } from "./comments.config.public.mjs";

import { commentVariablesData as errorHandlingCommentVariablesData } from "@lutherts/error-handling";
import errorHandlingCommentVariablesDataIntl from "./comment-variables/miscellaneous/librairies/error-handling-0.2.8.intl.json" with { type: "json" };

const libraries = {
  [getSourceCodeCommentVariablesData.libraryKey]:
    getSourceCodeCommentVariablesData.libraryVariations.FR,

  [errorHandlingCommentVariablesData.libraryKey]:
    // errorHandlingCommentVariablesData.libraryVariations.EN,
    errorHandlingCommentVariablesDataIntl.EN,
}; // can be omitted

/* sharedVariables */

const sharedVariables = {
  [errorHandlingCommentVariablesData.libraryKey]:
    // errorHandlingCommentVariablesData.libraryVariations,
    errorHandlingCommentVariablesDataIntl,
}; // can be omitted

/* templateFunctions */

import { atHandTemplateFunction as atHand } from "@lutherts/error-handling";

const templateFunctions = {
  [EN]: {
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
  },
}; // can be omitted

/* config */

const config = {
  data,
  myIgnoresOnly,
  ignores,
  lintConfigImports,
  composedVariablesExclusives,
  variations,
  libraries,
  sharedVariables,
  templateFunctions,
};

export default config;
