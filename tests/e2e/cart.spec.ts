import { test, expect } from '../../src/fixtures/test';
import { PRODUCTS } from '../../src/data/products';

test.describe('Shopping cart', () => {
  test('TC10 - cart lists the selected products with correct prices', async ({
    loggedIn: inventory,
    cartPage: cart,
  }) => {
    const selected = [PRODUCTS.backpack, PRODUCTS.boltTShirt];

    await inventory.addToCart(...selected.map((p) => p.name));
    await inventory.header.openCart();

    await expect(cart.title).toHaveText('Your Cart');
    expect(await cart.getItemNames()).toEqual(selected.map((p) => p.name));
    expect(await cart.getItemPrices()).toEqual(selected.map((p) => p.price));
  });

  test('TC11 - removing a product from the cart page', async ({
    loggedIn: inventory,
    cartPage: cart,
  }) => {
    const { backpack, bikeLight } = PRODUCTS;

    await inventory.addToCart(backpack.name, bikeLight.name);
    await inventory.header.openCart();
    await cart.removeItem(backpack.name);

    await expect(cart.item(backpack.name)).toHaveCount(0);
    await expect(cart.items).toHaveCount(1);
    await expect(cart.header.cartBadge).toHaveText('1');
  });

  test('TC12 - continue shopping keeps the cart contents', async ({
    page,
    loggedIn: inventory,
    cartPage: cart,
  }) => {
    const { onesie, redTShirt } = PRODUCTS;

    await inventory.addToCart(onesie.name);
    await inventory.header.openCart();
    await cart.continueShopping();

    await expect(page).toHaveURL(inventory.urlPattern);
    await inventory.addToCart(redTShirt.name);
    await expect(inventory.header.cartBadge).toHaveText('2');

    await inventory.header.openCart();
    expect(await cart.getItemNames()).toEqual([onesie.name, redTShirt.name]);
  });

  test('TC13 - reset app state empties the cart', async ({
    loggedIn: inventory,
    cartPage: cart,
  }) => {
    await inventory.addToCart(PRODUCTS.backpack.name, PRODUCTS.fleeceJacket.name);
    await expect(inventory.header.cartBadge).toHaveText('2');

    await inventory.header.resetAppState();

    await expect(inventory.header.cartBadge).toBeHidden();
    await inventory.header.openCart();
    await expect(cart.items).toHaveCount(0);
  });
});
