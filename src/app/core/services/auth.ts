import { Injectable, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { AccountDraft } from '../../shared/models/account-draft.model';
import { AvatarName } from '../../shared/models/profile.model';
import { SupabaseService } from './supabase';

/** The error code for an email address that already belongs to an account. */
export const EMAIL_TAKEN_CODE = 'user_already_exists';
const UNKNOWN_ERROR_CODE = 'unknown_error';

/** Handles all requests to Supabase Auth. */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(SupabaseService).client.auth;
  /** Whether a request is running, so forms can disable their buttons. */
  readonly isSaving = signal(false);

  /**
   * Creates an account. The database adds the profile with the name and the avatar.
   * @param account The checked values of the sign-up form.
   * @param avatar The chosen avatar.
   * @returns The error code, or `null` if the account was created.
   */
  async signUp(account: AccountDraft, avatar: AvatarName): Promise<string | null> {
    const { name, email, password } = account;

    this.isSaving.set(true);
    const { data, error } = await this.auth.signUp({
      email,
      password,
      options: { data: { name, avatar } },
    });
    if (data.session) await this.auth.signOut({ scope: 'local' });
    this.isSaving.set(false);
    if (error) return error.code ?? UNKNOWN_ERROR_CODE;
    return this.isEmailTaken(data.user) ? EMAIL_TAKEN_CODE : null;
  }

  /**
   * Detects a taken email while email confirmation is on. Supabase then reports no error,
   * but returns a user without identities.
   * @param user The user from the sign-up response.
   * @returns `true` if the email already belongs to an account.
   */
  private isEmailTaken(user: User | null): boolean {
    return user?.identities?.length === 0;
  }
}
