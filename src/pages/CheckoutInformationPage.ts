import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { type CustomerInfo } from '../data/checkout';

/** Checkout step one: customer information form. */
export class CheckoutInformationPage extends BasePage {
  readonly path = '/checkout-step-one.html';

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.errorMessage = page.getByTestId('error');
  }

  async fillForm(info: Partial<CustomerInfo>): Promise<void> {
    await this.firstNameInput.fill(info.firstName ?? '');
    await this.lastNameInput.fill(info.lastName ?? '');
    await this.postalCodeInput.fill(info.postalCode ?? '');
  }

  async submit(info: Partial<CustomerInfo>): Promise<void> {
    await this.fillForm(info);
    await this.continueButton.click();
  }
}
