import { expect } from '@playwright/test';

export class DashboardPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        // Common elements likely on all dashboards
        this.header = page.locator('header, nav, .dashboard-header'); // Generic fallback
        this.logoutButton = page.getByRole('button', { name: /logout|sign out/i });
    }

    /**
     * Verifies that the user is on the correct dashboard by checking URL and potentially a unique element.
     * @param {string} urlPart - Unique part of the URL for this dashboard (e.g. '/dashboard/admin')
     */
    async verifyDashboardLoaded(urlPart) {
        // 1. Verify URL
        await expect(this.page).toHaveURL(new RegExp(urlPart), { timeout: 30000 });

        // 2. Verify common dashboard element is visible (proving page load)
        // Adjust this locator if your dashboard has a specific title element
        // await expect(this.header.first()).toBeVisible();
    }
}
