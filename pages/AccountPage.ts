import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly accountSelect = '#account';
  readonly balanceLabel = '#balance';
  readonly filterDateFrom = '#dateFrom';
  readonly filterDateTo = '#dateTo';
  readonly filterType = '#type';
  readonly filterButton = '#filter';
  readonly exportPdfButton = '#exportPdf';
  readonly exportExcelButton = '#exportExcel';
  readonly sensitiveData = '.sensitive';
  readonly successMessage = '.alert-success';

  constructor(page: Page) {
    super(page);
  }

  async validarSaldo(cuenta: string, saldo: string) {
    await this.page.selectOption(this.accountSelect, cuenta);
    await this.page.waitForSelector(this.balanceLabel);
    await expect(this.page.locator(this.balanceLabel)).toHaveText(saldo);
  }

  async filtrarMovimientos(filtros: { fechaInicio?: string; fechaFin?: string; tipo?: string }) {
    if (filtros.fechaInicio) await this.page.fill(this.filterDateFrom, filtros.fechaInicio);
    if (filtros.fechaFin) await this.page.fill(this.filterDateTo, filtros.fechaFin);
    if (filtros.tipo) await this.page.selectOption(this.filterType, filtros.tipo);
    await this.page.click(this.filterButton);
  }

  async exportarMovimientos(tipo: 'pdf' | 'excel') {
    if (tipo === 'pdf') await this.page.click(this.exportPdfButton);
    if (tipo === 'excel') await this.page.click(this.exportExcelButton);
  }

  async validarEnmascaramientoDatos() {
    const sensitive = await this.page.locator(this.sensitiveData).allTextContents();
    for (const dato of sensitive) {
      expect(dato).toMatch(/\*{4,}/);
    }
  }

  async assertSaldoCorrecto(saldo: string) {
    await expect(this.page.locator(this.balanceLabel)).toHaveText(saldo);
  }

  async assertFiltroCorrecto() {
    await expect(this.page.locator('#movements')).toBeVisible();
  }

  async assertExportacionExitosa(mensaje: string) {
    await this.assertText(this.successMessage, mensaje);
  }

  async assertDatosEnmascarados() {
    await this.validarEnmascaramientoDatos();
  }
}
