import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProfilePage extends BasePage {
  readonly currentPasswordInput = '#currentPassword';
  readonly newPasswordInput = '#newPassword';
  readonly savePasswordButton = '#savePassword';
  readonly nameInput = '#name';
  readonly emailInput = '#email';
  readonly saveProfileButton = '#saveProfile';
  readonly notificationsToggle = '#notifications';
  readonly successMessage = '.alert-success';
  readonly errorMessage = '.alert-danger';

  constructor(page: Page) {
    super(page);
  }

  async cambiarPassword(actual: string, nueva: string) {
    await this.page.fill(this.currentPasswordInput, actual);
    await this.page.fill(this.newPasswordInput, nueva);
    await this.page.click(this.savePasswordButton);
  }

  async editarPerfil(nombre: string, email: string) {
    await this.page.fill(this.nameInput, nombre);
    await this.page.fill(this.emailInput, email);
    await this.page.click(this.saveProfileButton);
  }

  async gestionarNotificaciones(activar: boolean) {
    const estado = await this.page.isChecked(this.notificationsToggle);
    if (estado !== activar) {
      await this.page.click(this.notificationsToggle);
    }
  }

  async assertCambioExitoso(mensaje: string) {
    await this.assertText(this.successMessage, mensaje);
  }

  async assertCambioError(mensaje: string) {
    await this.assertText(this.errorMessage, mensaje);
  }

  async assertEdicionExitosa(mensaje: string) {
    await this.assertText(this.successMessage, mensaje);
  }

  async assertNotificaciones(mensaje: string) {
    await this.assertText(this.successMessage, mensaje);
  }
}
