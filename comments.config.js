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

const variations = /** @type {const} */ ({
  variants: {
    [EN]: { label: ENGLISH },
    [FR]: { label: FRANÇAIS },
  },
  variant: EN,
  referenceData: enData,
  referenceVariant: EN,
  allowIncompleteVariations: true,
  public: [EN, FR], // can be omitted, otherwise must include `variations.referenceVariant` as its first element
  docCommandData: {
    declarationDir: tsConfigJson.compilerOptions.declarationDir,
    rootDir: tsConfigJson.compilerOptions.rootDir,
  }, // can be omitted
});

/* libraryVariables */

import { resolvedPublicData as getSourceCodeCommentVariablesData } from "./comments.config.public.mjs";

import errorHandlingCommentVariablesData from "@lutherts/error-handling/comments.config.public.json" with { type: "json" };

const libraryVariables = {
  [getSourceCodeCommentVariablesData.libraryKey]:
    getSourceCodeCommentVariablesData.libraryVariations,

  [errorHandlingCommentVariablesData.libraryKey]:
    errorHandlingCommentVariablesData.libraryVariations,
}; // can be omitted

/* otherVariations */

const otherVariations = {
  variants: {
    [EN]: ["en"],
    [FR]: ["fr"],
  },
  variant: FR,
};

/* sharedVariables */ // will be removed and handled via `libraryVariables`

const sharedVariables = {
  [errorHandlingCommentVariablesData.libraryKey]:
    errorHandlingCommentVariablesData.libraryVariations,
  // errorHandlingCommentVariablesDataIntl,
}; // can be omitted

/* templateFunctions */

import { templateFunctions } from "./comment-variables/template-functions/index.js"; // can be omitted

/* runtimeVariables */

import { runtimeVariables } from "./comment-variables/runtime-variables/index.js"; // can be omitted

/* config */

const config = {
  data,
  myIgnoresOnly,
  ignores,
  lintConfigImports,
  composedVariablesExclusives,
  variations,
  libraryVariables,
  otherVariations,
  sharedVariables,
  templateFunctions,
  runtimeVariables,
};

export default config;
