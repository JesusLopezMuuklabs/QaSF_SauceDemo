import { test, expect } from '../../src/fixtures/test';
import { PRODUCTS, TAX_RATE } from '../../src/data/products';
import { CUSTOMER, MESSAGES } from '../../src/data/checkout';
import { roundMoney } from '../../src/pages/utils';

test.describe('Checkout', () => {
  test('TC14 - complete purchase flow with correct order totals @smoke', async ({
    page,
    loggedIn: inventory,
    cartPage: cart,
    checkoutInformationPage: information,
    checkoutOverviewPage: overview,
    checkoutCompletePage: complete,
  }) => {
    const order = [PRODUCTS.backpack, PRODUCTS.bikeLight, PRODUCTS.boltTShirt];
    const expectedSubtotal = roundMoney(order.reduce((sum, p) => sum + p.price, 0));
    const expectedTax = roundMoney(expectedSubtotal * TAX_RATE);

    await test.step('add products and go to checkout', async () => {
      await inventory.addToCart(...order.map((p) => p.name));
      await inventory.header.openCart();
      await cart.checkout();
      await expect(page).toHaveURL(information.urlPattern);
    });

    await test.step('fill in customer information', async () => {
      await information.submit(CUSTOMER);
      await expect(page).toHaveURL(overview.urlPattern);
    });

    await test.step('verify the order summary', async () => {
      expect(await overview.getItemNames()).toEqual(order.map((p) => p.name));
      const summary = await overview.getSummary();
      expect(summary.subtotal).toBe(expectedSubtotal);
      expect(summary.tax).toBe(expectedTax);
      expect(summary.total).toBe(roundMoney(expectedSubtotal + expectedTax));
    });

    await test.step('finish the order', async () => {
      await overview.finish();
      await expect(page).toHaveURL(complete.urlPattern);
      await expect(complete.completeHeader).toHaveText(MESSAGES.orderComplete);
      await expect(complete.header.cartBadge).toBeHidden();
    });

    await test.step('return to the catalogue', async () => {
      await complete.backHome();
      await expect(page).toHaveURL(inventory.urlPattern);
    });
  });

  test('TC15 - customer information form validates required fields', async ({
    page,
    loggedIn: inventory,
    cartPage: cart,
    checkoutInformationPage: information,
  }) => {
    const cases = [
      { missing: 'first name', data: { ...CUSTOMER, firstName: '' }, error: MESSAGES.firstNameRequired },
      { missing: 'last name', data: { ...CUSTOMER, lastName: '' }, error: MESSAGES.lastNameRequired },
      { missing: 'postal code', data: { ...CUSTOMER, postalCode: '' }, error: MESSAGES.postalCodeRequired },
    ];

    await inventory.addToCart(PRODUCTS.onesie.name);
    await inventory.header.openCart();
    await cart.checkout();

    for (const { missing, data, error } of cases) {
      await test.step(`missing ${missing}`, async () => {
        await information.submit(data);
        await expect(information.errorMessage).toHaveText(error);
        await expect(page).toHaveURL(information.urlPattern);
      });
    }

    await test.step('cancel returns to the cart with items intact', async () => {
      await information.cancelButton.click();
      await expect(page).toHaveURL(cart.urlPattern);
      await expect(cart.item(PRODUCTS.onesie.name)).toBeVisible();
    });
  });
});
