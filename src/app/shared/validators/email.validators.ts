import { AbstractControl, ValidationErrors } from '@angular/forms';
import { getControlText } from './control-text';

const EMAIL_PATTERN = /^[a-z0-9_%+'-]+(\.[a-z0-9_%+'-]+)*@([a-z0-9]+(-+[a-z0-9]+)*\.)+[a-z]{2,}$/;

/**
 * Brings an email address into the form in which it is checked and saved.
 * @param email The email address as the user typed it.
 * @returns The email address in lowercase and without spaces around it.
 */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Checks the format of an email address. Spaces around it are ignored.
 * @param control The form control to check.
 * @returns `{ emailFormat: true }` if the email is invalid, otherwise `null`.
 */
export function emailFormatValidator(control: AbstractControl): ValidationErrors | null {
  const email = normalizeEmail(getControlText(control));

  return !email || EMAIL_PATTERN.test(email) ? null : { emailFormat: true };
}
