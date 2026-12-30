import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';
import { AuthLayout } from '../../layout/auth-layout/auth-layout';
import { AuthTitle } from '../../shared/components/auth-title/auth-title';
import { Button } from '../../shared/components/button/button';

/** The page after the login. It gets the channels and messages in the next steps. */
@Component({
  imports: [AuthLayout, AuthTitle, Button],
  selector: 'app-chat',
  styleUrl: './chat.scss',
  templateUrl: './chat.html',
})
export class Chat {
  protected readonly authService = inject(AuthService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  /** Ends the session and opens the login page. */
  protected async logOut(): Promise<void> {
    const errorCode = await this.authService.logOut();

    if (errorCode) return this.toastService.showFailure();
    await this.router.navigateByUrl('/');
  }
}
