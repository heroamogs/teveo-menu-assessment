# TEVEO Menu Navigation – Playwright Test

## Overview

This repository contains an automated UI test written with **Playwright** to validate the **main navigation menu and submenu behavior** on the TEVEO website.

The test focuses on a **core eCommerce user flow**:

- Discovering product categories through the main menu
- Revealing submenus via user interaction
- Navigating to a product listing page

This serves as a lightweight **navigation health check** for the storefront.

---

## Scope of the Test

The automated test validates that:

1. The homepage loads successfully
2. Cookie consent banners are handled gracefully if present
3. A main navigation item is visible and interactive
4. Hovering over a main menu item reveals its submenu
5. A representative submenu link is clickable
6. Navigation to the destination page succeeds

The intent is to validate **user-facing behavior**, not internal implementation details.

---

## Selector Strategy & Test Stability

Putting into consideration that this is an eCommerce website where UI content, labels, and category names change frequently (due to marketing campaigns, localization, A/B tests, and seasonal updates), I consciously chose not to rely on visible text selectors or hard-coded menu names.

Instead, the test uses:

- **Stable structural selectors** (navigation containers and layout-based classes)
- **DOM hierarchy and interaction patterns** (hover → submenu reveal)
- **Behavior-driven assertions** (visibility and navigation outcomes)

This approach ensures the test remains:

- Resilient to text and content changes
- Less brittle and easier to maintain over time

---

## Interaction Model

The desktop menu reveals submenus via **hover interaction** rather than clicks.  
The test accurately reflects this behavior by:

- Maintaining hover state on the main menu item
- Asserting submenu visibility before interaction

This mirrors real user behavior and avoids false positives.

---

## Technology Stack

- **Playwright**
- **TypeScript**
- **WebKit (Safari engine)**

---

### Install dependencies

```bash
cd question-02

npm install
```

## Running the Test

Run test in Safari (WebKit):

```bash
npx playwright test
```

## Run in UI mode

Run test in UI mode:

```bash
npx playwright test --ui
```
