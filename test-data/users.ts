// The three people in the leave scenario:
//   Kishore applies for leave, Priya (manager) approves first, Kiyara (HR) approves second.
// Everyone uses the password from .env.qa (LEAVE_USERS_PASSWORD).
const password = process.env.LEAVE_USERS_PASSWORD || '';

export const USERS = {
  kishore: { email: 'kishore@gmail.com', password: password, name: 'Kishore K' }, // name as approvers see it
  priya: { email: 'priya123@gmail.com', password: password },
  kiyara: { email: 'kiyara@gmail.com', password: password },
};

// The names you can pass to loginAs(). Add a name here when you add a person above.
export type UserName = 'kishore' | 'priya' | 'kiyara';
