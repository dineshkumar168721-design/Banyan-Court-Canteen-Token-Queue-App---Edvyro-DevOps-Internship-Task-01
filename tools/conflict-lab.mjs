import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const run = (args) => execFileSync("git", args, { stdio: "inherit" });
const capture = (args) => execFileSync("git", args, { encoding: "utf8" }).trim();

if (capture(["status", "--porcelain"])) {
  console.error("Please commit or stash your changes first. Working tree is not clean.");
  process.exit(1);
}

const current = capture(["branch", "--show-current"]);
if (current !== "main") {
  console.error(`Please run this from main (current branch: ${current}).`);
  process.exit(1);
}

const original = readFileSync("config/queue.json", "utf8");
const config = JSON.parse(original);
if (!Object.hasOwn(config, "averageServiceSeconds")) {
  console.error("config/queue.json needs averageServiceSeconds.");
  process.exit(1);
}

const baseBranch = "conflict/base";
const fastBranch = "conflict/queue-fast";
const slowBranch = "conflict/queue-slow";
for (const branch of [baseBranch, fastBranch, slowBranch]) {
  try { run(["branch", "-D", branch]); } catch {}
}

run(["switch", "-c", baseBranch]);
run(["switch", "-c", fastBranch]);
let fast = JSON.parse(original);
fast.averageServiceSeconds = 120;
writeFileSync("config/queue.json", JSON.stringify(fast, null, 2) + "\n");
run(["add", "config/queue.json"]);
run(["commit", "-m", "Set faster sample queue service time"]);

run(["switch", baseBranch]);
run(["switch", "-c", slowBranch]);
let slow = JSON.parse(original);
slow.averageServiceSeconds = 240;
writeFileSync("config/queue.json", JSON.stringify(slow, null, 2) + "\n");
run(["add", "config/queue.json"]);
run(["commit", "-m", "Set slower sample queue service time"]);

console.log("\nConflict branches are ready.");
console.log(`Current branch: ${slowBranch}`);
console.log(`Now run: git merge ${fastBranch}`);
console.log("This creates the intended conflict. Nothing has been pushed.");
