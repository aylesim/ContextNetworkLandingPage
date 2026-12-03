import { expect, test } from "@playwright/test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

test.describe("routes and metadata", () => {
  test("privacy policy is a complete draft with a working contents list", async ({
    page,
  }) => {
    const response = await page.goto("/privacy");
    expect(response?.status()).toBe(200);

    await expect(page.locator("h1")).toHaveText("Privacy Policy");
    await expect(page.locator(".draft")).toContainText("Draft for review");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );

    const broken = await page.evaluate(() => {
      const results: string[] = [];
      for (const link of document.querySelectorAll<HTMLAnchorElement>(
        '.legal-toc a[href^="#"]',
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

  test("imprint is a draft and names the provider honestly", async ({
    page,
  }) => {
    const response = await page.goto("/imprint");
    expect(response?.status()).toBe(200);

    await expect(page.locator("h1")).toHaveText("Imprint");
    await expect(page.locator(".draft")).toContainText("not for publication");
    await expect(page.locator("body")).toContainText(
      "Alessandro Miracapillo and Eduardo Pesole",
    );
    await expect(page.locator("body")).toContainText("hi@contextnet.work");
    await expect(page.locator("body")).toContainText("Friedelstraße 49");
  });

  test("the contact page renders its form and links the privacy policy", async ({
    page,
  }) => {
    const response = await page.goto("/contact");
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText("Write to us.");
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
    await expect(page.locator('input[name="company"]')).toHaveCount(1);
    await expect(page.locator('a[href="/privacy"]').first()).toBeVisible();
  });

  test("every page footer links Privacy, Imprint and Contact", async ({
    page,
  }) => {
    for (const path of ["/", "/privacy", "/imprint", "/contact"]) {
      await page.goto(path);
      const footer = page.locator(".site-footer");
      await expect(footer.locator('a[href="/privacy"]')).toHaveCount(1);
      await expect(footer.locator('a[href="/imprint"]')).toHaveCount(1);
      await expect(footer.locator('a[href="/contact"]')).toHaveCount(1);
    }
  });

  test("unknown routes return the 404 page with a 404 status", async ({
    page,
  }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("not on the network");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });

  test("robots, sitemap and social image are served", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain(
      "Sitemap: https://contextnet.work/sitemap-index.xml",
    );

    const sitemap = await request.get("/sitemap-index.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("sitemap-0.xml");

    const image = await request.get("/images/og.png");
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/png");
  });

  test("the home page is indexable", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /index/,
    );
  });
});

test("the CSP allows the JSON-LD inline script", async ({ page }) => {
  await page.goto("/");
  const jsonLd = await page.evaluate(
    () =>
      document.querySelector<HTMLScriptElement>(
        'script[type="application/ld+json"]',
      )?.textContent ?? "",
  );
  expect(jsonLd.length).toBeGreaterThan(20);

  const hash = createHash("sha256").update(jsonLd).digest("base64");
  const headers = readFileSync("vercel.json", "utf8");
  expect(headers).toContain(`sha256-${hash}`);
});
