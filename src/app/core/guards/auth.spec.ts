import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AuthService } from '../services/auth';
import { authGuard, loggedOutGuard } from './auth';

/** An empty page for the test routes. */
@Component({ template: '' })
class Page {}

/**
 * Sets up a login page and a chat page with the guards and a fake login state.
 * @param isLoggedIn Whether someone is logged in.
 * @returns The router to test.
 */
function createRouter(isLoggedIn: boolean): Router {
  const fakeAuth = { isReady: signal(true), isLoggedIn: signal(isLoggedIn) };

  TestBed.configureTestingModule({
    providers: [
      { provide: AuthService, useValue: fakeAuth },
      provideRouter([
        { path: '', pathMatch: 'full', canActivate: [loggedOutGuard], component: Page },
        { path: 'chat', canActivate: [authGuard], component: Page },
      ]),
    ],
  });
  return TestBed.inject(Router);
}

describe('auth guards', () => {
  it('should send visitors without a session to the login page', async () => {
    const router = createRouter(false);

    await router.navigateByUrl('/chat');
    expect(router.url).toBe('/');
  });

  it('should send logged-in users to the chat', async () => {
    const router = createRouter(true);

    await router.navigateByUrl('/');
    expect(router.url).toBe('/chat');
  });
});
