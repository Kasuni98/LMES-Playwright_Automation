import { expect } from '@playwright/test';

export class OTPPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.otpInput = page.getByPlaceholder(/otp|code/i);
        this.verifyButton = page.getByRole('button', { name: /verify|submit|confirm/i });
        this.resendLink = page.locator('text=Resend OTP'); // Assumed based on common patterns
    }

    async enterOTP(otp) {
        await this.otpInput.waitFor({ state: 'visible', timeout: 10000 });
        await this.otpInput.fill(otp);
        await this.verifyButton.click();
    }
}
