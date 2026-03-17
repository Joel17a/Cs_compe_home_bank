import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TransferPage } from '../pages/TransferPage';
import { testDataGenerator } from '../utils/testDataGenerator';

// Transferencias (10)
test.describe('Transferencias', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    await loginPage.login('demo', 'demo123');
    await expect(page.getByText('Panel Principal')).toBeVisible();
  });

  // Prueba: Verificar transferencia exitosa con datos válidos
  test('Transferencia exitosa', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), '100', 'Pago mensual');
    await transferPage.assertTransferSuccess('Transferencia realizada con éxito');
  });

  // Prueba: Verificar transferencia con datos generados aleatoriamente
  test('Transferencia con datos aleatorios', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), testDataGenerator.randomAmount(), testDataGenerator.randomDescription());
    await transferPage.assertTransferSuccess('Transferencia realizada con éxito');
  });

  // Prueba: Verificar error cuando no hay saldo suficiente
  test('Transferencia con saldo insuficiente', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), '999999', 'Prueba saldo insuficiente');
    await transferPage.assertTransferError('Saldo insuficiente');
  });

  // Prueba: Verificar error con monto cero
  test('Transferencia con monto cero', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), '0', 'Monto cero');
    await transferPage.assertTransferError('El monto debe ser mayor a cero');
  });

  // Prueba: Verificar error con monto negativo
  test('Transferencia con monto negativo', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), '-100', 'Monto negativo');
    await transferPage.assertTransferError('El monto debe ser mayor a cero');
  });

  // Prueba: Verificar error con cuenta destino inexistente
  test('Transferencia a cuenta inexistente', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', '0000000000', '50', 'Cuenta no existe');
    await transferPage.assertTransferError('Cuenta destino no encontrada');
  });

  // Prueba: Verificar transferencia con descripción muy larga
  test('Transferencia con descripción larga', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), '100', testDataGenerator.randomLongDescription());
    await transferPage.assertTransferSuccess('Transferencia realizada con éxito');
  });

  // Prueba: Verificar programación de transferencia futura
  test('Transferencia programada', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    // Simular programación de transferencia (placeholder)
    await transferPage.makeTransfer('Cuenta1', testDataGenerator.randomAccount(), '200', 'Programada para mañana');
    await transferPage.assertTransferSuccess('Transferencia programada correctamente');
  });

  // Prueba: Verificar transferencia entre cuentas del mismo usuario
  test('Transferencia entre cuentas propias', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('Cuenta1', 'Cuenta2', '50', 'Entre cuentas propias');
    await transferPage.assertTransferSuccess('Transferencia realizada con éxito');
  });

  // Prueba: Verificar error con campos obligatorios vacíos
  test('Transferencia con campos vacíos', async ({ page }) => {
    const transferPage = new TransferPage(page);
    await transferPage.navigate('/transfer');
    await transferPage.makeTransfer('', '', '', '');
    await transferPage.assertTransferError('Todos los campos son obligatorios');
  });
});
