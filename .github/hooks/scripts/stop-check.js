/**
 * Stop hook: runs when the agent session is about to end.
 * - Runs the test suite if configured in .spec-config.json.
 * - Blocks completion if tests fail.
 * - Warns if no tests are configured or no test files are found.
 *
 * Reads JSON from stdin, writes JSON to stdout.
 * Cross-platform: runs via `node`, no OS-specific code.
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

function readStdin() {
  return new Promise((resolve, reject) => {
    const chunks = [];
    process.stdin.on("data", (chunk) => chunks.push(chunk));
    process.stdin.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString()));
      } catch (e) {
        resolve({});
      }
    });
    process.stdin.on("error", reject);
  });
}

function loadConfig() {
  const configPath = path.resolve(process.cwd(), ".spec-config.json");
  try {
    const raw = fs.readFileSync(configPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function isConfigured(value) {
  if (!value || typeof value !== "string") return false;
  const placeholders = [
    "null",
    "TODO",
    "PLACEHOLDER",
    "CHANGE_ME",
    "your-",
    "{",
  ];
  return !placeholders.some(
    (p) => value.toLowerCase().includes(p.toLowerCase())
  );
}

function findTestFiles(pattern) {
  // Simple test file detection using fs
  // Checks common test directories and patterns
  const cwd = process.cwd();
  const patterns = (pattern || "").split(",").map((p) => p.trim());
  let found = false;

  // Quick heuristic: check if any common test directories/files exist
  const testIndicators = [
    "tests",
    "test",
    "__tests__",
    "spec",
    "*.test.*",
    "*.spec.*",
  ];

  function walkDir(dir, depth) {
    if (depth > 3 || found) return; // Don't go too deep
    try {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (found) return;
        if (
          entry.name === "node_modules" ||
          entry.name === ".git" ||
          entry.name === ".github"
        )
          continue;

        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
          if (
            ["tests", "test", "__tests__"].includes(entry.name.toLowerCase())
          ) {
            // Check if directory has files
            try {
              const children = fs.readdirSync(fullPath);
              if (children.length > 0) {
                found = true;
                return;
              }
            } catch {}
          }
          walkDir(fullPath, depth + 1);
        } else if (entry.isFile()) {
          if (
            /\.(test|spec)\.[^.]+$/.test(entry.name) ||
            /^test_/.test(entry.name) ||
            /_test\.[^.]+$/.test(entry.name)
          ) {
            found = true;
            return;
          }
        }
      }
    } catch {}
  }

  walkDir(cwd, 0);
  return found;
}

async function main() {
  const input = await readStdin();
  const config = loadConfig();

  // No config file or test command not configured
  if (!config || !isConfigured(config.testCommand)) {
    console.log(
      JSON.stringify({
        continue: true,
        systemMessage:
          "Tests are not configured yet. Run /init-project to set up your test command in .spec-config.json.",
      })
    );
    return;
  }

  // Check if test files exist
  if (!findTestFiles(config.testFilePattern)) {
    console.log(
      JSON.stringify({
        continue: true,
        systemMessage:
          "No test files detected in the project. If you created implementation code, consider writing tests first (Red-Green-Refactor).",
      })
    );
    return;
  }

  // Run the test command
  try {
    const result = execSync(config.testCommand, {
      cwd: process.cwd(),
      stdio: ["pipe", "pipe", "pipe"],
      timeout: 55000, // Leave 5s buffer from the 60s hook timeout
    });

    // Tests passed
    console.log(JSON.stringify({ continue: true }));
  } catch (e) {
    const stdout = e.stdout ? e.stdout.toString() : "";
    const stderr = e.stderr ? e.stderr.toString() : "";
    const output = (stdout + "\n" + stderr).trim();

    // Truncate output to avoid overwhelming the response
    const truncated =
      output.length > 2000 ? output.substring(0, 2000) + "\n... (truncated)" : output;

    console.log(
      JSON.stringify({
        continue: true,
        hookSpecificOutput: {
          hookEventName: "Stop",
          decision: "block",
          reason: `Tests failed. Fix the failing tests before completing this session.\n\n${truncated}`,
        },
      })
    );
  }
}

main().catch((e) => {
  // Non-blocking on hook errors — don't prevent the agent from finishing
  console.log(
    JSON.stringify({
      continue: true,
      systemMessage: `Stop hook error: ${e.message}. Tests could not be verified.`,
    })
  );
});
