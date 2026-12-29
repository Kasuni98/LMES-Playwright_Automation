import { test } from '@playwright/test';
import { DashboardPage } from '../../pages';
import { USERS, VALID_OTP } from '../../utils/testData';
import { loginWithOTP } from '../../utils/authHelper';

test.describe('Admin Workflow', () => {
    test('Admin should login and view dashboard', async ({ page }) => {
        const dashboardPage = new DashboardPage(page);
        const user = USERS.ADMIN;

        await loginWithOTP(page, user.email, user.password, VALID_OTP);
        await dashboardPage.verifyDashboardLoaded(user.dashboardUrl);
    });
});
