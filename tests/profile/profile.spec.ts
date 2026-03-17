
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProfilePage } from '../../pages/ProfilePage';

// Perfil y Seguridad (5)
test.describe('Perfil y Seguridad', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/login');
    await loginPage.login('usuarioDemo', 'passwordDemo');
    await expect(page).toHaveURL(/dashboard/);
  });

  // Prueba: Verificar cambio exitoso de contraseña
  test('Cambio de contraseña exitoso', async ({ page }) => {
    const profilePage = new ProfilePage(page);
    await profilePage.navigate('/profile');
    await profilePage.cambiarPassword('passwordDemo', 'nuevaPassword123');
    await profilePage.assertCambioExitoso('Contraseña cambiada correctamente');
  });

  // Prueba: Verificar error en cambio de contraseña con campo vacío
  test('Cambio de contraseña fallido', async ({ page }) => {
    const profilePage = new ProfilePage(page);
    await profilePage.navigate('/profile');
    await profilePage.cambiarPassword('passwordDemo', '');
    await profilePage.assertCambioError('La nueva contraseña no puede estar vacía');
  });

  // Prueba: Verificar edición exitosa del perfil de usuario
  test('Edición de perfil', async ({ page }) => {
    const profilePage = new ProfilePage(page);
    await profilePage.navigate('/profile');
    await profilePage.editarPerfil('Nuevo Nombre', 'nuevo@email.com');
    await profilePage.assertEdicionExitosa('Perfil actualizado correctamente');
  });

  // Prueba: Verificar activación de notificaciones
  test('Activar notificaciones', async ({ page }) => {
    const profilePage = new ProfilePage(page);
    await profilePage.navigate('/profile');
    await profilePage.gestionarNotificaciones(true);
    await profilePage.assertNotificaciones('Notificaciones activadas');
  });

  // Prueba: Verificar desactivación de notificaciones
  test('Desactivar notificaciones', async ({ page }) => {
    const profilePage = new ProfilePage(page);
    await profilePage.navigate('/profile');
    await profilePage.gestionarNotificaciones(false);
    await profilePage.assertNotificaciones('Notificaciones desactivadas');
  });
});
