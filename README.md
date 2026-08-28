# Playwright-Pom
# ⚡ Playwright Page Object Model (POM) Test Automation Suite
A robust end-to-end test automation framework built with **Playwright** and JavaScript, implementing the **Page Object Model (POM)** design pattern.
---
## 📋 Table of Contents
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Running the Application & Tests](#-running-the-application--tests)
- [Test Scenarios Covered](#-test-scenarios-covered)
- [Test Reports](#-test-reports)
---

## 🛠 Architecture & Tech Stack
* **Framework:** [Playwright Test](https://playwright.dev/)
* **Design Pattern:** Page Object Model (POM)
* **Language:** JavaScript (Node.js)
* **Target Application:** Nexus Shop & Account Management Portal (`http://localhost:3000`)
---
## 📁 Project Structure
```text
Playwright-Pom/
├── pages/                      # Page Object Classes
│   ├── Base.page.js            # Base page with shared navigation & helper methods
│   ├── Timeline.page.js        # Timeline & search locators/actions
│   ├── ItemDetails.page.js     # Product details & purchase verification
│   ├── MyPage.page.js          # User account overview & navigation
│   ├── PersonalInfo.page.js    # Personal information page
│   ├── ShippingAddress.page.js # Saved addresses list & actions
│   └── AddAddress.page.js      # Add new shipping address form
├── specs/                      # Test Specifications
│   ├── search.test.js          # Product search and item detail assertions
│   └── newAddress.test.js      # Full E2E user flow (Address creation & verification)
├── package.json                # Dependencies and scripts
└── .gitignore                  # Git ignore rules
⚙️ Prerequisites
Node.js: v18.0.0 or higher (Download Node.js)
Git: Installed on your system
🚀 Installation & Setup
Clone the repository:

bash
git clone https://github.com/shawon-barua/Playwright-Pom.git
cd Playwright-Pom
Install project dependencies:

bash
npm install
Install Playwright browser binaries:

bash
npx playwright install chromium
🏃 Running the Application & Tests
Step 1: Start the Target Web Application
Make sure the target application server is running on http://localhost:3000:

bash
node server.js
(Leave this terminal running in the background).

Step 2: Execute the Playwright Tests
Open a second terminal window in your project root and choose how you want to run the tests:

1. Run all tests (Headless mode)
bash
npx playwright test
2. Run with Playwright Interactive UI Mode (Recommended)
bash
npx playwright test --ui
3. Run in Headed Browser Mode (Watch browser interactions)
bash
npx playwright test --headed
4. Run a specific test file
bash
# Run only the Search tests
npx playwright test specs/search.test.js
# Run only the Address E2E tests
npx playwright test specs/newAddress.test.js
🧪 Test Scenarios Covered
🔍 1. Product Search & Catalog (search.test.js)
Search for MacBook: Verifies timeline header visibility, types into search box, and asserts input value.
Item Title Check: Clicks the search result, verifies purchase button visibility, and asserts the title contains "MacBook".
📦 2. Account Profile & Address Management (newAddress.test.js)
Navigation: Traverses from Timeline → My Page → Personal Information → Shipping Address.
Add Shipping Address: Opens address creation modal, validates "Add Details" header.
Form Submission: Fills First Name, Last Name, and Address fields, and submits the form.
Verification: Asserts redirection to My Page and verifies the new address appears in the saved addresses list using regular expression matching.
📊 Test Reports
After running the tests, view the comprehensive HTML test report:

bash
npx playwright show-report
👤 Author
Shawon — QA Automation Architect

