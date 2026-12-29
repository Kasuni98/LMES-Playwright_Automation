import { test, expect } from '@playwright/test';
import { LoginPage, OTPPage } from '../../../pages';
import { USERS } from '../../../utils/testData';

test.describe('Invalid OTP', () => {
    test('Should fail with incorrect OTP', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const otpPage = new OTPPage(page);
        const user = USERS.ADMIN;

        await loginPage.goto();
        await loginPage.login(user.email, user.password);
        await otpPage.enterOTP('000000'); // Invalid

        // Assert failure (assuming we stay on OTP page or see error)
        // await expect(page.locator('text=Invalid OTP')).toBeVisible();
        await expect(page).not.toHaveURL(new RegExp(user.dashboardUrl));
    });
});
