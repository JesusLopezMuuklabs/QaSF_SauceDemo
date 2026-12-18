/** Test accounts published on the SauceDemo login page. */
const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export interface User {
  username: string;
  password: string;
}

export const USERS = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  invalid: { username: 'not_a_user', password: 'wrong_password' },
} satisfies Record<string, User>;
