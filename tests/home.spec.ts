import { expect, test } from "@playwright/test";

const survey =
  "https://docs.google.com/forms/d/19oqfAxRKvIXlvyrdglQwBGuW-ueOEX5YZVVdNqZEOA4/viewform";

test.describe("landing page", () => {
  test("has one descriptive H1 and the primary sections", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Context Network/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(
      "The people you don't know you need to know.",
    );

    for (const id of [
      "problem",
      "idea",
      "how-it-works",
      "product",
      "who",
      "technology",
      "about",
      "pilot",
    ]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /invite-only network/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://contextnet.work/",
    );
  });

  test("all in-page navigation points at a real section", async ({ page }) => {
    await page.goto("/");

    const broken = await page.evaluate(() => {
      const results: string[] = [];
      for (const link of document.querySelectorAll<HTMLAnchorElement>(
        'a[href^="#"]',
      )) {
        const id = link.getAttribute("href")?.slice(1);
        if (id && !document.getElementById(id)) {
          results.push(link.getAttribute("href") ?? "");
        }
      }
      return results;
    });

    expect(broken).toEqual([]);
  });

  test("the research survey links are real, external and safe", async ({
    page,
  }) => {
    await page.goto("/");

    const links = page.locator(`a[href="${survey}"]`);
    expect(await links.count()).toBeGreaterThan(0);

    for (let i = 0; i < (await links.count()); i += 1) {
      await expect(links.nth(i)).toHaveAttribute("target", "_blank");
      const rel = await links.nth(i).getAttribute("rel");
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }
  });

  test("product imagery has descriptive alternative text", async ({ page }) => {
    await page.goto("/");

    const images = page.locator("img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i += 1) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt?.length ?? 0).toBeGreaterThan(20);
    }
  });

  test("no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator("#pilot").scrollIntoViewIfNeeded();

    expect(errors).toEqual([]);
  });
});
