
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { PaymentsPage } from '../../pages/PaymentsPage';

// Pagos de Servicios (5)
test.describe('Pagos de Servicios', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/login');
    await loginPage.login('usuarioDemo', 'passwordDemo');
    await expect(page).toHaveURL(/dashboard/);
  });

  // Prueba: Verificar pago exitoso de servicio de luz
  test('Pago de luz exitoso', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.navigate('/payments');
    await paymentsPage.pagarServicio('luz', '1234567890', '500');
    await paymentsPage.assertPagoExitoso('Pago realizado con éxito');
  });

  // Prueba: Verificar pago exitoso de servicio de agua
  test('Pago de agua exitoso', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.navigate('/payments');
    await paymentsPage.pagarServicio('agua', '0987654321', '300');
    await paymentsPage.assertPagoExitoso('Pago realizado con éxito');
  });

  // Prueba: Verificar error de pago por fondos insuficientes
  test('Pago con fondos insuficientes', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.navigate('/payments');
    await paymentsPage.pagarServicio('luz', '1234567890', '99999');
    await paymentsPage.assertPagoError('Fondos insuficientes');
  });

  // Prueba: Verificar error con código de barras inválido
  test('Pago con código de barras inválido', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.navigate('/payments');
    await paymentsPage.pagarServicio('agua', 'codigoInvalido', '100');
    await paymentsPage.assertPagoError('Código de barras inválido');
  });

  // Prueba: Verificar cancelación de pago pendiente
  test('Cancelación de pago', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.navigate('/payments');
    await paymentsPage.cancelarPago('luz', '1234567890');
    await paymentsPage.assertCancelacionExitosa('Pago cancelado correctamente');
  });
});
