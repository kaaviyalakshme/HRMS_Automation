// Passwords come from .env.qa, never from the code.

/** The valid admin login used by every test except the leave approval test. */
export const ADMIN = {
  email: process.env.ADMIN_USERNAME || '',
  password: process.env.ADMIN_PASSWORD || '',
};

// The three logins used ONLY by the leave approval flow (tests/leave/leaveApproval.ts):
//   the employee requests leave, the manager approves first, HR approves second.
// They all use LEAVE_USERS_PASSWORD from .env.qa.
const leavePassword = process.env.LEAVE_USERS_PASSWORD || '';

export const USERS = {
  employee: { email: 'kishore@gmail.com', password: leavePassword, name: 'Kishore K' }, // name as approvers see it
  manager: { email: 'priya123@gmail.com', password: leavePassword, name: 'Priya' },
  hr: { email: 'kiyara@gmail.com', password: leavePassword, name: 'Kiyara' },
};

// The names you can pass to loginAs(). Add a name here when you add a person above.
export type UserName = keyof typeof USERS;

/** Login attempts that must be refused (TC_002 – TC_004). */
export const INVALID_LOGINS = {
  wrongPassword: { email: ADMIN.email, password: 'Wrong@Pass123' },
  unregisteredEmail: { email: 'not.registered.user@example.com', password: 'Wrong@Pass123' },
  emptyFields: { email: '', password: '' },
};

export const EMPTY_FIELDS_MESSAGE = 'Please enter both email and password.';
