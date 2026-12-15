import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const analyticsSnippet =
  `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "2970031bfc314f63a29a2bd4dd566c20"}'></script><!-- End Cloudflare Web Analytics -->`;

/**
 * Adds the Cloudflare beacon to HTML documents beneath a directory.
 *
 * @param {string} directoryPath - Directory containing static HTML documents.
 * @returns {Promise<number>} Number of HTML documents updated.
 */
async function injectAnalytics(directoryPath) {
  const entries = await readdir(directoryPath, { withFileTypes: true });
  let updatedFiles = 0;

  for (const entry of entries) {
    const entryPath = path.join(directoryPath, entry.name);

    if (entry.isDirectory()) {
      updatedFiles += await injectAnalytics(entryPath);
      continue;
    }

    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".html")) {
      continue;
    }

    const html = await readFile(entryPath, "utf8");
    if (html.includes(analyticsSnippet)) {
      continue;
    }

    const closingHead = /<\/head\s*>/i.exec(html);
    if (!closingHead) {
      throw new Error(`Cannot add Cloudflare analytics to ${entryPath}: missing </head>`);
    }

    const updatedHtml =
      `${html.slice(0, closingHead.index)}${analyticsSnippet}\n${html.slice(closingHead.index)}`;
    await writeFile(entryPath, updatedHtml);
    updatedFiles += 1;
  }

  return updatedFiles;
}

/**
 * Runs the analytics injection for the supplied directory (defaults to docs).
 *
 * @returns {Promise<void>}
 */
async function main() {
  const directoryPath = path.resolve(process.argv[2] ?? "docs");
  const updatedFiles = await injectAnalytics(directoryPath);
  process.stdout.write(
    `Added Cloudflare Web Analytics to ${updatedFiles} HTML file(s).\n`
  );
}

await main();
