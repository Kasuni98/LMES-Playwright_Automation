import { LoginPage } from '../pages/LoginPage';
import { OTPPage } from '../pages/OTPPage';

export async function loginWithOTP(page, email, password, otp) {
    const loginPage = new LoginPage(page);
    const otpPage = new OTPPage(page);

    await loginPage.goto();
    await loginPage.login(email, password);
    await otpPage.enterOTP(otp);
}
