import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import { USERS } from '../../../utils/testData';

test.describe('Authentication - Negative Scenarios', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('should show error for invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('invalid@example.com', 'WrongPass123!');
        await expect(loginPage.errorMessage).toBeVisible();
    });

    test('should fail with invalid OTP', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const user = USERS.ADMIN; // Using Admin for generic auth test

        await loginPage.login(user.email, user.password);
        await loginPage.enterOTP('123456'); // Invalid OTP

        // Ensure NOT logged in (url doesn't contain dashboard)
        await expect(page).not.toHaveURL(new RegExp(user.dashboardUrl));
        // Optional: Assert specific OTP error if available
    });

    test('should validate email format', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.emailInput.fill('invalid-email-format');
        await loginPage.passwordInput.click();

        await expect(loginPage.fieldError).toBeVisible();
    });

    test('should require email and password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.loginButton.click();
        // Check for required validation (adjust locator as needed based on specific UI)
        await expect(page.locator('text=/required|mandatory|empty/i').first()).toBeVisible();
    });
});
