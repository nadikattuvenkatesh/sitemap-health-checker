import axios from "axios";
import { parseStringPromise } from "xml2js";

export async function parseSitemap(url: string): Promise<string[]> {
  const response = await axios.get(url);
  const result = await parseStringPromise(response.data);

  if (result.urlset) {
    return result.urlset.url.map((u: any) => u.loc[0]);
  }

  if (result.sitemapindex) {
    let urls: string[] = [];

    for (const sitemap of result.sitemapindex.sitemap) {
      const nested = await parseSitemap(sitemap.loc[0]);
      urls.push(...nested);
    }

    return urls;
  }

  throw new Error("Invalid sitemap");
}