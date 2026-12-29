import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages';

test.describe('Invalid Credentials', () => {
    test('Should show error for invalid email/password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('invalid@example.com', 'WrongPass123!');
        await expect(loginPage.errorMessage).toBeVisible();
    });
});
