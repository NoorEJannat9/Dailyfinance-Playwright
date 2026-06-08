# DailyFinance Playwright Automation

Automated end-to-end test suite for [https://dailyfinance.roadtocareer.net](https://dailyfinance.roadtocareer.net) built with **Playwright (JavaScript)** following the **Page Object Model (POM)** architecture.

---

## 📋 Test Cases

The full standard test case document is here:
👉 [Test Case Sheet](./TEST_CASES.md)

---

## 🗂️ Project Structure

```
playwright-project/
├── pages/                    # Page Object Model classes
│   ├── RegisterPage.js
│   ├── LoginPage.js
│   ├── ResetPasswordPage.js
│   ├── DashboardPage.js
│   ├── ProfilePage.js
│   └── AdminPage.js
├── tests/                    # Test specifications
│   └── auth.spec.js
├── utils/                    # Helper utilities
│   └── gmailHelper.js        # IMAP-based Gmail reader
├── .env                      # Secret credentials (not committed)
├── .env.example              # Template showing required variables
├── .gitignore
├── package.json
└── playwright.config.js
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/NoorEJannat9/dailyfinance-playwright.git
cd dailyfinance-playwright
```

### 2. Install dependencies
```bash
npm install
npx playwright install chromium
```

### 3. Configure environment variables

Copy the example file and fill in your credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```
ADMIN_EMAIL=admin@test.com
ADMIN_PASSWORD=admin123
GMAIL_USER=your_gmail@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

> **How to get a Gmail App Password:**
> Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) → Create a new app password → Copy the 16-character code

### 4. Run the tests
```bash
npx playwright test --headed
```

### 5. View the HTML report
```bash
npx playwright show-report
```

---

## 🧪 Test Coverage

| TC | Test Case | Type |
|----|-----------|------|
| TC01 | Register new user and assert congratulations message | Positive |
| TC02 | Forgot password with empty email — assert error | Negative |
| TC03 | Forgot password with unregistered email — assert error | Negative |
| TC04 | Send reset link with valid registered email | Positive |
| TC05 | Retrieve reset link from Gmail and set new password | Positive |
| TC06 | Add 2 items (all fields + mandatory only) and assert both appear | Positive |
| TC07 | Update profile email to new Gmail | Positive |
| TC08a | Login with updated email — assert success | Positive |
| TC08b | Login with old email — assert failure | Negative |
| TC09 | Admin login with credentials from .env | Positive |
| TC10 | Admin searches updated email on admin dashboard | Positive |

---

## 📊 HTML Report Screenshot

![Playwright HTML Report](https://drive.google.com/file/d/1rPJ17nTSaPg80W9pj2nBjhNEc8vYsrnt/view?usp=drive_link)

---

## 🎥 Automation Video

The full automation process video is available here:
👉 [Watch Full Automation Video](https://drive.google.com/file/d/1i5cXKJSfKyLfW5k4EutJ93ajM8EUQQ1m/view?usp=sharing)

---

## 🔐 Security Note

Admin credentials and Gmail credentials are stored exclusively in the `.env` file which is listed in `.gitignore` and is **never committed to the repository**. This satisfies the assignment requirement: *"Admin credentials must be sent from the terminal securely."*

---

## 🛠️ Tech Stack

- [Playwright](https://playwright.dev/) — Test automation framework
- JavaScript / Node.js
- Page Object Model (POM) architecture
- IMAP + mailparser — Gmail email reading
- dotenv — Secure credential management
