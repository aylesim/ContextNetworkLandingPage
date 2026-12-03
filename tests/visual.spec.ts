import { expect, test } from "@playwright/test";

const widths = [320, 375, 390, 768, 1024, 1440, 1920];

for (const width of widths) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const overflow = await page.evaluate(() => ({
      html: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      body: document.body.scrollWidth - document.body.clientWidth,
    }));

    expect(overflow.html).toBeLessThanOrEqual(1);
    expect(overflow.body).toBeLessThanOrEqual(1);
  });

  test(`legal pages fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/privacy", "/imprint", "/contact"]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });
}

test("product screenshots load at desktop and mobile sizes", async ({
  page,
}) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const count = await page.locator("img").count();
    for (let i = 0; i < count; i += 1) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
    }

    const images = await page.evaluate(() =>
      Array.from(document.images).map((image) => ({
        alt: image.alt,
        loaded: image.complete && image.naturalWidth > 0,
      })),
    );

    expect(images.length).toBeGreaterThanOrEqual(3);
    expect(images.every((image) => image.loaded)).toBe(true);
  }
});

test("primary calls to action stay visible and usable on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const primary = page.getByRole("link", { name: "Help shape the pilot" });
  await expect(primary).toBeVisible();
  const box = await primary.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
});
