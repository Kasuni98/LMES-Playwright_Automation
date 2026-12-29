import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import { USERS, VALID_OTP } from '../../../utils/testData';

test.describe('Authentication - Positive Scenarios', () => {
    // This overlaps with role-specific tests, but focuses purely on the Auth mechanism working
    test('Generic user should successfully login and pass OTP', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const user = USERS.ADMIN; // Using Admin as a representative user

        await loginPage.goto();
        await loginPage.performFullLogin(user.email, user.password, VALID_OTP);

        // Just verify we left the login page
        await expect(page).not.toHaveURL(/login/);
    });
});
