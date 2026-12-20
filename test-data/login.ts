import { ADMIN } from './users';

/** Login attempts that must be refused. */
export const INVALID_LOGINS = {
  wrongPassword: { email: ADMIN.email, password: 'Wrong@Pass123' },
  unregisteredEmail: { email: 'not.registered.user@example.com', password: 'Wrong@Pass123' },
  emptyFields: { email: '', password: '' },
};

export const EMPTY_FIELDS_MESSAGE = 'Please enter both email and password.';
