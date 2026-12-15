import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

describe("Cloudflare analytics HTML injection", () => {
  let fixtureDirectory: string;

  beforeEach(async () => {
    fixtureDirectory = await mkdtemp(join(tmpdir(), "cloudflare-analytics-"));
  });

  afterEach(async () => {
    await rm(fixtureDirectory, { recursive: true, force: true });
  });

  it("adds the beacon to nested HTML pages once", async () => {
    const nestedDirectory = join(fixtureDirectory, "nested");
    await mkdir(nestedDirectory);
    await writeFile(
      join(fixtureDirectory, "index.html"),
      "<html><head><title>Home</title></head><body></body></html>"
    );
    await writeFile(
      join(nestedDirectory, "report.html"),
      "<html><head><title>Report</title></head><body></body></html>"
    );

    const scriptPath = resolve("scripts/inject-cloudflare-analytics.mjs");
    const runInjector = (): string =>
      execFileSync(process.execPath, [scriptPath, fixtureDirectory], {
        encoding: "utf8",
      });

    expect(runInjector()).to.include(
      "Added Cloudflare Web Analytics to 2 HTML file(s)."
    );

    const firstPage = await readFile(join(fixtureDirectory, "index.html"), "utf8");
    const nestedPage = await readFile(join(nestedDirectory, "report.html"), "utf8");
    expect(firstPage).to.include(
      "src='https://static.cloudflareinsights.com/beacon.min.js'"
    );
    expect(nestedPage).to.include(
      "data-cf-beacon='{\"token\": \"2970031bfc314f63a29a2bd4dd566c20\"}'"
    );

    expect(runInjector()).to.include(
      "Added Cloudflare Web Analytics to 0 HTML file(s)."
    );
    expect(await readFile(join(fixtureDirectory, "index.html"), "utf8")).to.equal(
      firstPage
    );
  });

  it("fails if an HTML page has no head element", async () => {
    await writeFile(
      join(fixtureDirectory, "fragment.html"),
      "<main>Not a full document</main>"
    );

    const scriptPath = resolve("scripts/inject-cloudflare-analytics.mjs");
    expect(() =>
      execFileSync(process.execPath, [scriptPath, fixtureDirectory], {
        encoding: "utf8",
      })
    ).to.throw();
  });
});
