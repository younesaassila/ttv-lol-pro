const { execSync } = require("node:child_process");
const { mkdirSync } = require("node:fs");
const path = require("node:path");
const AdmZip = require("adm-zip");
const { version } = require("../package.json");

const SUPPORTED_BROWSERS = new Set(["chromium", "firefox"]);

try {
  const [browser] = process.argv.slice(2);
  if (!SUPPORTED_BROWSERS.has(browser)) {
    throw TypeError(
      `Invalid browser. Valid browsers are: ${[...SUPPORTED_BROWSERS].join(", ")}`
    );
  }

  execSync(`npm run build:${browser}`, { stdio: "inherit" });
  mkdirSync("releases", { recursive: true });

  const zipName = `v${version}-${browser}.zip`;
  const zipPath = path.join("releases", zipName);

  const zip = new AdmZip();
  zip.addLocalFolder(path.join("dist", "webext-prod"));
  zip.writeZip(zipPath);

  console.log(`Generated '${zipPath}' successfully!`);
} catch (error) {
  console.error("Script failed:", error);
  process.exit(1);
}
