import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, EMAIL_TAKEN_CODE } from '../../core/services/auth';
import { SignUpService } from '../../core/services/sign-up';
import { ToastService } from '../../core/services/toast';
import { AuthLayout } from '../../layout/auth-layout/auth-layout';
import { AuthTitle } from '../../shared/components/auth-title/auth-title';
import { AvatarPicker } from '../../shared/components/avatar-picker/avatar-picker';
import { Button } from '../../shared/components/button/button';
import { AvatarName } from '../../shared/models/profile.model';

const SUCCESS_MESSAGE = 'Konto erfolgreich erstellt!';
const FAILURE_MESSAGE = 'Das hat nicht geklappt. Bitte versuche es noch einmal.';

/** The second step of the sign-up: choosing an avatar and creating the account. */
@Component({
  imports: [AuthLayout, AuthTitle, AvatarPicker, Button],
  selector: 'app-choose-avatar',
  styleUrl: './choose-avatar.scss',
  templateUrl: './choose-avatar.html',
})
export class ChooseAvatar {
  protected readonly authService = inject(AuthService);
  private readonly signUpService = inject(SignUpService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly userName = this.signUpService.draft()?.name ?? '';
  protected readonly selectedAvatar = signal<AvatarName | null>(null);
  protected readonly canContinue = computed(
    () => this.selectedAvatar() !== null && !this.authService.isSaving(),
  );

  /** Creates the account and shows whether it worked. */
  protected async createAccount(): Promise<void> {
    const avatar = this.selectedAvatar();
    if (!avatar || !this.canContinue()) return;

    const errorCode = await this.signUpService.createAccount(avatar);
    await this.showResult(errorCode);
  }

  /**
   * Opens the start page after success, or the form again if the email is taken.
   * @param errorCode The error code, or `null` if the account was created.
   */
  private async showResult(errorCode: string | null): Promise<void> {
    if (errorCode === EMAIL_TAKEN_CODE) {
      await this.router.navigateByUrl('/sign-up');
      return;
    }
    this.toastService.showToast(errorCode ? FAILURE_MESSAGE : SUCCESS_MESSAGE);
    if (!errorCode) await this.router.navigateByUrl('/');
  }
}
