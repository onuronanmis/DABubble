import { Routes } from '@angular/router';
import { accountDraftGuard } from './core/guards/sign-up';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sign-up' },
  {
    path: 'sign-up',
    loadComponent: () => import('./pages/sign-up/sign-up').then((m) => m.SignUp),
    title: 'Konto erstellen – DABubble',
  },
  {
    path: 'choose-avatar',
    canActivate: [accountDraftGuard],
    loadComponent: () => import('./pages/choose-avatar/choose-avatar').then((m) => m.ChooseAvatar),
    title: 'Avatar wählen – DABubble',
  },
  { path: '**', redirectTo: '' },
];
