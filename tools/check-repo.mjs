import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const checks = [];
const check = (label, ok, detail = "") => checks.push({ label, ok, detail });
const exists = (p) => existsSync(p);

for (const p of ["README.md", ".gitignore", "public/index.html", "public/styles.css", "config/queue.json", ".github/pull_request_template.md", "CONTRIBUTING.md", "CHANGELOG.md"]) {
  check(`File exists: ${p}`, exists(p));
}

try {
  JSON.parse(readFileSync("config/queue.json", "utf8"));
  check("Queue config is valid JSON", true);
} catch (error) {
  check("Queue config is valid JSON", false, error.message);
}

try {
  const branch = execFileSync("git", ["branch", "--show-current"], { encoding: "utf8" }).trim();
  check("Git repository is available", true, `Current branch: ${branch}`);
  const branches = execFileSync("git", ["branch", "--list"], { encoding: "utf8" });
  for (const expected of ["main"]) check(`Local branch exists: ${expected}`, branches.split("\n").some(x => x.trim() === expected));
  const log = execFileSync("git", ["log", "--oneline", "-5"], { encoding: "utf8" });
  check("Git commit history exists", Boolean(log.trim()));
  if (process.argv.includes("--online")) {
    console.log("\nOnline checks are intentionally not automated by this local script.");
    console.log("Manually verify GitHub rulesets, remote branches, merged PRs, reviews, and Releases.");
  }
} catch (error) {
  check("Git repository is available", false, "Run this inside a cloned/initialized Git repository.");
}

console.log("\nRepository checklist:");
for (const item of checks) console.log(`${item.ok ? "PASS" : "TODO"}  ${item.label}${item.detail ? " — " + item.detail : ""}`);
const failed = checks.filter(x => !x.ok).length;
console.log(`\n${checks.length - failed}/${checks.length} local checks passed.`);
console.log("Note: this script cannot prove GitHub branch protection, reviews, PR merges, or a published release.");
if (failed) process.exitCode = 1;
