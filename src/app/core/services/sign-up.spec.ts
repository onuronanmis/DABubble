import { TestBed } from '@angular/core/testing';
import { AuthService, EMAIL_TAKEN_CODE } from './auth';
import { SignUpService } from './sign-up';

const TEST_DRAFT = { name: 'Test Person', email: 'test@test.de', password: 'geheim-1234' };

/**
 * Creates the service with a saved draft and a fake answer from Supabase Auth.
 * @param errorCode The error code that the fake request returns.
 * @returns The service to test.
 */
function createSignUpService(errorCode: string | null): SignUpService {
  const fakeAuth = { signUp: () => Promise.resolve(errorCode) };

  TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: fakeAuth }] });
  const signUpService = TestBed.inject(SignUpService);
  signUpService.draft.set(TEST_DRAFT);
  return signUpService;
}

describe('SignUpService', () => {
  it('should forget the values after the account was created', async () => {
    const signUpService = createSignUpService(null);

    expect(await signUpService.createAccount('noah-braun')).toBeNull();
    expect(signUpService.draft()).toBeNull();
  });

  it('should keep the values and remember a taken email', async () => {
    const signUpService = createSignUpService(EMAIL_TAKEN_CODE);

    expect(await signUpService.createAccount('noah-braun')).toBe(EMAIL_TAKEN_CODE);
    expect(signUpService.draft()).toEqual(TEST_DRAFT);
    expect(signUpService.takenEmail()).toBe('test@test.de');
  });
});
