#!/usr/bin/env node
/*
 * storyflo Desktop Extension — thin bridge.
 *
 * storyflo's MCP server is REMOTE (Streamable HTTP at the URL below). This
 * launcher uses `mcp-remote` to bridge Claude Desktop's stdio transport to
 * that remote server, so the directory-installable extension is just a proxy —
 * no secrets, no storyflo code, nothing to keep up to date locally.
 *
 * The free storyflo tools need no auth; mcp-remote handles OAuth automatically
 * if a scoped tool is ever requested.
 */
"use strict";

const { spawn } = require("node:child_process");

const STORYFLO_MCP_URL = "https://api.storyflo.com/mcp/v1";
const isWindows = process.platform === "win32";

const child = spawn(
  "npx",
  ["-y", "mcp-remote", STORYFLO_MCP_URL, "--transport", "http-only"],
  {
    stdio: "inherit",
    shell: isWindows, // npx on Windows resolves via the shell
    env: process.env,
  }
);

child.on("error", (err) => {
  process.stderr.write(`[storyflo] failed to start mcp-remote: ${err.message}\n`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code == null ? 0 : code);
});

// Forward termination so Claude Desktop can cleanly stop the bridge.
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    if (!child.killed) child.kill(sig);
  });
}
