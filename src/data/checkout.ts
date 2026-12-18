export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const CUSTOMER: CustomerInfo = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '10115',
};

export const MESSAGES = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  protectedRoute: "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
  orderComplete: 'Thank you for your order!',
} as const;
