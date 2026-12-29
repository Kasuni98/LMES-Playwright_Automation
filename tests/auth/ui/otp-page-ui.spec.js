import { test, expect } from '@playwright/test';
import { LoginPage, OTPPage } from '../../../pages';
import { USERS } from '../../../utils/testData';

test.describe('OTP Page UI', () => {
    test('Should display OTP inputs', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const otpPage = new OTPPage(page);
        const user = USERS.ADMIN;

        await loginPage.goto();
        await loginPage.login(user.email, user.password);

        await expect(otpPage.otpInput).toBeVisible();
        await expect(otpPage.verifyButton).toBeVisible();
    });
});
