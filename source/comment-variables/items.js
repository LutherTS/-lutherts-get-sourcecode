import {
  errorMessages,
  errorStatuses,
  errorStatusesLibrary,
  miscellaneous,
  objectIdentifiers,
  functionIdentifiers,
  argumentIdentifiers,
  propertyIdentifiers,
} from "./groups.js";

/* error messages */

export const CODE_SUPPOSED_TO_BE_STRING_MESSAGE =
  errorMessages.codeSupposedToBeString.value;
export const ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_MESSAGE =
  errorMessages.absolutePathSupposedToBeString.value;
export const ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE =
  errorMessages.absolutePathSupposedToBeAbsolute.value;
export const ABSOLUTE_PATH_COULDNT_BE_READ_MESSAGE =
  errorMessages.absolutePathCouldntBeRead.value;
export const JS_TS_JSX_TSX_COULDNT_BE_PARSED_MESSAGE =
  errorMessages.jsTsJsxTsxCouldntBeParsed.value;

/* error statuses */

/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CODE_SUPPOSED_TO_BE_STRING_STATUS */
export const CODE_SUPPOSED_TO_BE_STRING_STATUS =
  errorStatuses.codeSupposedToBeString.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS */
export const ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS =
  errorStatuses.absolutePathSupposedToBeString.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS */
export const ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS =
  errorStatuses.absolutePathSupposedToBeAbsolute.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_COULDNT_BE_READ_STATUS */
export const ABSOLUTE_PATH_COULDNT_BE_READ_STATUS =
  errorStatuses.absolutePathCouldntBeRead.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS */
export const JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS =
  errorStatuses.jsTsJsxTsxCouldntBeParsed.value;

/* error statuses library */

export const GETSOURCECODEFROMCODE_ERROR_A_STATUS =
  errorStatusesLibrary.getSourceCodeFromCodeErrorA.value;
export const GETSOURCECODEFROMCODE_ERROR_B_STATUS =
  errorStatusesLibrary.getSourceCodeFromCodeErrorB.value;

export const GETSOURCECODEFROMPATH_ERROR_A_STATUS =
  errorStatusesLibrary.getSourceCodeFromPathErrorA.value;
export const GETSOURCECODEFROMPATH_ERROR_B_STATUS =
  errorStatusesLibrary.getSourceCodeFromPathErrorB.value;

/* miscellaneous */

export const JAVASCRIPT = miscellaneous.javascript.value;
export const TYPESCRIPT = miscellaneous.typescript.value;

/* object identifiers */

export const TYPESCRIPT_AND_JSX_COMPATIBLE_IDENTIFIER =
  objectIdentifiers.typeScriptAndJSXCompatible.value;
export const NO_INLINE_CONFIG_IDENTIFIER =
  objectIdentifiers.noInlineConfig.value;

/* function identifiers */

export const GET_SOURCECODE_FROM_CODE_IDENTIFIER =
  functionIdentifiers.getSourceCodeFromCode.value;
export const GET_SOURCECODE_FROM_PATH_IDENTIFIER =
  functionIdentifiers.getSourceCodeFromPath.value;

/* argument identifiers */

export const CODE_IDENTIFIER = argumentIdentifiers.code.value;
export const ABSOLUTE_PATH_IDENTIFIER = argumentIdentifiers.absolutePath.value;

/* property identifiers */

export const PARSER_IDENTIFIER = propertyIdentifiers.parser.value;
export const PARSER_OPTIONS_IDENTIFIER =
  propertyIdentifiers.parserOptions.value;
export const P_ECMA_FEATURES_IDENTIFIER =
  propertyIdentifiers.pEcmaFeatures.value;
export const P_E_JSX_IDENTIFIER = propertyIdentifiers.pEJsx.value;
