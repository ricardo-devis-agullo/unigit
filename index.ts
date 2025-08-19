#!/usr/bin/env node

import { execSync } from "node:child_process";
import { mkdirSync, cpSync, rmSync } from "node:fs";
import { parseArgs } from "node:util";
import os from "node:os";
import path from "node:path";

function tryRemove(path: string) {
  try {
    rmSync(path, { recursive: true });
  } catch {}
}

let tmpPath: string = "";
try {
  const {
    positionals: [repo],
    values: { path: repoPath, destination, branch },
  } = parseArgs({
    args: process.argv.slice(2),
    allowPositionals: true,
    options: {
      branch: {
        type: "string",
        default: "",
        short: "b",
      },
      path: {
        type: "string",
        default: "",
        short: "p",
      },
      destination: {
        type: "string",
        default: "",
        short: "d",
      },
    },
  });

  if (!repo) {
    console.error("Repository is required");
    process.exit(1);
  }

  tmpPath = path.join(os.tmpdir(), crypto.randomUUID());
  mkdirSync(tmpPath, { recursive: true });

  execSync(
    `git clone ${branch ? `-b ${branch}` : ""} --depth=1 ${repo} ${tmpPath}`,
    { stdio: ["inherit", "ignore", "inherit"] }
  );
  tryRemove(path.join(tmpPath, ".git"));

  const dirToCopy = path.join(tmpPath, repoPath);
  const baseFolder =
    repoPath || repo.split("/").pop()?.replace(".git", "") || "";

  cpSync(dirToCopy, path.join(process.cwd(), destination || baseFolder), {
    recursive: true,
  });
} catch (e) {
  console.error(e);
} finally {
  if (tmpPath) {
    tryRemove(tmpPath);
  }
}
