import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SecurityPage extends BasePage {
  // Agrega aquí selectores y métodos para casos de seguridad adicionales
  constructor(page: Page) {
    super(page);
  }
}
