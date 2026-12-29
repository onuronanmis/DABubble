import { Injectable, inject, signal } from '@angular/core';
import { AccountDraft } from '../../shared/models/account-draft.model';
import { AvatarName } from '../../shared/models/profile.model';
import { AuthService, EMAIL_TAKEN_CODE } from './auth';

/** Keeps the sign-up values in memory until the avatar is chosen and the account exists. */
@Injectable({
  providedIn: 'root',
})
export class SignUpService {
  private readonly authService = inject(AuthService);
  /** The values of the sign-up form, or `null` if it was not completed yet. */
  readonly draft = signal<AccountDraft | null>(null);
  /** The last email address that was rejected because it is taken, or an empty string. */
  readonly takenEmail = signal('');

  /**
   * Creates the account from the saved values and the chosen avatar.
   * @param avatar The chosen avatar.
   * @returns The error code, or `null` if the account was created.
   */
  async createAccount(avatar: AvatarName): Promise<string | null> {
    const draft = this.draft();
    if (!draft) return null;

    const errorCode = await this.authService.signUp(draft, avatar);
    if (!errorCode) this.draft.set(null);
    if (errorCode === EMAIL_TAKEN_CODE) this.takenEmail.set(draft.email);
    return errorCode;
  }
}
