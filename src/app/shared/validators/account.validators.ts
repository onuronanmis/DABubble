import { AbstractControl, ValidationErrors } from '@angular/forms';
import { getControlText } from './control-text';

const NAME_MAX_LENGTH = 60;
const PASSWORD_MIN_LENGTH = 8;

/**
 * Checks that a field contains more than spaces.
 * @param control The form control to check.
 * @returns `{ required: true }` if the field is empty, otherwise `null`.
 */
export function requiredTextValidator(control: AbstractControl): ValidationErrors | null {
  return getControlText(control).trim() ? null : { required: true };
}

/**
 * Checks that a name has a first and last name, no digits and is not too long.
 * @param control The form control to check.
 * @returns `{ nameFormat: true }` or `{ nameLength: true }`, or `null` if the name is valid.
 */
export function fullNameValidator(control: AbstractControl): ValidationErrors | null {
  const name = getControlText(control).trim();
  const hasTwoWords = /\s/.test(name);
  const hasDigit = /\d/.test(name);

  if (!name) return null;
  if (!hasTwoWords || hasDigit) return { nameFormat: true };
  return name.length > NAME_MAX_LENGTH ? { nameLength: true } : null;
}

/**
 * Checks that a password is long enough.
 * @param control The form control to check.
 * @returns `{ passwordLength: true }` if the password is too short, otherwise `null`.
 */
export function passwordLengthValidator(control: AbstractControl): ValidationErrors | null {
  const password = getControlText(control);

  return !password || password.length >= PASSWORD_MIN_LENGTH ? null : { passwordLength: true };
}
