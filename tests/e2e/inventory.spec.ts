import { test, expect } from '../../src/fixtures/test';
import { PRODUCTS, SortOption } from '../../src/data/products';

test.describe('Inventory', () => {
  test('TC06 - sort products by price, low to high', async ({ loggedIn: inventory }) => {
    await inventory.sortBy(SortOption.PriceAsc);

    const prices = await inventory.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('TC07 - sort products by name, Z to A', async ({ loggedIn: inventory }) => {
    await inventory.sortBy(SortOption.NameDesc);

    const names = await inventory.getProductNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('TC08 - adding and removing products updates the cart badge', async ({
    loggedIn: inventory,
  }) => {
    const { backpack, bikeLight, onesie } = PRODUCTS;

    await inventory.addToCart(backpack.name, bikeLight.name, onesie.name);
    await expect(inventory.header.cartBadge).toHaveText('3');
    await expect(inventory.removeButton(backpack.name)).toBeVisible();

    await inventory.removeFromCart(bikeLight.name);
    await expect(inventory.header.cartBadge).toHaveText('2');
    await expect(inventory.addToCartButton(bikeLight.name)).toBeVisible();

    await inventory.removeFromCart(backpack.name, onesie.name);
    await expect(inventory.header.cartBadge).toBeHidden();
  });

  test('TC09 - product details match the catalogue and allow adding to cart', async ({
    page,
    loggedIn: inventory,
    productDetailsPage: details,
  }) => {
    const { fleeceJacket } = PRODUCTS;

    await inventory.openProduct(fleeceJacket.name);

    await expect(page).toHaveURL(details.urlPattern);
    await expect(details.name).toHaveText(fleeceJacket.name);
    await expect(details.price).toHaveText(`$${fleeceJacket.price}`);
    await expect(details.description).not.toBeEmpty();

    await details.addToCart();
    await expect(details.removeButton).toBeVisible();
    await expect(details.header.cartBadge).toHaveText('1');

    await details.backToProducts();
    await expect(page).toHaveURL(inventory.urlPattern);
    await expect(inventory.removeButton(fleeceJacket.name)).toBeVisible();
  });
});
