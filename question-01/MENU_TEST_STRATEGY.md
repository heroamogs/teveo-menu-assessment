# TEVEO Website Menu Test – Strategy & Setup (Manual Description)

URL under test: https://www.teveo.com  
Focus: main menu + sub-menu + search  
Platforms: Desktop + Mobile (priority: Mobile Safari)

## 1. GOAL OF THE TEST

The main goal is to ensure that the website navigation menu always works for customers.
When we run the test suite, we should clearly know:

- Whether the menu is usable
- What exactly failed (cookie banner, language menu, submenu, search, navigation)
- On which device (desktop/mobile)

This test is designed as a “menu health check” / regression guardrail.

---

## 2. TEST PRECONDITIONS (Environment Readiness)

Before validating any menu behavior, the test must ensure the page is in an interactive state.
On initial page load, the following blocking elements may appear:

### A. Cookie Consent Modal

- Cookie banner/modal appears on first visit
- It overlays the page and blocks interaction

Test setup:

- Detect if cookie modal is present
- Accept or configure cookies explicitly
- If cookie modal is not present, test continues without failure

Purpose:

- Prevent false failures where menu clicks are blocked by consent UI

---

### B. Language / Locale Modal

- Language selection or translation overlay may appear on page load
- Menu labels and routing depend on selected language

Test setup:

- Ensure a known language is selected (e.g. English)
- Confirm page reloads or updates correctly after language selection

Purpose:

- Ensure menu structure and labels are consistent
- Prevent failures caused by unexpected language state

Only after these preconditions are met should menu testing begin.

---

### C. Promotional / Newsletter Slide-in Modal

Observation:

- A promotional newsletter modal may slide in from the side after page load or user interaction.
- This modal can partially overlay content and intercept clicks or scroll actions.

Test setup:

- Detect if the slide-in modal appears during test execution.
- If present, close or dismiss it before continuing with menu interaction.
- If not present, the test should proceed without failure.

Purpose:

- Prevent flaky failures caused by time-based or behavior-triggered marketing UI.
- Ensure menu failures are clearly attributable to navigation issues, not promotional overlays.

---

## 3. WHAT “FULLY COVERED MENU” MEANS

Menu is considered fully covered when we validate these areas:

### A. Accessibility / Reachability

- Menu can be accessed on both desktop and mobile
- Cookie banner does not block menu interactions

### B. Functional Behavior

- Desktop: Main menu opens correctly via hover and displays all sub-menu sections
- Mobile: Hamburger menu opens and closes correctly
- Mobile: Menu sections expand/collapse correctly inside the hamburger menu
- Menu can be closed (outside click, escape key on desktop, back button on mobile)
- Search is accessible and usable from the header (desktop and mobile)

### C. Navigation Integrity

- Key menu links navigate to correct pages successfully
- No broken navigation (404 or blank page)

### D. Internationalization (Languages)

- Switching language does not break the menu
- Menu labels update correctly for selected language (or routing respects locale)

---

## 4. KEY AREAS TO CONSIDER (as risk points)

### 4.1 Cookie Banner

Risk: banner blocks clicks/hover.
Test setup:

- Detect and accept cookie banner at start of test, if present.
- If banner is not present, continue (test should not fail).

### 4.2 Multiple Languages

Risk: menu structure/labels change per locale.
Test setup:

- Run menu tests in at least 2 languages.
- Ensure language switching does not break menu layout/navigation.

### 4.3 Desktop vs Mobile

Risk: menu behavior differs:

- Desktop uses hover mega menu
- Mobile uses hamburger menu + tap to expand
  Test setup:
- Separate test flows per viewport/device
- Prioritize Mobile Safari behavior

### 4.4 Main Menu + Sub Menu

Risk: sub-menu can break due to UI overlay or z-index issues.
Test setup:

- Validate that sub-menu becomes visible
- Validate at least one representative submenu link is clickable and navigates correctly

### 4.5 Search

Risk: search icon not clickable / search overlay broken.
Test setup:

- Search icon visible
- Search input appears after click
- Basic query returns results page or suggestion list

---

## 5. TEXT STABILITY & LOCATOR STRATEGY

Menu labels, category names, and promotional text may change over time due to:

- marketing updates
- localization
- A/B testing
- content experiments

To avoid fragile tests and false failures:

- Tests should not rely on exact visible text where possible
- Prefer behavior-based validation (menu opens, submenu expands, navigation succeeds)
- Use stable identifiers such as element roles, structure, or attributes rather than full text matches
- Where text must be used, apply partial or semantic matching instead of exact wording
- Navigation success should be validated using page structure or URL patterns, not copy text

This ensures the menu test remains stable and meaningful even when UI wording changes.

---

## 6. TEST DESIGN APPROACH (Not Testing Everything)

This assessment does not require testing every menu link.
Instead, I used a **risk-based sampling approach**, focusing on validating the most critical navigation behaviors that would impact a user’s ability to browse products.

### What Was Automated for This Assessment (Desktop Safari Focus)

For the automated portion of this assessment, I focused on **desktop Safari navigation**, as it allows clear validation of menu and submenu behavior without interference from mobile-specific overlays.

The automated test validates the following:

- Main navigation menu is visible and accessible on desktop
- Hovering over a main menu item reveals its corresponding submenu (mega menu)
- Submenu container renders correctly after hover interaction
- One representative submenu link is clickable
- Clicking a submenu link successfully navigates the user away from the homepage

This approach confirms that the primary navigation mechanism works end-to-end while avoiding brittle, content-heavy assertions.

---

## 7. SUCCESS CRITERIA

The test is considered successful when the following conditions are met:

- The homepage loads successfully without blocking navigation
- The main navigation menu is visible and accessible on desktop Safari
- Hovering over a main menu item consistently reveals the corresponding submenu
- The submenu remains interactive long enough for user interaction
- At least one representative submenu link can be clicked successfully
- No critical UI errors occur during the interaction flow

When these criteria are met, we can be confident that users are able to discover and access product categories through the primary navigation menu.

Any failure in these areas should clearly indicate whether the issue is related to:

- Menu visibility
- Hover interaction
- Submenu rendering
- Navigation integrity
