import { Routes } from '@angular/router';
import { authGuard, loggedOutGuard } from './core/guards/auth';
import { accountDraftGuard } from './core/guards/sign-up';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canActivate: [loggedOutGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
    title: 'Anmeldung – DABubble',
  },
  {
    path: 'sign-up',
    canActivate: [loggedOutGuard],
    loadComponent: () => import('./pages/sign-up/sign-up').then((m) => m.SignUp),
    title: 'Konto erstellen – DABubble',
  },
  {
    path: 'choose-avatar',
    canActivate: [loggedOutGuard, accountDraftGuard],
    loadComponent: () => import('./pages/choose-avatar/choose-avatar').then((m) => m.ChooseAvatar),
    title: 'Avatar wählen – DABubble',
  },
  {
    path: 'chat',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/chat/chat').then((m) => m.Chat),
    title: 'Chat – DABubble',
  },
  { path: '**', redirectTo: '' },
];
