import { test, expect } from "@playwright/test";

test("Desktop Safari: main menu and submenu work correctly", async ({
  page,
}) => {
  await page.goto("/");

  // Accept cookie banner if present
  const acceptButton = page.getByRole("button", {
    name: /akzeptieren|annehmen|accept/i,
  });

  if (await acceptButton.isVisible().catch(() => false)) {
    await acceptButton.click();
  }

  // Hover over main menu item
  const mainMenuItem = page.locator("nav.header__inline-menu a").first();

  await expect(mainMenuItem).toBeVisible();
  await mainMenuItem.hover();

  // Validate submenu appears
  const subMenu = page.locator(".mega-menu");
  await expect(subMenu.first()).toBeVisible();

  //Click one representative submenu link
  const subMenuLink = subMenu.locator("a").first();
  await expect(subMenuLink).toBeVisible();
  await subMenuLink.click();

  // Validate navigation succeeded
  await expect(page).toHaveURL(/teveo\.com/);
});
