import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SignUpService } from '../../core/services/sign-up';
import { AuthLayout } from '../../layout/auth-layout/auth-layout';
import { AuthTitle } from '../../shared/components/auth-title/auth-title';
import { Button } from '../../shared/components/button/button';
import { InputField } from '../../shared/components/input-field/input-field';
import {
  fullNameValidator,
  passwordLengthValidator,
  requiredTextValidator,
} from '../../shared/validators/account.validators';
import { getControlText } from '../../shared/validators/control-text';
import { emailFormatValidator, normalizeEmail } from '../../shared/validators/email.validators';

const PASSWORD_MAX_LENGTH = 72;

const NAME_ERRORS: Record<string, string> = {
  required: 'Bitte schreiben Sie einen Namen.',
  nameFormat: 'Bitte geben Sie Vor- und Nachnamen ohne Ziffern ein.',
  nameLength: 'Der Name darf höchstens 60 Zeichen lang sein.',
};

const EMAIL_ERRORS: Record<string, string> = {
  required: 'Bitte geben Sie eine E-Mail-Adresse ein.',
  emailFormat: '*Diese E-Mail-Adresse ist leider ungültig.',
  emailTaken: 'Diese E-Mail-Adresse ist bereits vergeben.',
};

const PASSWORD_ERRORS: Record<string, string> = {
  required: 'Bitte geben Sie ein Passwort ein.',
  passwordLength: 'Das Passwort muss mindestens 8 Zeichen lang sein.',
  maxlength: 'Das Passwort darf höchstens 72 Zeichen lang sein.',
};

/** The first step of the sign-up: name, email, password and consent. */
@Component({
  imports: [AuthLayout, AuthTitle, Button, InputField, ReactiveFormsModule, RouterLink],
  selector: 'app-sign-up',
  styleUrl: './sign-up.scss',
  templateUrl: './sign-up.html',
})
export class SignUp {
  private readonly signUpService = inject(SignUpService);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  private readonly draft = this.signUpService.draft();

  protected readonly nameErrors = NAME_ERRORS;
  protected readonly emailErrors = EMAIL_ERRORS;
  protected readonly passwordErrors = PASSWORD_ERRORS;

  /** Filled with the saved values if the user comes back from the avatar page. */
  protected readonly form = this.formBuilder.group({
    name: [this.draft?.name ?? '', [requiredTextValidator, fullNameValidator]],
    email: [
      this.draft?.email ?? '',
      [
        requiredTextValidator,
        emailFormatValidator,
        (control: AbstractControl) => this.validateEmailIsFree(control),
      ],
    ],
    password: [
      this.draft?.password ?? '',
      [requiredTextValidator, passwordLengthValidator, Validators.maxLength(PASSWORD_MAX_LENGTH)],
    ],
    acceptPrivacy: [this.draft !== null, Validators.requiredTrue],
  });

  /** Whether all fields are valid and the privacy policy is accepted. */
  protected readonly isFormValid = toSignal(
    this.form.statusChanges.pipe(map(() => this.form.valid)),
    { initialValue: this.form.valid },
  );

  /** Shows the error of a taken email right after the way back from the avatar page. */
  constructor() {
    const emailControl = this.form.controls.email;
    if (emailControl.hasError('emailTaken')) emailControl.markAsTouched();
  }

  /** Saves the values for the next step and opens the avatar page. */
  protected async openAvatarPage(): Promise<void> {
    if (this.form.invalid) return;
    const { name, email, password } = this.form.getRawValue();

    this.signUpService.draft.set({
      name: name.trim(),
      email: normalizeEmail(email),
      password,
    });
    await this.router.navigateByUrl('/choose-avatar');
  }

  /**
   * Rejects the email address that was reported as taken.
   * @param control The email control.
   * @returns `{ emailTaken: true }` if the email is taken, otherwise `null`.
   */
  private validateEmailIsFree(control: AbstractControl): ValidationErrors | null {
    const email = normalizeEmail(getControlText(control));

    return email && email === this.signUpService.takenEmail() ? { emailTaken: true } : null;
  }
}
