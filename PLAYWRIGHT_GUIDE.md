# 🎭 Playwright Automation - Beginner's Guide

Welcome! This document is designed to help you understand the code, folder structure, and commands used in this automation project.

---

## 📂 1. Project Folder Structure

Understanding where files live is the first step.

```text
Playwright_Automation/
├── pages/                  # Page Objects (The "Maps" of your website)
│   ├── LoginPage.js        # Selectors & actions for the Login Screen
│   └── DashboardPage.js    # Selectors & checks for the Dashboard
│
├── tests/                  # where the actual Test Cases live
│   ├── admin/              # Tests specific to Admin role
│   ├── doctor/             # Tests specific to Doctor role
│   └── auth/               # Tests for Login/Validation (Positive, Negative, UI)
│
├── utils/                  # Shared data
│   └── test_data.js        # User emails, passwords (reused in multiple tests)
│
├── playwright.config.js    # Settings (Browser, Video, Base URL)
└── PLAYWRIGHT_GUIDE.md     # You are reading this!
```

---

## ⚡ 2. Essential Commands

Open your terminal (VS Code Terminal or PowerShell) and run these commands:

| Goal | Command |
| :--- | :--- |
| **Run All Tests** | `npx playwright test` |
| **Run in UI Mode** (Best for learning!) | `npx playwright test --ui` |
| **Run Specific Folder** | `npx playwright test tests/doctor` |
| **View Test Report** | `npx playwright show-report` |
| **Debug Tests** | `npx playwright test --debug` |

---

## 📝 3. Cheat Sheet: Writing Code

Here are the most common things you will do in Playwright.

### A. Finding Elements (Locators)
Playwright tries to find elements like a user would.

```javascript
// Click a button with text "Login"
await page.getByRole('button', { name: 'Login' }).click();

// Fill a text box that has a placeholder "Enter email"
await page.getByPlaceholder('Enter email').fill('user@test.com');

// Find valid text on the screen
await page.getByText('Welcome Back').isVisible();
```

### B. Performing Actions
```javascript
// Typing
await page.locator('#email').fill('my@email.com');

// Clicking
await page.locator('#submit-btn').click();

// Checking a specific dashboard URL
await expect(page).toHaveURL(/dashboard/);
```

### C. Assertions (Checking Results)
Tests must "assert" that something happened.

```javascript
// Check if an error message appears
await expect(page.locator('.error')).toBeVisible();

// Check if a button is hidden
await expect(page.locator('#loading')).toBeHidden();

// Check if an input field is empty
await expect(page.locator('#search')).toBeEmpty();
```

---

## 🚀 4. How to Create a New Test

1. Create a new file in `tests/`, e.g., `tests/example.spec.js`.
2. Add the basic template:

```javascript
import { test, expect } from '@playwright/test';

test('My First Test', async ({ page }) => {
  // 1. Go to the site
  await page.goto('https://google.com');

  // 2. Perform actions
  await page.getByRole('combobox').fill('Playwright');

  // 3. Verify something
  await expect(page).toHaveTitle(/Google/);
});
```
