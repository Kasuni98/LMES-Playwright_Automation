import { expect } from '@playwright/test';

export class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Locators
        // Updated based on screenshot
        this.emailInput = page.getByPlaceholder(/enter email address/i);
        // Fallback for password: typical placeholders
        this.passwordInput = page.getByPlaceholder(/password/i);
        this.loginButton = page.getByRole('button', { name: /sign in/i });

        this.otpInput = page.getByPlaceholder(/otp|code/i);
        this.verifyButton = page.getByRole('button', { name: /verify|submit|confirm/i });

        // Generic error message locator - using .or() to combine various strategies safely
        this.errorMessage = page.locator('.error-message')
            .or(page.locator('.alert-danger'))
            .or(page.getByRole('alert'))
            .or(page.getByText('Invalid email address'))
            .or(page.getByText('Invalid credentials'))
            .or(page.getByText('Incorrect password')); // Added based on common patterns

        this.fieldError = page.locator('text=Invalid email address'); // Specific for email validation
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async enterOTP(otp) {
        // Wait for the OTP input to appear.
        // It's likely on a new page or modal, so we wait for the URL change or element visibility.
        // Assuming /otp-verify or similar, but trusting the locator presence first.
        await this.otpInput.waitFor({ state: 'visible', timeout: 10000 });
        await this.otpInput.fill(otp);
        await this.verifyButton.click();
    }

    async performFullLogin(email, password, otp) {
        await this.login(email, password);
        await this.enterOTP(otp);
    }
}
