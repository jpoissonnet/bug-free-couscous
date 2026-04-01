// ---------------------------------------------------------------------------
// dx doctor — Diagnose common environment issues
// ---------------------------------------------------------------------------

import chalk from "chalk";
import { isBrewInstalled } from "../utils/brew.js";
import {
  getMacOSVersion,
  getCurrentShell,
  isOhMyZshInstalled,
  getNodeVersion,
  commandExists,
} from "../utils/system.js";
import { header, symbols, statusLine } from "../utils/format.js";

interface DiagResult {
  label: string;
  status: "ok" | "warn" | "error";
  detail: string;
}

export async function doctorCommand(): Promise<void> {
  console.log(header("dx doctor — Environment Diagnostics"));
  console.log(chalk.gray("\n  Running health checks...\n"));

  const results: DiagResult[] = [];

  // macOS version
  const macVer = await getMacOSVersion();
  const majorVer = parseInt(macVer.split(".")[0] ?? "0", 10);
  results.push({
    label: "macOS version",
    status: majorVer >= 14 ? "ok" : majorVer >= 13 ? "warn" : "error",
    detail: macVer,
  });

  // Homebrew
  const hasBrew = await isBrewInstalled();
  results.push({
    label: "Homebrew",
    status: hasBrew ? "ok" : "error",
    detail: hasBrew ? "installed" : "NOT installed — run: /bin/bash -c \"$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\"",
  });

  // Shell
  const shell = getCurrentShell();
  results.push({
    label: "Shell",
    status: shell.includes("zsh") ? "ok" : "warn",
    detail: shell,
  });

  // Oh My Zsh
  const hasOmz = await isOhMyZshInstalled();
  results.push({
    label: "Oh My Zsh",
    status: hasOmz ? "ok" : "warn",
    detail: hasOmz ? "installed" : "not installed (optional)",
  });

  // Node.js
  const nodeVer = await getNodeVersion();
  const nodeOk = nodeVer.startsWith("v") && parseInt(nodeVer.slice(1).split(".")[0]!, 10) >= 18;
  results.push({
    label: "Node.js",
    status: nodeOk ? "ok" : nodeVer === "not installed" ? "error" : "warn",
    detail: nodeVer,
  });

  // Git
  const hasGit = await commandExists("git --version");
  results.push({
    label: "Git",
    status: hasGit ? "ok" : "error",
    detail: hasGit ? "installed" : "NOT installed",
  });

  // Docker / OrbStack
  const hasDocker = await commandExists("docker --version");
  results.push({
    label: "Container runtime",
    status: hasDocker ? "ok" : "warn",
    detail: hasDocker ? "docker CLI available" : "no docker CLI found",
  });

  // SSH key
  const hasSSH = await commandExists("test -f ~/.ssh/id_ed25519 || test -f ~/.ssh/id_rsa");
  results.push({
    label: "SSH key",
    status: hasSSH ? "ok" : "warn",
    detail: hasSSH ? "found" : "no SSH key found — run: ssh-keygen -t ed25519",
  });

  // Print results
  for (const r of results) {
    const sym = r.status === "ok" ? symbols.check : r.status === "warn" ? symbols.warn : symbols.cross;
    const color = r.status === "ok" ? chalk.white : r.status === "warn" ? chalk.yellow : chalk.red;
    console.log(statusLine(sym, `${chalk.bold(r.label.padEnd(20))} ${color(r.detail)}`));
  }

  const errors = results.filter((r) => r.status === "error").length;
  const warns = results.filter((r) => r.status === "warn").length;

  console.log();
  if (errors > 0) {
    console.log(chalk.red(`  ${errors} error(s) found. Please fix them before continuing.\n`));
  } else if (warns > 0) {
    console.log(chalk.yellow(`  ${warns} warning(s). Your environment works but could be improved.\n`));
  } else {
    console.log(chalk.green("  Everything looks good!\n"));
  }
}
