import { test as base } from "@playwright/test";
import { parseSitemap } from "../utils/sitemapParser";
import { checkUrl, UrlResult } from "../utils/urlChecker";

type SitemapFixture = {
  results: UrlResult[];
};

const MAX_CONCURRENT_URL_CHECKS = 10;

export const test = base.extend<SitemapFixture>({
  results: async ({}, use) => {
    const sitemapUrl = process.env.SITEMAP_URL;

    if (!sitemapUrl) {
      throw new Error("SITEMAP_URL not provided");
    }

    console.log("Parsing sitemap...");
    const urls = await parseSitemap(sitemapUrl);

    console.log(`Found ${urls.length} URLs`);

    const results: UrlResult[] = [];

    const responses = await runWithConcurrencyLimit(
      urls,
      MAX_CONCURRENT_URL_CHECKS,
      checkUrl
    );
    results.push(...responses);

    await use(results);
  },
});

async function runWithConcurrencyLimit<T, R>(
  items: T[],
  limit: number,
  task: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex;
      nextIndex += 1;
      results[currentIndex] = await task(items[currentIndex]);
    }
  }

  const workerCount = Math.min(limit, items.length);
  await Promise.all(
    Array.from({ length: workerCount }, () => worker())
  );

  return results;
}
