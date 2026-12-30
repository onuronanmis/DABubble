import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  AuthService,
  EMAIL_NOT_CONFIRMED_CODE,
  WRONG_CREDENTIALS_CODE,
} from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';
import { AuthLayout } from '../../layout/auth-layout/auth-layout';
import { AuthTitle } from '../../shared/components/auth-title/auth-title';
import { Button } from '../../shared/components/button/button';
import { InputField } from '../../shared/components/input-field/input-field';
import { requiredTextValidator } from '../../shared/validators/account.validators';
import { emailFormatValidator, normalizeEmail } from '../../shared/validators/email.validators';
import { LoginIntro } from './components/login-intro/login-intro';

const NOT_CONFIRMED_MESSAGE = 'Bitte bestätige zuerst deine E-Mail-Adresse.';

const EMAIL_ERRORS: Record<string, string> = {
  required: 'Bitte geben Sie eine E-Mail-Adresse ein.',
  emailFormat: '*Diese E-Mail-Adresse ist leider ungültig.',
};

const PASSWORD_ERRORS: Record<string, string> = {
  required: 'Bitte geben Sie ein Passwort ein.',
  wrongCredentials: 'Falsches Passwort oder E-Mail. Bitte noch einmal versuchen.',
};

/** The start page with the login form, the guest login and the intro. */
@Component({
  imports: [AuthLayout, AuthTitle, Button, InputField, LoginIntro, ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  /** Whether the intro was already played since the app was loaded. */
  private static hasPlayedIntro = false;

  protected readonly authService = inject(AuthService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder).nonNullable;

  protected readonly isIntroVisible = signal(!Login.hasPlayedIntro);
  protected readonly emailErrors = EMAIL_ERRORS;
  protected readonly passwordErrors = PASSWORD_ERRORS;

  protected readonly form = this.formBuilder.group({
    email: ['', [requiredTextValidator, emailFormatValidator]],
    password: ['', requiredTextValidator],
  });

  /** Marks the intro as played and removes the login error once the email changes. */
  constructor() {
    const { email, password } = this.form.controls;

    Login.hasPlayedIntro = true;
    email.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => password.updateValueAndValidity());
  }

  /** Logs the user in, or shows the errors of all fields that are not filled in correctly. */
  protected async logIn(): Promise<void> {
    if (this.form.invalid) return this.form.markAllAsTouched();
    const { email, password } = this.form.getRawValue();

    await this.showResult(await this.authService.logIn(normalizeEmail(email), password));
  }

  /** Logs in without an account. */
  protected async logInAsGuest(): Promise<void> {
    await this.showResult(await this.authService.logInAsGuest());
  }

  /**
   * Opens the chat after the login, or shows why it did not work.
   * @param errorCode The error code, or `null` if the login worked.
   */
  private async showResult(errorCode: string | null): Promise<void> {
    if (!errorCode) {
      await this.router.navigateByUrl('/chat');
    } else if (errorCode === WRONG_CREDENTIALS_CODE) {
      this.form.controls.password.setErrors({ wrongCredentials: true });
      this.form.controls.password.markAsTouched();
    } else if (errorCode === EMAIL_NOT_CONFIRMED_CODE) {
      this.toastService.showToast(NOT_CONFIRMED_MESSAGE);
    } else {
      this.toastService.showFailure();
    }
  }
}
