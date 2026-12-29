import { test } from '@playwright/test';
import { DashboardPage } from '../../pages';
import { USERS, VALID_OTP } from '../../utils/testData';
import { loginWithOTP } from '../../utils/authHelper';

test.describe('Doctor Workflow', () => {
    test('Doctor should login and view dashboard', async ({ page }) => {
        const dashboardPage = new DashboardPage(page);
        const user = USERS.DOCTOR;

        await loginWithOTP(page, user.email, user.password, VALID_OTP);
        await dashboardPage.verifyDashboardLoaded(user.dashboardUrl);
    });
});
