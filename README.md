# Lanka Hospital Login Automation Setup

This project contains automated tests for the Lanka Hospital Login page using Playwright.

## 📂 Project Structure
- **`pages/LoginPage.js`**: Contains the Page Object Model (POM) - all selectors and actions for the login page.
- **`tests/lanka_hospital_login.spec.js`**: Contains the actual test cases (Functional, Validation, UI, Security).
- **`playwright.config.js`**: Configuration file (Base URL, browser settings).

## 🚀 How to Run Tests

### Test credentials

Login tests read credentials from environment variables. Set these in your terminal before running tests; do not commit credentials or OTPs:

```powershell
$env:LMES_VALID_OTP = "<valid OTP>"
$env:LMES_ADMIN_EMAIL = "<admin email>"
$env:LMES_ADMIN_PASSWORD = "<admin password>"
$env:LMES_HELP_DESK_EMAIL = "<help desk email>"
$env:LMES_HELP_DESK_PASSWORD = "<help desk password>"
$env:LMES_DOCTOR_EMAIL = "<doctor email>"
$env:LMES_DOCTOR_PASSWORD = "<doctor password>"
$env:LMES_EXTERNAL_ORG_EMAIL = "<external organization email>"
$env:LMES_EXTERNAL_ORG_PASSWORD = "<external organization password>"
```

In GitHub Actions, add the same names as repository secrets so the workflow can run login tests.

### 1. Interactive UI Mode (Recommended for viewing)
This is the best way to "see" the test cases. It opens a dashboard where you can run tests one by one, verify steps, and debug.
```powershell
npx playwright test --ui
```

> **Important**: In the top-left corner of the UI, click the filter icon next to **"Projects"** and ensure **All** (Chromium, Firefox, Webkit) are selected to see tests run in all browsers. By default, it might only show Chromium.

### 2. Run with Visible Browser (Headed)
This will open the browser window and you can watch the automation running.
```powershell
npx playwright test --headed
```

### 3. Run Standard Mode (Headless)
Runs tests in the background (faster).
```powershell
npx playwright test
```

### 4. View Test Report
After running the tests, you can view a detailed HTML report of the results.
```powershell
npx playwright show-report
```

## ⚠️ Troubleshooting
If you see an error about browsers not being installed, run:
```powershell
npx playwright install
```
