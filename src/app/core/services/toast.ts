import { Injectable, signal } from '@angular/core';

const TOAST_DURATION = 2500;
const FAILURE_MESSAGE = 'Das hat nicht geklappt. Bitte versuche es noch einmal.';

/** Controls the short message that confirms an action or reports an error. */
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  /** The text of the visible toast, or an empty string if none is shown. */
  readonly message = signal('');
  /** The file name of the icon in `img/icons` without its ending, or an empty string. */
  readonly icon = signal('');
  private timeoutId?: ReturnType<typeof setTimeout>;

  /**
   * Shows a toast for a short time and replaces one that is still visible.
   * @param message The text of the toast.
   * @param icon Optional file name of an icon shown to the left of the text.
   */
  showToast(message: string, icon = ''): void {
    clearTimeout(this.timeoutId);
    this.message.set(message);
    this.icon.set(icon);
    this.timeoutId = setTimeout(() => this.message.set(''), TOAST_DURATION);
  }

  /** Shows the general message for a request that failed. */
  showFailure(): void {
    this.showToast(FAILURE_MESSAGE);
  }
}
