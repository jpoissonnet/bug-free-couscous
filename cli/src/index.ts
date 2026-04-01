#!/usr/bin/env node
// ---------------------------------------------------------------------------
// dx — Developer Experience CLI
// ---------------------------------------------------------------------------

import { Command } from "commander";
import { setupCommand } from "./commands/setup.js";
import { checkCommand } from "./commands/check.js";
import { doctorCommand } from "./commands/doctor.js";
import { recommendCommand } from "./commands/recommend.js";
import { generateBrewfileCommand, generateDocsCommand } from "./commands/generate.js";

const program = new Command();

program
  .name("dx")
  .description("Developer experience CLI — recommended tools, setup automation, and environment checks")
  .version("1.0.0");

program
  .command("setup")
  .description("Interactive guided setup — walk through each category and install your picks")
  .action(setupCommand);

program
  .command("check")
  .description("Audit your machine — show which recommended tools are installed or missing")
  .action(checkCommand);

program
  .command("doctor")
  .description("Diagnose common environment issues (Homebrew, Node, shell, SSH, etc.)")
  .action(doctorCommand);

program
  .command("recommend")
  .description("Print the full recommended stack as a table")
  .action(recommendCommand);

const generate = program
  .command("generate")
  .description("Generate config files from the tool registry");

generate
  .command("brewfile")
  .description("Generate a Homebrew Brewfile from the registry")
  .option("-a, --all", "Include alternative tools (not just recommended)", false)
  .option("-o, --output <path>", "Output file path", "Brewfile")
  .action(generateBrewfileCommand);

generate
  .command("docs")
  .description("Generate a Markdown document suitable for Confluence")
  .option("-o, --output <path>", "Output file path", "docs/recommended-tools.md")
  .action(generateDocsCommand);

program.parse();
