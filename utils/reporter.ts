import fs from "fs";
import { createObjectCsvWriter } from "csv-writer";
import { UrlResult } from "./urlChecker";

export async function generateReport(results: UrlResult[]) {
  const total = results.length;
  const healthy = results.filter(r => r.category === "Healthy").length;
  const redirected = results.filter(r => r.category === "Redirected").length;
  const broken = results.filter(r => r.category === "Broken").length;

  const avgTime =
    total === 0 ? 0 : results.reduce((sum, r) => sum + r.time, 0) / total;

  const summary = {
    total,
    healthy,
    redirected,
    broken,
    avgTime,
  };

  console.log("\n===== SUMMARY =====");
  console.log(summary);

  // JSON Report
  fs.writeFileSync(
    "output/report.json",
    JSON.stringify({ results, summary }, null, 2)
  );

  // CSV Report
  const csvWriter = createObjectCsvWriter({
    path: "output/report.csv",
    header: [
      { id: "pageName", title: "Page Name" },
      { id: "url", title: "URL" },
      { id: "category", title: "Category" },
      { id: "status", title: "Status Code" },
    ],
  });

  await csvWriter.writeRecords(results);
}
