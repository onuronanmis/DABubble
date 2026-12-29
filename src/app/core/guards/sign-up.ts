import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SignUpService } from '../services/sign-up';

/**
 * Opens the avatar page only after the sign-up form was completed.
 * @returns `true`, or the redirect to the sign-up page.
 */
export const accountDraftGuard: CanActivateFn = () => {
  return inject(SignUpService).draft() ? true : inject(Router).createUrlTree(['/sign-up']);
};
