import { typeError } from "@lutherts/error-handling";

import {
  CODE_SUPPOSED_TO_BE_STRING_MESSAGE,
  ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
  ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
  ABSOLUTE_PATH_COULDNT_BE_READ_MESSAGE,
  JS_TS_JSX_TSX_COULDNT_BE_PARSED_MESSAGE,
  CODE_SUPPOSED_TO_BE_STRING_STATUS,
  ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS,
  ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS,
  ABSOLUTE_PATH_COULDNT_BE_READ_STATUS,
  JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS,
} from "../../comment-variables/items.js";

// import {
//   codeSupposedToBeString,
//   absolutePathSupposedToBeString,
//   absolutePathSupposedToBeAbsolute,
//   absolutePathCouldntBeRead,
//   jsTsJsxTsxCouldntBeParsed,
// } from "./messages.js";
// import {
//   CODE_NOT_STRING,
//   ABSOLUTEPATH_NOT_STRING,
//   ABSOLUTEPATH_NOT_ABSOLUTE,
//   ABSOLUTE_PATH_NOT_FOUND,
//   SOURCE_CODE_FATAL_SYNTAX,
// } from "./statuses.js";

/* error messages to error statuses */

export const errorMessages_errorStatuses = Object.freeze({
  [CODE_SUPPOSED_TO_BE_STRING_MESSAGE]: CODE_SUPPOSED_TO_BE_STRING_STATUS,
  [ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_MESSAGE]:
    ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS,
  [ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE]:
    ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS,
  [ABSOLUTE_PATH_COULDNT_BE_READ_MESSAGE]: ABSOLUTE_PATH_COULDNT_BE_READ_STATUS,
  [JS_TS_JSX_TSX_COULDNT_BE_PARSED_MESSAGE]:
    JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS,
});

/* library errors */
// These could/should actually be Comment Variables.

export const GETSOURCECODEFROMCODE_ERROR_A = `${"GETSOURCECODEFROMCODE"}_ERROR_A`; // getSourceCodeFromCode.name.toUpperCase()
export const GETSOURCECODEFROMCODE_ERROR_B = "GETSOURCECODEFROMCODE_ERROR_B";

/** @public */
export const getSourceCodeFromCodeErrorA = Object.freeze({
  message: `ERROR. \`${"getSourceCodeFromCode"}\` error.`, // getSourceCodeFromCode.name
  status: GETSOURCECODEFROMCODE_ERROR_A,
  ...typeError,
});

export const GETSOURCECODEFROMPATH_ERROR_A = `${"GETSOURCECODEFROMPATH"}_ERROR_A`;
export const GETSOURCECODEFROMPATH_ERROR_B = "GETSOURCECODEFROMPATH_ERROR_B";

/** @public */
export const getSourceCodeFromPathErrorA = Object.freeze({
  message: `ERROR. \`${"getSourceCodeFromPath"}\` error.`,
  status: GETSOURCECODEFROMPATH_ERROR_A,
  ...typeError,
});
