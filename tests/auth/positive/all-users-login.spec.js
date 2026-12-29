import { test } from '@playwright/test';
import { DashboardPage } from '../../../pages';
import { USERS, VALID_OTP } from '../../../utils/testData';
import { loginWithOTP } from '../../../utils/authHelper';

test.describe('All Users Login', () => {
    for (const [key, user] of Object.entries(USERS)) {
        test(`User ${user.role} should login successfully`, async ({ page }) => {
            const dashboardPage = new DashboardPage(page);
            await loginWithOTP(page, user.email, user.password, VALID_OTP);
            await dashboardPage.verifyDashboardLoaded(user.dashboardUrl);
        });
    }
});
