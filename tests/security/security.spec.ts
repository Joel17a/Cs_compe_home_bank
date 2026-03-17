import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
// import { SecurityPage } from '../../pages/SecurityPage'; // Placeholder para futuro

// Seguridad (casos adicionales si aplica)
test.describe('Seguridad', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/login');
    await loginPage.login('usuarioDemo', 'passwordDemo');
    await expect(page).toHaveURL(/dashboard/);
  });

  // Puedes agregar aquí casos adicionales de seguridad si la app lo permite
});
