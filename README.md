
# 🏥 LMES Medical Examination Automation – Playwright

A **TypeScript-based Playwright automation framework** for validating key workflows of the **Medical Examination Automation Platform (LMES)** developed for **Lanka Hospitals Corporation PLC**.

The platform supports the medical examination lifecycle, including examinee registration, examination setup and management, doctor-related workflows, external organization operations, and role-based access. This repository contains automated UI tests designed to validate important functional, usability, and security-related behaviours across the application.

The framework uses **Playwright Test** with **TypeScript**, following a maintainable Page Object Model (POM) approach. It also utilizes Playwright's built-in test runner, assertions, browser automation capabilities, and HTML reporting.

> **Note:** This repository contains automation code for a specific application environment. A valid application URL, authorized test accounts, OTP configuration, and compatible test data are required to execute the tests. This repository does not contain any real user credentials, OTPs, patient information, or confidential application URLs. All sensitive information has been excluded to maintain data privacy, security, and confidentiality.

---

## 📑 Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Automation Coverage](#automation-coverage)
- [Framework Design](#framework-design)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Running the Tests](#running-the-tests)
- [Continuous Integration and Delivery](#continuous-integration-and-delivery)
- [Test Reports and Screenshots](#test-reports-and-screenshots)
- [Browser Support](#browser-support)
- [Test Data and Security](#test-data-and-security)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## 📌 Project Overview

The Medical Examination Automation Platform digitizes medical examination-related operations and provides role-specific functionality for different categories of users.

The automation framework is intended to verify important user journeys and application behaviour, including:

- Authentication and OTP verification.
- Role-based navigation and access.
- Examinee registration and record management.
- Examination creation, assignment, search, and filtering.
- Doctor profile and examination-related workflows.
- External organization management and examination lookup.
- Form validation, navigation, and responsive UI behaviour.
- Security-related input and session scenarios.

The tests are organized into reusable page classes and Playwright test specifications to make the framework easier to maintain and extend.

---

## 🧰 Technology Stack

| Technology / Tool | Purpose |
|---|---|
| TypeScript | Programming language |
| Node.js | JavaScript runtime |
| Playwright | Browser automation |
| Playwright Test | Test organization, execution, and assertions |
| npm | Package and dependency management |
| Playwright HTML Reporter | HTML test execution reporting |
| Playwright Trace Viewer | Test execution debugging and tracing |
| Playwright Screenshots | Failure evidence and visual debugging |
| Visual Studio Code | Recommended development environment |
| Google Chrome / Chromium | Browser automation |
| Mozilla Firefox | Browser automation |
| Microsoft Edge | Browser automation |

---

## 🧪 Automation Coverage

The repository contains test specifications covering the following application areas.

### 🔐 1. Authentication and Login

- Login page element validation.
- Successful login flow.
- Invalid credential handling.
- OTP verification, including invalid and empty OTP scenarios.
- Email field validation.
- Password masking.
- Forgot password link validation.
- Login form validation and flow transitions.

### 👥 2. User Management

- User invitation and role selection.
- Resending and revoking invitations.
- Updating user roles.
- Email and name field validation.
- Search and tab behaviour.
- User count and list validation.
- Negative scenarios and access-control checks.

### 📝 3. Examinee Registration

- Examinee list and registration form validation.
- Successful registration scenarios.
- Registration with different examinee details.
- Required field validation.
- Date of birth and phone number validation.
- Duplicate NIC validation.
- Search and pagination.
- Cancel and end-to-end registration flows.

### 🩺 4. Examination Management

- Examination list navigation.
- Examinee search and status filtering.
- Date filtering and clearing filters.
- Starting a new examination.
- Examination creation.
- Assigning doctors to examination sections.
- Required selection and validation scenarios.
- Table, navigation, and responsive UI checks.

### 👨‍⚕️ 5. Doctor Workflows

- Doctor examination list navigation.
- Examination type selection.
- Examination table and reference number validation.
- Search and combined filter scenarios.
- Examination status and date filtering.
- Doctor profile information validation.
- Profile editing and field validation.
- Data persistence checks.

### 🏢 6. External Organization Workflows

- External organization creation and management.
- Required field and duplicate name validation.
- Examination type selection.
- Search and list validation.
- External organization examination lookup.
- Passport number validation.
- Filter and reset functionality.
- Navigation, session, and responsive UI checks.

### 🖥️ 7. UI/UX Validation

- Page element and placeholder validation.
- Responsive layout checks.
- Button states and navigation.
- Error message visibility.
- Table and pagination behaviour.
- Page load checks.
- Keyboard navigation and accessibility-related checks.

### 🔒 8. Security-Oriented Checks

- SQL injection input scenarios.
- Cross-site scripting (XSS) input scenarios.
- Password masking.
- OTP validation and handling.
- Session management.
- Browser history behaviour after authentication.
- Cookie and HTTPS-related checks.
- CSRF and rate-limiting scenarios.

Security-related UI automation checks do not replace dedicated penetration testing or a professional security assessment.

---

## 🏗️ Framework Design

The project follows the **Page Object Model (POM)** design pattern using Playwright and TypeScript.

- **Page classes:** Store page locators and reusable page-level actions.
- **Test specifications:** Contain test scenarios, workflows, and assertions.
- **Fixtures and setup:** Manage browser contexts, pages, and shared test configurations.
- **Utilities:** Handle environment configuration, reusable helper functions, and test data.
- **Playwright Test Runner:** Organizes and executes test cases.
- **HTML Reporter:** Generates execution reports with test results and failure details.
- **Trace Viewer:** Helps investigate failed tests through execution traces.

This separation helps reduce duplicated code, improve test reusability, and make automation maintenance more manageable when the application UI changes.

---

## 📁 Project Structure

```text
lmes-lhp-playwright-automation/
│
├── tests/
│   ├── login.spec.ts
│   ├── user-management.spec.ts
│   ├── examinee-registration.spec.ts
│   ├── examination.spec.ts
│   ├── doctor-examination.spec.ts
│   ├── doctor-profile.spec.ts
│   ├── external-organization.spec.ts
│   ├── external-organization-examination.spec.ts
│   ├── security.spec.ts
│   └── ui-ux.spec.ts
│
├── pages/
│   ├── DashboardPage.ts
│   ├── DoctorExaminationPage.ts
│   ├── DoctorProfilePage.ts
│   ├── ExaminationPage.ts
│   ├── ExamineePage.ts
│   ├── ExternalOrganizationExaminationPage.ts
│   ├── ExternalOrganizationPage.ts
│   ├── LoginPage.ts
│   └── UserManagementPage.ts
│
├── fixtures/
│   └── base.fixture.ts
│
├── utils/
│   ├── config.ts
│   └── test-data.ts
│
├── test-data/
│
├── playwright-report/
├── test-results/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

*The project structure may vary depending on the actual framework implementation and additional utilities.*

---

## 📋 Prerequisites

Install the following before running the automation suite:

1. **Node.js (LTS version)**

   Verify installation:

   ```bash
   node -v
   npm -v
   ```

2. **Playwright**

   Playwright is installed as a project dependency.

3. **A supported browser**

   - Chromium
   - Mozilla Firefox
   - WebKit

   Google Chrome and Microsoft Edge can also be used through their respective installed browser channels when configured.

4. **An IDE or code editor**

   - Visual Studio Code is recommended.

5. **Application access**

   - A valid test environment URL.
   - Authorized test user accounts and required OTP access.
   - Test data suitable for the selected test scenarios.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd lmes-lhp-playwright-automation
```

Replace `<YOUR_GITHUB_REPOSITORY_URL>` with the repository URL.

### 2. Open the Project

Open the project folder in Visual Studio Code and install the project dependencies.

### 3. Install Dependencies

Run:

```bash
npm install
```

### 4. Install Playwright Browsers

Run:

```bash
npx playwright install
```

To install only Chromium:

```bash
npx playwright install chromium
```

### 5. Verify TypeScript Compilation

If the project includes TypeScript type checking:

```bash
npx tsc --noEmit
```

---

## ⚙️ Configuration

The framework uses environment variables to manage application and test account configurations.

Create a local `.env` file in the project root.

Example configuration:

```env
# Application Configuration
BASE_URL=https://your-test-environment-url

# Browser Configuration
BROWSER=chromium
HEADLESS=false

# Test Configuration
TIMEOUT=30000

# Admin Credentials
ADMIN_EMAIL=YOUR_ADMIN_TEST_EMAIL
ADMIN_PASSWORD=YOUR_ADMIN_TEST_PASSWORD

# External Organization Credentials
EXT_ORG_EMAIL=YOUR_ORGANIZATION_TEST_EMAIL
EXT_ORG_PASSWORD=YOUR_ORGANIZATION_TEST_PASSWORD

# OTP Configuration
VALID_OTP=YOUR_TEST_OTP
EXT_ORG_OTP=YOUR_ORGANIZATION_TEST_OTP
```

**Important configuration notes:**

- Use only authorized, non-production test accounts.
- Do not commit real usernames, passwords, OTPs, patient details, or private environment URLs.
- Keep `.env` out of version control.
- Add a safe template such as `.env.example` to the repository instead.
- Ensure the configured OTP and test data are valid for the environment before execution.
- Load environment variables securely using the project's configuration implementation.

---

## ▶️ Running the Tests

### Run the Complete Test Suite

```bash
npx playwright test
```

### Run a Specific Test File

```bash
npx playwright test tests/login.spec.ts
```

Other examples:

```bash
npx playwright test tests/examinee-registration.spec.ts

npx playwright test tests/examination.spec.ts

npx playwright test tests/doctor-profile.spec.ts

npx playwright test tests/external-organization.spec.ts

npx playwright test tests/security.spec.ts
```

### Run Tests in Headed Mode

To execute tests with a visible browser window:

```bash
npx playwright test --headed
```

### Run Tests in Headless Mode

```bash
npx playwright test --headed=false
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### Run Tests in a Specific Browser

Chromium:

```bash
npx playwright test --project=chromium
```

Firefox:

```bash
npx playwright test --project=firefox
```

WebKit:

```bash
npx playwright test --project=webkit
```

These browser commands require the corresponding projects to be configured in `playwright.config.ts`.

### Run Tests from Visual Studio Code

1. Open the required test specification under the `tests/` directory.
2. Open the Playwright Test extension in Visual Studio Code.
3. Select the required test file or individual test.
4. Execute the test using the available Playwright controls.
5. Review the execution results.

---

## 🔁 Continuous Integration and Delivery

GitHub Actions runs the Playwright suite using [`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml):

- On every push to `main` or `master`.
- For pull requests targeting `main` or `master`.
- Manually from the repository's **Actions** tab using **Run workflow**.

The workflow installs dependencies and Playwright browsers, runs the test suite, then uploads the HTML report as a workflow artifact for 30 days. This project delivers test results; it does not deploy the LMES application.

Before running the workflow, configure these repository secrets under **Settings → Secrets and variables → Actions**:

- `LMES_VALID_OTP`
- `LMES_ADMIN_EMAIL` and `LMES_ADMIN_PASSWORD`
- `LMES_HELP_DESK_EMAIL` and `LMES_HELP_DESK_PASSWORD`
- `LMES_DOCTOR_EMAIL` and `LMES_DOCTOR_PASSWORD`
- `LMES_EXTERNAL_ORG_EMAIL` and `LMES_EXTERNAL_ORG_PASSWORD`

Use authorized test accounts only. If required secrets are unavailable, login tests cannot run successfully.

## 📊 Test Reports and Screenshots

The framework uses Playwright's built-in **HTML Reporter** to generate detailed test execution reports.

After test execution, generate or open the HTML report:

```bash
npx playwright show-report
```

The default report directory is:

```text
playwright-report/
```

Test execution artifacts are stored in:

```text
test-results/
```

Depending on the Playwright configuration, these artifacts may include:

- HTML execution reports.
- Failure screenshots.
- Execution traces.
- Video recordings.
- Test result attachments.

To capture execution traces, configure the `trace` option in `playwright.config.ts`.

Example:

```typescript
use: {
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

To inspect a generated trace:

```bash
npx playwright show-trace test-results/<trace-file>.zip
```

*Report and artifact generation depends on the configured reporter and test execution settings.*

---

## 🌐 Browser Support

Playwright supports the following browser engines:

| Browser Engine | Configuration |
|---|---|
| Chromium | `chromium` |
| Mozilla Firefox | `firefox` |
| WebKit | `webkit` |

The required browser projects can be configured in `playwright.config.ts`.

Example:

```typescript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
],
```

Browser versions and local environment compatibility can still affect execution.

---

## 🛡️ Test Data and Security

This project is intended for authorized QA testing only.

Before publishing or sharing the repository:

- Remove real credentials and OTP values from configuration files.
- Do not include real patient or medical information.
- Do not publish confidential application URLs or internal environment details.
- Review screenshots, HTML reports, traces, videos, logs, and test output for sensitive data.
- Use dedicated test accounts and synthetic test data.
- Keep local environment files out of Git using `.gitignore`.

Suggested `.gitignore` entries:

```gitignore
# Environment configuration
.env
.env.*

!.env.example

# Dependencies
node_modules/

# Playwright test output
test-results/
playwright-report/
playwright/.cache/

# Screenshots and generated output
screenshots/

# IDE files
.idea/
.vscode/

# Operating system files
.DS_Store
Thumbs.db
```

If credentials have already been committed to a Git repository, removing them from the latest commit is not sufficient. Rotate or invalidate the exposed credentials and review the repository history.

---

## 🧩 Troubleshooting

### Dependency Installation Issues

Try:

```bash
npm install
```

If dependency resolution issues persist, review the Node.js and npm versions and the project's package configuration.

### Browser Installation Issues

Run:

```bash
npx playwright install
```

For Linux environments requiring additional browser dependencies:

```bash
npx playwright install --with-deps
```

### Element Not Found

- Confirm that the application is accessible.
- Verify the locator in the relevant page class.
- Inspect the application DOM using browser Developer Tools.
- Check whether the element is inside an iframe.
- Verify whether the element appears after an asynchronous operation.
- Review the configured timeout and locator strategy.

### Login or OTP Failures

- Confirm that the test account is active and authorized.
- Check that the configured OTP mechanism and test data are valid.
- Ensure the application environment is available.
- Avoid reusing expired or environment-specific OTP values.

### Test Data Conflicts

Some scenarios create or update application records. Use suitable test data, check whether records already exist, and restore modified data when required.

### Test Execution Failures

- Review the terminal execution output.
- Check the Playwright HTML report.
- Inspect screenshots and execution traces.
- Verify browser compatibility.
- Check the application environment and test data.

---

## 🔮 Future Improvements

Potential areas for extending the framework include:

- Centralized environment and secret management.
- Expanded reusable fixtures and helper utilities.
- Improved cross-browser execution.
- Scheduled and browser-matrix CI runs.
- Parallel execution after test isolation is established.
- Improved test data creation and cleanup.
- API testing integration.
- Visual regression testing.
- Accessibility testing.
- Consolidated execution dashboards and trend reporting.

---

## 👩‍💻 Author

**Kasuni Nanayakkara**  
Software Quality Assurance Engineer

---

*Project: Medical Examination Automation Platform (LMES)*

*Automation: Playwright | TypeScript | Node.js | Playwright Test*

## 🤝 Project Association

This project was developed as part of the QA automation activities associated with **Novestra (Pvt) Ltd**, for the Medical Examination Automation Platform developed for **Lanka Hospitals Corporation PLC**.
