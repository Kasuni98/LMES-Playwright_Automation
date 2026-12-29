import { test } from '@playwright/test';
import { DashboardPage } from '../../../pages';
import { USERS, VALID_OTP } from '../../../utils/testData';
import { loginWithOTP } from '../../../utils/authHelper';

test.describe('Help Desk Login', () => {
    test('Help Desk should login successfully', async ({ page }) => {
        const dashboardPage = new DashboardPage(page);
        const user = USERS.HELP_DESK;
        await loginWithOTP(page, user.email, user.password, VALID_OTP);
        await dashboardPage.verifyDashboardLoaded(user.dashboardUrl);
    });
});
