// ---------------------------------------------------------------------------
// dx recommend — Print the recommended stack
// ---------------------------------------------------------------------------

import chalk from "chalk";
import { categories } from "../tools/registry.js";
import { header, table, symbols } from "../utils/format.js";

export async function recommendCommand(): Promise<void> {
  console.log(header("dx recommend — Recommended Developer Stack"));
  console.log(chalk.gray("\n  Our opinionated defaults for the best developer experience.\n"));

  const rows: string[][] = [];

  for (const category of categories) {
    const recommended = category.tools.filter((t) => t.recommended);
    const alternatives = category.tools.filter((t) => !t.recommended);

    const recNames = recommended.map((t) => t.name).join(", ");
    const altNames = alternatives.map((t) => t.name).join(", ") || chalk.gray("—");

    rows.push([category.label, chalk.cyan(recNames), altNames]);
  }

  console.log(table(["Category", `${symbols.star} Recommended`, "Alternatives"], rows));

  console.log(chalk.gray(`\n  Run ${chalk.cyan("dx setup")} to install tools interactively.`));
  console.log(chalk.gray(`  Run ${chalk.cyan("dx check")} to see what you already have.\n`));
}
