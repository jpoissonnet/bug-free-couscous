// ---------------------------------------------------------------------------
// dx check — Audit installed tools
// ---------------------------------------------------------------------------

import chalk from "chalk";
import { categories } from "../tools/registry.js";
import { commandExists } from "../utils/system.js";
import { header, badge, table, symbols, statusLine } from "../utils/format.js";

export async function checkCommand(): Promise<void> {
  console.log(header("dx check — Environment Audit"));
  console.log(chalk.gray("\n  Checking which recommended tools are installed...\n"));

  let totalInstalled = 0;
  let totalMissing = 0;

  for (const category of categories) {
    const rows: string[][] = [];

    for (const tool of category.tools) {
      let status: "installed" | "missing" = "missing";
      if (tool.installCheck) {
        const exists = await commandExists(tool.installCheck);
        status = exists ? "installed" : "missing";
      }

      if (tool.recommended) {
        if (status === "installed") totalInstalled++;
        else totalMissing++;
      }

      const rec = tool.recommended ? "★" : " ";
      rows.push([rec, tool.name, badge(status), tool.url]);
    }

    console.log(`\n${chalk.bold.yellow(`▸ ${category.label}`)}  ${chalk.gray(category.description)}`);
    console.log(table(["", "Tool", "Status", "URL"], rows));
  }

  console.log(header("Summary"));
  console.log(statusLine(symbols.check, `${totalInstalled} recommended tool(s) installed`));
  if (totalMissing > 0) {
    console.log(statusLine(symbols.cross, `${totalMissing} recommended tool(s) missing`));
    console.log(chalk.gray(`\n  Run ${chalk.cyan("dx setup")} to install missing tools.\n`));
  } else {
    console.log(chalk.green("\n  All recommended tools are installed!\n"));
  }
}
