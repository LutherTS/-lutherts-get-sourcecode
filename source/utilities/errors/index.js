import { makeErrorTypeError } from "@lutherts/error-handling";

import {
  // error statuses library
  GETSOURCECODEFROMCODE_ERROR_B_STATUS,
  GETSOURCECODEFROMPATH_ERROR_B_STATUS,
  // argument identifiers
  CODE_IDENTIFIER,
  ABSOLUTE_PATH_IDENTIFIER,
} from "../../comment-variables/items.js";

/* library errors */

/** @public */
export const makeGetSourceCodeFromCodeErrorB = (/** @type {string} */ code) => {
  const message = /** @type {const} */ (`\`${CODE_IDENTIFIER}\`: \n${code}`);
  const status = GETSOURCECODEFROMCODE_ERROR_B_STATUS;

  return makeErrorTypeError(message, status);
};

/** @public */
export const makeGetSourceCodeFromPathErrorB = (
  /** @type {string} */ absolutePath,
) => {
  const message = /** @type {const} */ (
    `\`${ABSOLUTE_PATH_IDENTIFIER}\`: \n${absolutePath}`
  );
  const status = GETSOURCECODEFROMPATH_ERROR_B_STATUS;

  return makeErrorTypeError(message, status);
};
