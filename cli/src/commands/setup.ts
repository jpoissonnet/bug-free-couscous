// ---------------------------------------------------------------------------
// dx setup — Interactive guided setup
// ---------------------------------------------------------------------------

import { select, confirm } from "@inquirer/prompts";
import chalk from "chalk";
import { categories, type Tool } from "../tools/registry.js";
import { isBrewInstalled, installBrew, brewInstall, brewCaskInstall } from "../utils/brew.js";
import { commandExists, isOhMyZshInstalled, installOhMyZsh, installVSCodeExtension } from "../utils/system.js";
import { header, symbols, statusLine } from "../utils/format.js";

export async function setupCommand(): Promise<void> {
  console.log(header("dx setup — Developer Environment Setup"));
  console.log(chalk.gray("\n  Walk through each tool category and install your picks.\n"));

  // 1. Ensure Homebrew is available
  const hasBrew = await isBrewInstalled();
  if (!hasBrew) {
    console.log(statusLine(symbols.warn, "Homebrew is not installed."));
    const shouldInstall = await confirm({ message: "Install Homebrew now?" });
    if (shouldInstall) {
      await installBrew();
    } else {
      console.log(chalk.red("\n  Homebrew is required. Aborting.\n"));
      process.exit(1);
    }
  } else {
    console.log(statusLine(symbols.check, "Homebrew detected"));
  }

  const installed: string[] = [];
  const skipped: string[] = [];

  // 2. Walk through each category
  for (const category of categories) {
    console.log(header(category.label));
    console.log(chalk.gray(`  ${category.description}\n`));

    const recommended = category.tools.find((t) => t.recommended);
    const choices = category.tools.map((t) => ({
      name: `${t.name}${t.recommended ? chalk.cyan(" ★ recommended") : ""}`,
      value: t.name,
      description: t.description,
    }));
    choices.push({ name: chalk.gray("Skip this category"), value: "__skip__", description: "" });

    const picked = await select({
      message: `Choose your ${category.label.toLowerCase()}:`,
      choices,
      default: recommended?.name,
    });

    if (picked === "__skip__") {
      skipped.push(category.label);
      continue;
    }

    const tool = category.tools.find((t) => t.name === picked)!;
    await installTool(tool);
    installed.push(tool.name);
  }

  // 3. Oh My Zsh special case
  const hasOmz = await isOhMyZshInstalled();
  if (!hasOmz) {
    const shouldInstall = await confirm({ message: "Install Oh My Zsh?" });
    if (shouldInstall) {
      await installOhMyZsh();
      installed.push("Oh My Zsh");
    }
  }

  // 4. Summary
  console.log(header("Setup Complete"));
  if (installed.length > 0) {
    console.log(chalk.green(`\n  Installed (${installed.length}):`));
    for (const name of installed) {
      console.log(statusLine(symbols.check, name));
    }
  }
  if (skipped.length > 0) {
    console.log(chalk.yellow(`\n  Skipped (${skipped.length}):`));
    for (const name of skipped) {
      console.log(statusLine(symbols.dot, name));
    }
  }
  console.log();
}

async function installTool(tool: Tool): Promise<void> {
  // Check if already installed
  if (tool.installCheck) {
    const exists = await commandExists(tool.installCheck);
    if (exists) {
      console.log(statusLine(symbols.check, `${tool.name} is already installed`));
      return;
    }
  }

  console.log(statusLine(symbols.arrow, `Installing ${tool.name}...`));

  if (tool.brewCask) {
    const result = await brewCaskInstall(tool.brewCask);
    console.log(result.success
      ? statusLine(symbols.check, `${tool.name} installed`)
      : statusLine(symbols.cross, `Failed: ${result.output}`));
  } else if (tool.brewFormula) {
    const result = await brewInstall(tool.brewFormula);
    console.log(result.success
      ? statusLine(symbols.check, `${tool.name} installed`)
      : statusLine(symbols.cross, `Failed: ${result.output}`));
  } else if (tool.vscodeExtension) {
    const result = await installVSCodeExtension(tool.vscodeExtension);
    console.log(result.success
      ? statusLine(symbols.check, `${tool.name} extension installed`)
      : statusLine(symbols.cross, `Failed: ${result.output}`));
  } else {
    console.log(statusLine(symbols.warn, `No automated install for ${tool.name} — visit ${tool.url}`));
  }
}
