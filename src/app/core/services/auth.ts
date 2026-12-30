import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthError, Session, User } from '@supabase/supabase-js';
import { AccountDraft } from '../../shared/models/account-draft.model';
import { AvatarName } from '../../shared/models/profile.model';
import { SupabaseService } from './supabase';

/** The error code for an email address that already belongs to an account. */
export const EMAIL_TAKEN_CODE = 'user_already_exists';
/** The error code for an email and password that do not belong together. */
export const WRONG_CREDENTIALS_CODE = 'invalid_credentials';
/** The error code for an account whose email address is not confirmed yet. */
export const EMAIL_NOT_CONFIRMED_CODE = 'email_not_confirmed';
const UNKNOWN_ERROR_CODE = 'unknown_error';

/** Handles all requests to Supabase Auth and provides the current session. */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(SupabaseService).client.auth;
  /** The session of the logged-in user or guest, or `null` without one. */
  readonly session = signal<Session | null>(null);
  /** Whether the stored session was checked, so guards can decide. */
  readonly isReady = signal(false);
  readonly isLoggedIn = computed(() => this.session() !== null);
  /** Whether a request is running, so forms can disable their buttons. */
  readonly isSaving = signal(false);

  /** Keeps the session in sync with Supabase Auth. */
  constructor() {
    this.auth.onAuthStateChange((_event, session) => {
      this.session.set(session);
      this.isReady.set(true);
    });
  }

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
   * Logs a user in with email and password.
   * @param email The email address in lowercase and without spaces.
   * @param password The password from the form.
   * @returns The error code, or `null` if the login worked.
   */
  async logIn(email: string, password: string): Promise<string | null> {
    return this.runRequest(() => this.auth.signInWithPassword({ email, password }));
  }

  /**
   * Logs in as a guest without email and password.
   * @returns The error code, or `null` if the login worked.
   */
  async logInAsGuest(): Promise<string | null> {
    return this.runRequest(() => this.auth.signInAnonymously());
  }

  /**
   * Ends the session in this browser.
   * @returns The error code, or `null` if the logout worked.
   */
  async logOut(): Promise<string | null> {
    return this.runRequest(() => this.auth.signOut({ scope: 'local' }));
  }

  /**
   * Runs a request and marks it as running until the answer is there.
   * @param request The Supabase Auth call to run.
   * @returns The error code, or `null` if the request worked.
   */
  private async runRequest(
    request: () => Promise<{ error: AuthError | null }>,
  ): Promise<string | null> {
    this.isSaving.set(true);
    const { error } = await request();
    this.isSaving.set(false);
    return error ? (error.code ?? UNKNOWN_ERROR_CODE) : null;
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
