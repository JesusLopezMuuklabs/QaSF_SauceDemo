import { test, expect } from '../../src/fixtures/test';
import { USERS } from '../../src/data/users';
import { MESSAGES } from '../../src/data/checkout';
import { TOTAL_PRODUCTS } from '../../src/data/products';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC01 - standard user logs in and sees the product catalogue @smoke', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.loginAs(USERS.standard);

    await expect(page).toHaveURL(inventoryPage.urlPattern);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(TOTAL_PRODUCTS);
  });

  test('TC02 - locked out user cannot log in', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.lockedOut);

    await expect(loginPage.errorMessage).toHaveText(MESSAGES.lockedOut);
    await expect(page).toHaveURL(loginPage.urlPattern);
  });

  test('TC03 - invalid credentials show an error message', async ({ loginPage }) => {
    await loginPage.loginAs(USERS.invalid);

    await expect(loginPage.errorMessage).toHaveText(MESSAGES.invalidCredentials);
    await expect(loginPage.usernameInput).toHaveClass(/input_error/);
    await expect(loginPage.passwordInput).toHaveClass(/input_error/);
  });

  test('TC04 - username and password are required fields', async ({ loginPage }) => {
    await test.step('empty username', async () => {
      await loginPage.login('', USERS.standard.password);
      await expect(loginPage.errorMessage).toHaveText(MESSAGES.usernameRequired);
    });

    await test.step('empty password', async () => {
      await loginPage.login(USERS.standard.username, '');
      await expect(loginPage.errorMessage).toHaveText(MESSAGES.passwordRequired);
    });
  });

  test('TC05 - logout ends the session and protects private pages', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.loginAs(USERS.standard);
    await expect(page).toHaveURL(inventoryPage.urlPattern);

    await inventoryPage.header.logout();
    await expect(loginPage.loginButton).toBeVisible();

    await test.step('direct navigation to inventory is blocked', async () => {
      await inventoryPage.goto();
      await expect(loginPage.errorMessage).toHaveText(MESSAGES.protectedRoute);
    });
  });
});
