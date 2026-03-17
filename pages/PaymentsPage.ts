import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentsPage extends BasePage {
  readonly serviceTypeSelect = '#serviceType';
  readonly barcodeInput = '#barcode';
  readonly amountInput = '#amount';
  readonly payButton = '#pay';
  readonly cancelButton = '#cancel';
  readonly successMessage = '.alert-success';
  readonly errorMessage = '.alert-danger';

  constructor(page: Page) {
    super(page);
  }

  async pagarServicio(tipo: string, codigo: string, monto: string) {
    await this.page.selectOption(this.serviceTypeSelect, tipo);
    await this.page.fill(this.barcodeInput, codigo);
    await this.page.fill(this.amountInput, monto);
    await this.page.click(this.payButton);
  }

  async cancelarPago(tipo: string, codigo: string) {
    await this.page.selectOption(this.serviceTypeSelect, tipo);
    await this.page.fill(this.barcodeInput, codigo);
    await this.page.click(this.cancelButton);
  }

  async assertPagoExitoso(mensaje: string) {
    await this.assertText(this.successMessage, mensaje);
  }

  async assertPagoError(mensaje: string) {
    await this.assertText(this.errorMessage, mensaje);
  }

  async assertCancelacionExitosa(mensaje: string) {
    await this.assertText(this.successMessage, mensaje);
  }
}
