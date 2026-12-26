import { FormControl } from '@angular/forms';
import { emailFormatValidator, normalizeEmail } from './email.validators';

const VALID_EMAILS = [
  'test@test.de',
  ' test@test.de ',
  'Max.Mustermann@Test.DE',
  'max+chat@mail.test-firma.com',
];

const INVALID_EMAILS = [
  'test@@test.de',
  'test @test.de',
  'test@.de',
  'test@test..de',
  'test@.test.de',
  'test@test.d',
  'test@test',
  '.test@test.de',
  'test.test.de',
];

describe('emailFormatValidator', () => {
  it.each(VALID_EMAILS)('should accept "%s"', (email) => {
    expect(emailFormatValidator(new FormControl(email))).toBeNull();
  });

  it.each(INVALID_EMAILS)('should reject "%s"', (email) => {
    expect(emailFormatValidator(new FormControl(email))).toEqual({ emailFormat: true });
  });

  it('should leave an empty field to the required check', () => {
    expect(emailFormatValidator(new FormControl(''))).toBeNull();
  });
});

describe('normalizeEmail', () => {
  it('should remove spaces around the email and use lowercase', () => {
    expect(normalizeEmail(' Test@Test.DE ')).toBe('test@test.de');
  });
});
