import { request } from "@playwright/test";

export interface UrlResult {
  pageName: string;
  url: string;
  status: number;
  time: number;
  category: string;
}

export async function checkUrl(url: string): Promise<UrlResult> {
  const context = await request.newContext();
  const start = Date.now();

  try {
    const response = await context.get(url, {
      timeout: 10000,
      maxRedirects: 0,
    });
    const time = Date.now() - start;

    const status = response.status();

    return {
      pageName: getPageName(url),
      url,
      status,
      time,
      category:
        status >= 400
          ? "Broken"
          : status >= 300
          ? "Redirected"
          : "Healthy",
    };
  } catch {
    return {
      pageName: getPageName(url),
      url,
      status: 0,
      time: Date.now() - start,
      category: "Broken",
    };
  } finally {
    await context.dispose();
  }
}

function getPageName(url: string): string {
  const parts = url.split("/");
  return parts.pop() || "Homepage";
}
