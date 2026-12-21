// Passwords come from .env.qa, never from the code.

/** The valid admin login used by every test except the leave approval flow. */
export const ADMIN = {
  email: process.env.ADMIN_USERNAME || '',
  password: process.env.ADMIN_PASSWORD || '',
};

/** Login attempts that must be refused (TC_002 – TC_004). */
export const INVALID_LOGINS = {
  wrongPassword: { email: ADMIN.email, password: 'Wrong@Pass123' },
  unregisteredEmail: { email: 'not.registered.user@example.com', password: 'Wrong@Pass123' },
  emptyFields: { email: '', password: '' },
};

export const EMPTY_FIELDS_MESSAGE = 'Please enter both email and password.';
