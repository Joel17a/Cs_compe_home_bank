import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransferPage extends BasePage {
  readonly fromAccountSelect = '#fromAccount';
  readonly toAccountInput = '#toAccount';
  readonly amountInput = '#amount';
  readonly descriptionInput = '#description';
  readonly transferButton = 'button#transfer';
  readonly successMessage = '.alert-success';
  readonly errorMessage = '.alert-danger';

  constructor(page: Page) {
    super(page);
  }

  async makeTransfer(from: string, to: string, amount: string, description: string) {
    await this.page.selectOption(this.fromAccountSelect, from);
    await this.page.fill(this.toAccountInput, to);
    await this.page.fill(this.amountInput, amount);
    await this.page.fill(this.descriptionInput, description);
    await this.page.click(this.transferButton);
  }

  async assertTransferSuccess(message: string) {
    await this.assertText(this.successMessage, message);
  }

  async assertTransferError(message: string) {
    await this.assertText(this.errorMessage, message);
  }
}
