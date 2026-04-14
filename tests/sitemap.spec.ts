import { expect } from "@playwright/test";
import { test } from "../fixtures/sitemapFixture";
import { generateReport } from "../utils/reporter";

test("Validate Sitemap URLs", async ({ results }) => {
  await generateReport(results);

  const brokenUrls = results.filter(r => r.category === "Broken");

  console.log(`Broken URLs: ${brokenUrls.length}`);

  expect(
    brokenUrls,
    `Expected no broken URLs, but found ${brokenUrls.length}: ${brokenUrls
      .map(result => result.url)
      .join(", ")}`
  ).toHaveLength(0);
});
