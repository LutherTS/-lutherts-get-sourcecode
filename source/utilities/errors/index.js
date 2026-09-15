import { makeErrorTypeError } from "@lutherts/error-handling";

import {
  // error statuses library
  GETSOURCECODEFROMCODE_ERROR_B_STATUS,
  GETSOURCECODEFROMPATH_ERROR_B_STATUS,
} from "../../comment-variables/items.js";

/* library errors */

/** @public */
export const makeGetSourceCodeFromCodeErrorB = (/** @type {string} */ code) => {
  const message = /** @type {const} */ (`\`code\`: \n${code}`);
  const status = GETSOURCECODEFROMCODE_ERROR_B_STATUS;

  return makeErrorTypeError(message, status);
};

/** @public */
export const makeGetSourceCodeFromPathErrorB = (
  /** @type {string} */ absolutePath,
) => {
  const message = /** @type {const} */ (`\`absolutePath\`: \n${absolutePath}`);
  const status = GETSOURCECODEFROMPATH_ERROR_B_STATUS;

  return makeErrorTypeError(message, status);
};
