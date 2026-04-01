// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

import chalk from "chalk";

/** Print a section header */
export function header(text: string): string {
  return `\n${chalk.bold.cyan("━".repeat(60))}\n${chalk.bold.white(`  ${text}`)}\n${chalk.bold.cyan("━".repeat(60))}`;
}

/** Print a sub-header */
export function subheader(text: string): string {
  return `\n${chalk.bold.yellow(`▸ ${text}`)}`;
}

/** Format a status badge */
export function badge(
  status: "installed" | "missing" | "recommended" | "alternative" | "ok" | "warn" | "error"
): string {
  const badges: Record<string, string> = {
    installed: chalk.green(" INSTALLED "),
    missing: chalk.red(" MISSING   "),
    recommended: chalk.cyan(" ★ DEFAULT "),
    alternative: chalk.gray("   ALT     "),
    ok: chalk.green(" OK    "),
    warn: chalk.yellow(" WARN  "),
    error: chalk.red(" ERROR "),
  };
  return badges[status] ?? status;
}

/**
 * Render a simple table with columns.
 * Each row is an array of strings; first row is treated as the header.
 */
export function table(headers: string[], rows: string[][]): string {
  const colWidths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => (r[i] ?? "").length))
  );

  const sep = colWidths.map((w) => "─".repeat(w + 2)).join("┼");
  const formatRow = (row: string[]) =>
    row.map((cell, i) => ` ${(cell ?? "").padEnd(colWidths[i]!)} `).join("│");

  const lines: string[] = [];
  lines.push(chalk.bold(formatRow(headers)));
  lines.push(chalk.gray(sep));
  for (const row of rows) {
    lines.push(formatRow(row));
  }
  return lines.join("\n");
}

/** Spinner-like status line */
export function statusLine(symbol: string, text: string): string {
  return `  ${symbol} ${text}`;
}

export const symbols = {
  check: chalk.green("✔"),
  cross: chalk.red("✖"),
  warn: chalk.yellow("⚠"),
  arrow: chalk.cyan("→"),
  star: chalk.yellow("★"),
  dot: chalk.gray("·"),
};
