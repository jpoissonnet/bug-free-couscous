// ---------------------------------------------------------------------------
// Homebrew utility helpers
// ---------------------------------------------------------------------------

import { execa } from "execa";

/** Check if Homebrew is installed */
export async function isBrewInstalled(): Promise<boolean> {
  try {
    await execa("brew", ["--version"]);
    return true;
  } catch {
    return false;
  }
}

/** Install Homebrew (interactive — requires user confirmation) */
export async function installBrew(): Promise<void> {
  await execa(
    "/bin/bash",
    ["-c", '$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)'],
    { stdio: "inherit" }
  );
}

/** Install a Homebrew formula */
export async function brewInstall(formula: string): Promise<{ success: boolean; output: string }> {
  try {
    const result = await execa("brew", ["install", formula]);
    return { success: true, output: result.stdout };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return { success: false, output: message };
  }
}

/** Install a Homebrew cask */
export async function brewCaskInstall(cask: string): Promise<{ success: boolean; output: string }> {
  try {
    const result = await execa("brew", ["install", "--cask", cask]);
    return { success: true, output: result.stdout };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return { success: false, output: message };
  }
}

/** Check if a formula/cask is already installed */
export async function isBrewPackageInstalled(name: string): Promise<boolean> {
  try {
    await execa("brew", ["list", name]);
    return true;
  } catch {
    return false;
  }
}
