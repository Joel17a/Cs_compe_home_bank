
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

// Consultas y Reportes (6)
test.describe('Consultas y Reportes', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/login');
    await loginPage.login('usuarioDemo', 'passwordDemo');
    await expect(page).toHaveURL(/dashboard/);
  });

  // Prueba: Verificar que el saldo de la cuenta se muestre correctamente
  test('Validación de saldo', async ({ page }) => {
    const accountPage = new AccountPage(page);
    await accountPage.navigate('/account');
    await accountPage.validarSaldo('Cuenta1', '1000');
    await accountPage.assertSaldoCorrecto('1000');
  });

  // Prueba: Verificar filtro de movimientos por rango de fechas
  test('Filtro por fecha', async ({ page }) => {
    const accountPage = new AccountPage(page);
    await accountPage.navigate('/account');
    await accountPage.filtrarMovimientos({ fechaInicio: '2024-01-01', fechaFin: '2024-01-31' });
    await accountPage.assertFiltroCorrecto();
  });

  // Prueba: Verificar filtro de movimientos por tipo
  test('Filtro por tipo de movimiento', async ({ page }) => {
    const accountPage = new AccountPage(page);
    await accountPage.navigate('/account');
    await accountPage.filtrarMovimientos({ tipo: 'transferencia' });
    await accountPage.assertFiltroCorrecto();
  });

  // Prueba: Verificar exportación de movimientos a PDF
  test('Exportación de movimientos a PDF', async ({ page }) => {
    const accountPage = new AccountPage(page);
    await accountPage.navigate('/account');
    await accountPage.exportarMovimientos('pdf');
    await accountPage.assertExportacionExitosa('Exportación realizada');
  });

  // Prueba: Verificar exportación de movimientos a Excel
  test('Exportación de movimientos a Excel', async ({ page }) => {
    const accountPage = new AccountPage(page);
    await accountPage.navigate('/account');
    await accountPage.exportarMovimientos('excel');
    await accountPage.assertExportacionExitosa('Exportación realizada');
  });

  // Prueba: Verificar que los datos sensibles estén enmascarados
  test('Enmascaramiento de datos sensibles', async ({ page }) => {
    const accountPage = new AccountPage(page);
    await accountPage.navigate('/account');
    await accountPage.validarEnmascaramientoDatos();
    await accountPage.assertDatosEnmascarados();
  });
});
