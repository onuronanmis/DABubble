import { AbstractControl } from '@angular/forms';

/**
 * Reads the value of a form control as text.
 * @param control The form control to read.
 * @returns The text, or an empty string if the value is not a string.
 */
export function getControlText(control: AbstractControl): string {
  return typeof control.value === 'string' ? control.value : '';
}
