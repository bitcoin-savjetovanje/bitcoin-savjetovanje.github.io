import { spawnSync } from "node:child_process";

const projectName = "bitcoin-savjetovanje";
const branch = "main";
const args = new Set(process.argv.slice(2));
const allowDirty = args.has("--allow-dirty");
const allowBranch = args.has("--allow-branch");
const offline = args.has("--offline");
const noPush = args.has("--no-push");

function run(command, args, options = {}) {
  console.log(`\n$ ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: false,
    ...options,
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function runNpm(args) {
  if (process.env.npm_execpath) {
    run(process.execPath, [process.env.npm_execpath, ...args]);
    return;
  }

  run("npm", args);
}

function read(command, args) {
  return spawnSync(command, args, {
    encoding: "utf8",
    shell: false,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

const headBranch = read("git", ["rev-parse", "--abbrev-ref", "HEAD"]);
if (headBranch.status !== 0) {
  console.error("\nFailed to determine current Git branch:\n");
  console.error(headBranch.stderr.trim() || "git rev-parse failed");
  process.exit(1);
}

const currentBranch = headBranch.stdout.trim();
if (!allowBranch && currentBranch !== branch) {
  console.error(
    `\nRefusing to deploy from branch "${currentBranch}". Switch to "${branch}" and integrate "${branch}"/origin/${branch} first, or pass --allow-branch intentionally.\n`,
  );
  process.exit(1);
}

const gitStatus = read("git", ["status", "--porcelain"]);

if (!allowDirty && gitStatus.status === 0 && gitStatus.stdout.trim()) {
  console.error("\nRefusing to deploy with uncommitted local changes:\n");
  console.error(gitStatus.stdout.trim());
  console.error(
    "\nCommit or stash those changes first, or deploy the current local state intentionally with:\n" +
      "npm run deploy:cloudflare:dirty",
  );
  process.exit(1);
}

if (!offline) {
  run("git", ["fetch", "origin", branch]);
  const ancestorCheck = read("git", [
    "merge-base",
    "--is-ancestor",
    `origin/${branch}`,
    "HEAD",
  ]);
  if (ancestorCheck.status !== 0) {
    console.error(
      `\nRefusing to deploy: HEAD does not contain the latest commits from origin/${branch}.\n` +
        `Missing commits from origin/${branch}:`,
    );
    const missing = read("git", ["log", `HEAD..origin/${branch}`, "--oneline"]);
    if (missing.stdout.trim()) {
      console.error(missing.stdout.trim());
    }
    console.error(
      `\nIntegrate origin/${branch} (e.g. git pull --rebase origin ${branch} or merge/cherry-pick onto ${branch}) before deploying.`,
    );
    process.exit(1);
  }
}

runNpm(["run", "build"]);
runNpm(["run", "verify:dist"]);

if (!noPush && !allowDirty && !offline && currentBranch === branch) {
  run("git", ["-c", "http.postBuffer=524288000", "push", "origin", branch]);
}

runNpm([
  "exec",
  "wrangler",
  "--",
  "pages",
  "deploy",
  "dist",
  "--project-name",
  projectName,
  "--branch",
  branch,
]);
