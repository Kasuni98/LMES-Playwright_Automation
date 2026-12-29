import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages';

test.describe('Error Messages UI', () => {
    test('Should validate required fields', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.loginButton.click();
        await expect(page.locator('text=/required|mandatory|empty/i').first()).toBeVisible();
    });

    test('Should validate email format', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.emailInput.fill('bad-email');
        await loginPage.passwordInput.click();
        await expect(loginPage.fieldError).toBeVisible();
    });
});
