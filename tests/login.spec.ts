import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Autenticación (5)
test.describe('Login', () => {
  // Prueba: Verificar que el login sea exitoso con credenciales válidas
  test('Login exitoso', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    await loginPage.login('demo', 'demo123');
    await expect(page.getByText('Panel Principal')).toBeVisible();
  });

  // Prueba: Verificar que el login falle con usuario incorrecto
  test('Login fallido - usuario incorrecto', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    await loginPage.login('wrong', 'demo123');
    await loginPage.assertLoginError('Usuario o contraseña incorrectos');
  });

  // Prueba: Verificar que el login falle con contraseña incorrecta
  test('Login fallido - contraseña incorrecta', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    await loginPage.login('demo', 'wrong');
    await loginPage.assertLoginError('Usuario o contraseña incorrectos');
  });

  // Prueba: Verificar que el login falle con campos vacíos
  test('Login fallido - campos vacíos', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    await loginPage.login('', '');
    // Validar que permanece en la misma página (no se envía el formulario)
    await expect(page).toHaveURL('https://homebanking-demo-tests.netlify.app/');
  });

  // Prueba: Verificar que la cuenta se bloquee después de múltiples intentos fallidos
  test('Login fallido - bloqueo de cuenta', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    // Simular 3 intentos fallidos (la app bloquea después de 3)
    for (let i = 0; i < 3; i++) {
      await loginPage.login('wrong', 'wrong');
    }
    await loginPage.assertLoginError('bloqueada');
  });
});
