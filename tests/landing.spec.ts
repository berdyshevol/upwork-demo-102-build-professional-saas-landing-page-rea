import { test, expect } from "@playwright/test";

// ---------------------------------------------------------------------------
// Acceptance criterion 1: Dark-theme landing page loads with the 4 in-scope
// sections (Header, Hero, Features, Pricing, Footer).
// ---------------------------------------------------------------------------
test("loads a dark-theme landing page with header, hero, features, pricing and footer", async ({
  page,
}) => {
  await page.goto("/");

  // Dark theme: body background should be a dark color.
  const bg = await page.evaluate(() =>
    getComputedStyle(document.body).backgroundColor
  );
  const [r, g, b] = bg.match(/\d+/g)!.map(Number);
  expect(r + g + b).toBeLessThan(180); // clearly dark

  await expect(page.getByTestId("site-header")).toBeVisible();
  await expect(page.locator("#hero")).toBeVisible();
  await expect(page.locator("#features")).toBeVisible();
  await expect(page.locator("#pricing")).toBeVisible();
  await expect(page.locator("footer")).toBeVisible();

  // PRD-specific copy, not lorem ipsum.
  await expect(
    page.getByRole("heading", { name: /real-time/i })
  ).toBeVisible();
});

// ---------------------------------------------------------------------------
// Acceptance criterion 1 (responsive): no horizontal scroll at 320/768/1200.
// ---------------------------------------------------------------------------
for (const width of [320, 768, 1200]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflows).toBe(false);
  });
}

// ---------------------------------------------------------------------------
// Acceptance criterion 2: Sign Up modal opens centered; close button & ESC
// dismiss it.
// ---------------------------------------------------------------------------
test("Sign Up opens a centered modal that the close button dismisses", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByTestId("nav-signup").click();

  const modal = page.getByTestId("auth-modal");
  await expect(modal).toBeVisible();
  await expect(modal).toHaveAttribute("role", "dialog");
  await expect(
    page.getByRole("heading", { name: /create your account/i })
  ).toBeVisible();

  // Roughly centered horizontally within the viewport.
  const box = await modal.boundingBox();
  const vw = page.viewportSize()!.width;
  expect(box).not.toBeNull();
  const center = box!.x + box!.width / 2;
  expect(Math.abs(center - vw / 2)).toBeLessThan(vw * 0.15);

  await page.getByTestId("modal-close").click();
  await expect(modal).toBeHidden();
});

// ---------------------------------------------------------------------------
// Acceptance criterion 2 (Login + ESC): Login modal opens and ESC dismisses.
// ---------------------------------------------------------------------------
test("Login opens a modal that ESC dismisses", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("nav-login").click();

  const modal = page.getByTestId("auth-modal");
  await expect(modal).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /welcome back/i })
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(modal).toBeHidden();
});

// ---------------------------------------------------------------------------
// Acceptance criterion 3 (edge): invalid email blocks submission with an
// inline error.
// ---------------------------------------------------------------------------
test("invalid email shows an inline error and blocks submission", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByTestId("nav-signup").click();

  await page.getByTestId("email-input").fill("not-an-email");
  await page.getByTestId("password-input").fill("longenough123");
  await page.getByTestId("auth-submit").click();

  await expect(page.getByTestId("email-error")).toBeVisible();
  await expect(page.getByTestId("email-error")).toContainText(/valid email/i);
  // Submission blocked: no spinner / no success.
  await expect(page.getByTestId("auth-spinner")).toHaveCount(0);
});

// ---------------------------------------------------------------------------
// Acceptance criterion 3 (edge): short password blocks submission.
// ---------------------------------------------------------------------------
test("password shorter than 8 chars shows an inline error and blocks submission", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByTestId("nav-signup").click();

  await page.getByTestId("email-input").fill("trader@stocksense.io");
  await page.getByTestId("password-input").fill("short");
  await page.getByTestId("auth-submit").click();

  await expect(page.getByTestId("password-error")).toBeVisible();
  await expect(page.getByTestId("password-error")).toContainText(
    /at least 8/i
  );
  await expect(page.getByTestId("auth-spinner")).toHaveCount(0);
});

// ---------------------------------------------------------------------------
// Acceptance criterion 3 (happy): valid input shows a loading spinner.
// ---------------------------------------------------------------------------
test("valid input shows a loading spinner on submit", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("nav-signup").click();

  await page.getByTestId("email-input").fill("trader@stocksense.io");
  await page.getByTestId("password-input").fill("supersecure1");
  await page.getByTestId("auth-submit").click();

  await expect(page.getByTestId("auth-spinner")).toBeVisible();
  // No validation errors on valid input.
  await expect(page.getByTestId("email-error")).toHaveCount(0);
  await expect(page.getByTestId("password-error")).toHaveCount(0);
});

// ---------------------------------------------------------------------------
// Acceptance criterion 4: header nav links anchor to the right sections and
// scroll behaviour is smooth.
// ---------------------------------------------------------------------------
test("header nav links anchor-scroll to their sections", async ({ page }) => {
  await page.goto("/");

  // Smooth scroll is enabled on the document.
  const scrollBehavior = await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior
  );
  expect(scrollBehavior).toBe("smooth");

  await expect(page.getByTestId("nav-link-features")).toHaveAttribute(
    "href",
    "#features"
  );
  await page.getByTestId("nav-link-pricing").click();
  await expect(page).toHaveURL(/#pricing$/);
  await expect(page.locator("#pricing")).toBeInViewport();
});

// ---------------------------------------------------------------------------
// Acceptance criterion 4 (hover): primary buttons declare a hover state.
// ---------------------------------------------------------------------------
test("primary buttons declare a visible hover state", async ({ page }) => {
  await page.goto("/");
  const cls = await page.getByTestId("nav-signup").getAttribute("class");
  expect(cls).toMatch(/hover:/);
});

// ---------------------------------------------------------------------------
// Pricing data model: three static tiers render, one highlighted.
// ---------------------------------------------------------------------------
test("pricing renders three tiers with one highlighted", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByTestId("pricing-card");
  await expect(cards).toHaveCount(3);
  await expect(page.getByTestId("pricing-card-highlighted")).toHaveCount(1);
});
