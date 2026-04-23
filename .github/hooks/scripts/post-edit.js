/**
 * PostToolUse hook: runs after file-editing tool invocations.
 * - Scans edited files for accidental secret patterns (always runs).
 * - Runs lint/format if configured in .spec-config.json (skips if unconfigured).
 *
 * Reads JSON from stdin, writes JSON to stdout.
 * Cross-platform: runs via `node`, no OS-specific code.
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

// Tools that edit files
const FILE_EDIT_TOOLS = new Set([
  "create_file",
  "replace_string_in_file",
  "multi_replace_string_in_file",
  "edit_notebook_file",
]);

// Patterns that suggest accidentally committed secrets
const SECRET_PATTERNS = [
  // Generic API keys and tokens
  /(?:api[_-]?key|api[_-]?secret|access[_-]?token|auth[_-]?token|secret[_-]?key)\s*[:=]\s*["'][^"']{8,}["']/i,
  // AWS-style keys
  /AKIA[0-9A-Z]{16}/,
  // Private keys
  /-----BEGIN (?:RSA |EC |DSA )?PRIVATE KEY-----/,
  // Connection strings with credentials
  /(?:mongodb|postgres|mysql|redis|amqp):\/\/[^:]+:[^@]+@/i,
  // Common env var patterns with inline values (not references)
  /(?:PASSWORD|SECRET|TOKEN|CREDENTIAL)\s*[:=]\s*["'][^"']{8,}["']/i,
];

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
  // Detect placeholder values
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

function scanForSecrets(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const warnings = [];
    const lines = content.split("\n");

    for (let i = 0; i < lines.length; i++) {
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.test(lines[i])) {
          warnings.push(
            `Possible secret detected at ${path.basename(filePath)}:${i + 1} (pattern: ${pattern.source.substring(0, 40)}...)`
          );
          break; // One warning per line is enough
        }
      }
    }

    return warnings;
  } catch {
    return [];
  }
}

function runCommand(command, cwd) {
  try {
    execSync(command, {
      cwd,
      stdio: ["pipe", "pipe", "pipe"],
      timeout: 10000,
    });
    return null;
  } catch (e) {
    return e.stderr ? e.stderr.toString().trim() : e.message;
  }
}

async function main() {
  const input = await readStdin();
  const toolName = input.tool_name || "";
  const warnings = [];

  // Only act on file-editing tools
  if (!FILE_EDIT_TOOLS.has(toolName)) {
    console.log(JSON.stringify({ continue: true }));
    return;
  }

  // Get the file path from tool input
  const toolInput = input.tool_input || {};
  const filePath = toolInput.filePath || toolInput.path || "";

  // Secret scan (always runs, even before init)
  if (filePath && fs.existsSync(filePath)) {
    const secretWarnings = scanForSecrets(filePath);
    warnings.push(...secretWarnings);
  }

  // Lint/format (only if configured)
  const config = loadConfig();
  if (config) {
    const cwd = process.cwd();

    if (isConfigured(config.formatCommand) && filePath) {
      const formatCmd = config.formatCommand.replace(
        /\$FILE/g,
        `"${filePath}"`
      );
      const err = runCommand(formatCmd, cwd);
      if (err) {
        warnings.push(`Formatter warning: ${err.substring(0, 200)}`);
      }
    }

    if (isConfigured(config.lintCommand) && filePath) {
      const lintCmd = config.lintCommand.replace(/\$FILE/g, `"${filePath}"`);
      const err = runCommand(lintCmd, cwd);
      if (err) {
        warnings.push(`Linter warning: ${err.substring(0, 200)}`);
      }
    }
  }

  // Output
  const result = { continue: true };
  if (warnings.length > 0) {
    result.systemMessage = warnings.join("\n");
  }
  console.log(JSON.stringify(result));
}

main().catch((e) => {
  // Non-blocking: output continue with error info
  console.log(
    JSON.stringify({
      continue: true,
      systemMessage: `Post-edit hook error: ${e.message}`,
    })
  );
});
