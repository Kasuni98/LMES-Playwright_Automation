import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages';

test.describe('Login Page UI', () => {
    test('Should display inclusive login elements', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });
});
