import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages';

test.describe('Button States UI', () => {
    test('Login button should be enabled by default', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.loginButton).toBeEnabled();
    });
});
