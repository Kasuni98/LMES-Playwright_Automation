import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test.describe('Authentication - UI/UX', () => {

    test('should display essential elements', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('password input should be masked', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    });

    test('should ensure responsiveness on mobile viewport', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await page.setViewportSize({ width: 375, height: 667 });
        await loginPage.goto();

        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });
});
