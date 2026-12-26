# Playwright-Pom

End-to-end Playwright Page Object Model (POM) test automation suite in **JavaScript**, structured around Playwright official best practices and **ISTQB** standards (`CTAL-TAE v2.0`, `CTFL v4.0.1`, `CTAL-TA v4.0`).

---

## Architecture (3-Layer ISTQB TAF)

```text
Playwright-Pom/
├── playwright.config.js           # Unified config (webServer, baseURL, artifacts, Chromium/Firefox/WebKit)
├── tests/                         # Layer 1 — Test scripts & suite annotations
│   ├── search.spec.js             # EP/BVA search, item details modal, close & purchase flows
│   ├── address.spec.js            # Isolated E2E address flow, valid BVA/XSS, single-invalid-input EP
│   └── navigation.spec.js         # SPA deep-link state transitions, navbar return & inspector HUD
├── fixtures/                      # Layer 2 — Shared Playwright test.extend POM fixtures
│   └── pages.fixture.js
├── helpers/
│   ├── pages/                     # Layer 2 — Page Object Models (user-facing locators, single responsibility)
│   │   ├── Base.page.js
│   │   ├── Timeline.page.js
│   │   ├── ItemDetails.page.js
│   │   ├── MyPage.page.js
│   │   ├── PersonalInfo.page.js
│   │   ├── ShippingAddress.page.js
│   │   └── AddAddress.page.js
│   ├── data/                      # Layer 2 — Traceable synthetic datasets (EP, BVA, state transitions)
│   │   ├── search.data.js
│   │   ├── address.data.js
│   │   └── navigation.data.js
│   └── core/                      # Layer 3 — SUT-independent core utilities
│       ├── env.js
│       └── url-builder.js
├── scripts/
│   └── check-syntax.js            # Static JS syntax + 3-layer dependency & anti-pattern guard
├── sample-automation-website/     # Local Nexus Shop SPA sandbox (auto-started via webServer)
└── .github/workflows/
    └── playwright.yml             # CI quality gate (syntax/layer check + cross-browser suite)
```

**Dependency rule:** `tests/` → `fixtures/` + `helpers/{pages,data}/` → `helpers/core/`. Enforced automatically by `npm run lint:syntax`.

---

## Prerequisites

- **Node.js:** v18.0.0 or higher (v20+ recommended)
- **Playwright browsers:** Chromium, Firefox, WebKit

---

## Installation & Setup

```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env` if you need custom ports or output paths (all defaults work out of the box).

---

## Running Tests

`playwright.config.js` automatically starts the local sandbox server (`sample-automation-website/server.js`) and waits for `/health` (`200 OK`) before running tests — no second terminal required.

```bash
# Run static syntax + ISTQB 3-layer dependency check
npm run lint:syntax

# Run full cross-browser suite (Chromium, Firefox, WebKit)
npm test

# Run Chromium only
npm run test:chromium

# Run smoke subset
npm run test:smoke

# Run headed or interactive UI mode
npm run test:headed
npm run test:ui

# Open HTML report
npm run report
```

> **Windows / OneDrive note:** If the repository lives inside a OneDrive-synced folder and Playwright reports `EPERM: operation not permitted, rmdir '...\\test-results'`, set `PW_OUTPUT_DIR` to a non-synced folder (e.g. `$env:PW_OUTPUT_DIR = "$env:TEMP\\pw-results"; npm test`).

---

## ISTQB Test Coverage Summary

- **Product Search & Catalog (`tests/search.spec.js`):**
  - Equivalence Partitioning (`EP-SRCH-01..05`, `EP-SRCH-INV-01`) and Boundary Value Analysis (`BVA-SRCH-01`, 0-char empty query).
  - Modal oracle checks scoped to `#itemDetailsModal` across all 4 catalog items (`ST-DETAIL-CAT-01..04`), modal close (`ST-MODAL-01`), and purchase toast flow (`ST-MODAL-02`).
- **Shipping Address Management (`tests/address.spec.js`):**
  - Isolated full E2E journey using `test.step(...)` (`E2E-ADDR-01`).
  - Valid EP, 1-char minimum BVA (`BVA-ADDR-01`), whitespace trimming (`EP-ADDR-02`), and XSS HTML-escaping verification (`SEC-ADDR-01`).
  - Single-invalid-input EP (`EP-ADDR-INV-01..06`): tests empty and whitespace-only values for each field independently while keeping all other fields valid to prevent defect masking.
- **Navigation & HUD (`tests/navigation.spec.js`):**
  - Deep-link route state transitions including unknown-route fallback (`ST-NAV-01..06`), navbar/brand return navigation (`ST-NAV-07`), and POM Inspector drawer toggle (`ST-HUD-01`).
