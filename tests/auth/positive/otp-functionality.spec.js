import { test, expect } from '@playwright/test';
import { OTPPage, LoginPage } from '../../../pages';
import { USERS, VALID_OTP } from '../../../utils/testData';

test.describe('OTP Functionality', () => {
    test('Should handle OTP entry correctly', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const otpPage = new OTPPage(page);
        const user = USERS.ADMIN;

        await loginPage.goto();
        await loginPage.login(user.email, user.password);

        // Verify we are on OTP page/step implied
        await expect(otpPage.otpInput).toBeVisible();
        await otpPage.enterOTP(VALID_OTP);
    });
});
