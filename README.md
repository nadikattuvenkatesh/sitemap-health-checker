# sitemap-health-checker

## Overview

This project validates all URLs listed in a sitemap and generates output reports that classify each URL as `Healthy`, `Redirected`, or `Broken`.

It was built to satisfy the "Sitemap URL Health Checker" assignment requirements around sitemap parsing, URL validation, error handling, maintainability, and structured reporting.

## Approach

- Parse the sitemap XML and extract URL entries.
- Support nested sitemap indexes recursively.
- Check each URL using Playwright's API request client.
- Use bounded concurrency to avoid overwhelming large sitemaps.
- Generate JSON and CSV reports for the run.
- Fail the test when any broken URLs are found.

## Assignment Coverage

- Accepts a `sitemap.xml` URL as input through `SITEMAP_URL`
- Extracts all URLs from `urlset` sitemaps
- Supports nested sitemap indexes through recursive parsing
- Captures HTTP status code and response time for every URL
- Categorizes URLs as `Healthy`, `Redirected`, or `Broken`
- Produces structured CSV and JSON reports
- Summarizes total URLs, category counts, and average response time
- Avoids hardcoded project-specific URLs or usernames
- Uses bounded parallel execution for better performance on larger sitemaps
- Handles invalid sitemap input, request failures, and timeouts

## Assumptions

- The sitemap URL is passed through the `SITEMAP_URL` environment variable.
- Redirects should be reported explicitly instead of being silently followed.
- Broken links should fail the validation run.
- Output files are written into the `output/` folder.

## Setup

Install dependencies:

```powershell
npm install
```

Install Playwright browsers if needed:

```powershell
npx playwright install
```

## Execution

Run the sitemap validation by setting the sitemap URL and executing Playwright:

```powershell
$env:SITEMAP_URL="https://example.com/sitemap.xml"
npm run check-sitemap
```

## Output

The project generates:

- `output/report.json`
- `output/report.csv`

## Sample Output

Example report summary:

```text
===== SUMMARY =====
{
  total: 120,
  healthy: 110,
  redirected: 5,
  broken: 5,
  avgTime: 420
}
```

Example CSV columns:

```text
Page Name,URL,Category,Status Code
about,https://example.com/about,Healthy,200
contact,https://example.com/contact,Redirected,301
old-page,https://example.com/old-page,Broken,404
```

The repository also includes sample generated report files in the `output/` folder.
