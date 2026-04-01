// ---------------------------------------------------------------------------
// System utility helpers
// ---------------------------------------------------------------------------

import { execa } from "execa";

/** Run a shell command and return whether it succeeded */
export async function commandExists(command: string): Promise<boolean> {
  try {
    await execa("sh", ["-c", command]);
    return true;
  } catch {
    return false;
  }
}

/** Get the current macOS version */
export async function getMacOSVersion(): Promise<string> {
  try {
    const { stdout } = await execa("sw_vers", ["-productVersion"]);
    return stdout.trim();
  } catch {
    return "unknown";
  }
}

/** Get the current shell */
export function getCurrentShell(): string {
  return process.env.SHELL ?? "/bin/zsh";
}

/** Check if Oh My Zsh is installed */
export async function isOhMyZshInstalled(): Promise<boolean> {
  const home = process.env.HOME ?? "";
  return commandExists(`test -d "${home}/.oh-my-zsh"`);
}

/** Install Oh My Zsh (unattended) */
export async function installOhMyZsh(): Promise<void> {
  await execa(
    "sh",
    [
      "-c",
      'RUNZSH=no sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"',
    ],
    { stdio: "inherit" }
  );
}

/** Get installed VS Code extensions */
export async function getInstalledVSCodeExtensions(): Promise<string[]> {
  try {
    const { stdout } = await execa("code", ["--list-extensions"]);
    return stdout.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

/** Install a VS Code extension */
export async function installVSCodeExtension(
  extensionId: string
): Promise<{ success: boolean; output: string }> {
  try {
    const result = await execa("code", ["--install-extension", extensionId]);
    return { success: true, output: result.stdout };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return { success: false, output: message };
  }
}

/** Get the Node.js version */
export async function getNodeVersion(): Promise<string> {
  try {
    const { stdout } = await execa("node", ["--version"]);
    return stdout.trim();
  } catch {
    return "not installed";
  }
}
