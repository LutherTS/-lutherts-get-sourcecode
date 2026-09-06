import {
  errorMessages,
  errorStatuses,
  variableNames,
  functionNames,
  argumentNames,
  keyNames,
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

/* variable names */

export const TYPESCRIPT_AND_JSX_COMPATIBLE_NAME =
  variableNames.typeScriptAndJSXCompatible.value;
export const NO_INLINE_CONFIG_NAME = variableNames.noInlineConfig.value;

/* string names */

/* function names */

export const GET_SOURCECODE_FROM_CODE_NAME =
  functionNames.getSourceCodeFromCode.value;
export const GET_SOURCECODE_FROM_PATH_NAME =
  functionNames.getSourceCodeFromPath.value;

/* argument names */

export const CODE_NAME = argumentNames.code.value;
export const ABSOLUTE_PATH_NAME = argumentNames.absolutePath.value;

/* key names */

export const SUCCESS_NAME = keyNames.success.value;
export const TYPE_NAME = keyNames.type.value;
export const ERRORS_NAME = keyNames.errors.value;

/* boolean names */

export const TRUE_NAME = booleanNames.true.value;
export const FALSE_NAME = booleanNames.false.value;
