// ---------------------------------------------------------------------------
// Tool Registry — Single source of truth for all recommended developer tools
// ---------------------------------------------------------------------------

export interface Tool {
  /** Human-readable name */
  name: string;
  /** Short description */
  description: string;
  /** Homebrew formula name (CLI tools) */
  brewFormula?: string;
  /** Homebrew cask name (GUI apps) */
  brewCask?: string;
  /** Command to check if the tool is installed (e.g. "code --version") */
  installCheck?: string;
  /** URL to the tool's homepage */
  url: string;
  /** Whether this is the recommended tool for the category */
  recommended: boolean;
  /** Optional VS Code extension ID */
  vscodeExtension?: string;
  /** npm global package name, if applicable */
  npmPackage?: string;
}

export interface Category {
  id: string;
  label: string;
  description: string;
  tools: Tool[];
}

// ---------------------------------------------------------------------------
// Categories & tools
// ---------------------------------------------------------------------------

export const categories: Category[] = [
  // ── IDE / Editor ──────────────────────────────────────────────────────
  {
    id: "ide",
    label: "IDE / Editor",
    description: "Primary code editor for day-to-day development",
    tools: [
      {
        name: "Visual Studio Code",
        description: "Free, extensible editor with a massive ecosystem",
        brewCask: "visual-studio-code",
        installCheck: "code --version",
        url: "https://code.visualstudio.com",
        recommended: true,
      },
      {
        name: "WebStorm",
        description: "JetBrains IDE with deep JS/TS intelligence (paid)",
        brewCask: "webstorm",
        installCheck: "webstorm --version",
        url: "https://www.jetbrains.com/webstorm",
        recommended: false,
      },
      {
        name: "Cursor",
        description: "AI-first fork of VS Code with built-in Copilot++",
        brewCask: "cursor",
        installCheck: "cursor --version",
        url: "https://cursor.sh",
        recommended: false,
      },
      {
        name: "Zed",
        description: "High-performance editor written in Rust",
        brewCask: "zed",
        installCheck: "zed --version",
        url: "https://zed.dev",
        recommended: false,
      },
    ],
  },

  // ── Terminal ───────────────────────────────────────────────────────────
  {
    id: "terminal",
    label: "Terminal",
    description: "Terminal emulator for shell access",
    tools: [
      {
        name: "Warp",
        description: "Modern GPU-accelerated terminal with AI built-in",
        brewCask: "warp",
        installCheck: "ls /Applications/Warp.app",
        url: "https://www.warp.dev",
        recommended: true,
      },
      {
        name: "iTerm2",
        description: "Feature-rich macOS terminal replacement",
        brewCask: "iterm2",
        installCheck: "ls /Applications/iTerm.app",
        url: "https://iterm2.com",
        recommended: false,
      },
      {
        name: "Alacritty",
        description: "Minimal, GPU-accelerated terminal emulator",
        brewCask: "alacritty",
        installCheck: "alacritty --version",
        url: "https://alacritty.org",
        recommended: false,
      },
      {
        name: "Kitty",
        description: "Fast, feature-rich, GPU-based terminal",
        brewCask: "kitty",
        installCheck: "kitty --version",
        url: "https://sw.kovidgoyal.net/kitty",
        recommended: false,
      },
    ],
  },

  // ── Shell & Prompt ────────────────────────────────────────────────────
  {
    id: "shell",
    label: "Shell & Prompt",
    description: "Shell configuration and prompt customization",
    tools: [
      {
        name: "zsh + Oh My Zsh + Starship",
        description:
          "zsh is the default macOS shell; Oh My Zsh adds plugins; Starship adds a beautiful prompt",
        brewFormula: "starship",
        installCheck: "starship --version",
        url: "https://starship.rs",
        recommended: true,
      },
      {
        name: "Fish",
        description: "User-friendly shell with great defaults out of the box",
        brewFormula: "fish",
        installCheck: "fish --version",
        url: "https://fishshell.com",
        recommended: false,
      },
      {
        name: "Powerlevel10k",
        description: "Fast, flexible zsh theme (alternative to Starship)",
        installCheck: "test -d ${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/themes/powerlevel10k",
        url: "https://github.com/romkatv/powerlevel10k",
        recommended: false,
      },
    ],
  },

  // ── Node Version Manager ──────────────────────────────────────────────
  {
    id: "node-version",
    label: "Node Version Manager",
    description: "Manage multiple Node.js versions",
    tools: [
      {
        name: "fnm",
        description: "Fast and simple Node.js version manager built in Rust",
        brewFormula: "fnm",
        installCheck: "fnm --version",
        url: "https://fnm.vercel.app",
        recommended: true,
      },
      {
        name: "nvm",
        description: "The original Node version manager (shell script based)",
        brewFormula: "nvm",
        installCheck: "command -v nvm",
        url: "https://github.com/nvm-sh/nvm",
        recommended: false,
      },
      {
        name: "Volta",
        description: "Fast, reliable JS tool manager with automatic version switching",
        brewFormula: "volta",
        installCheck: "volta --version",
        url: "https://volta.sh",
        recommended: false,
      },
    ],
  },

  // ── Package Manager ───────────────────────────────────────────────────
  {
    id: "package-manager",
    label: "Package Manager",
    description: "JavaScript / Node.js package manager",
    tools: [
      {
        name: "pnpm",
        description: "Fast, disk space efficient package manager",
        brewFormula: "pnpm",
        installCheck: "pnpm --version",
        url: "https://pnpm.io",
        recommended: true,
      },
      {
        name: "npm",
        description: "Default Node.js package manager (ships with Node)",
        installCheck: "npm --version",
        url: "https://www.npmjs.com",
        recommended: false,
      },
      {
        name: "Yarn",
        description: "Facebook's alternative package manager",
        brewFormula: "yarn",
        installCheck: "yarn --version",
        url: "https://yarnpkg.com",
        recommended: false,
      },
      {
        name: "Bun",
        description: "All-in-one JS runtime & package manager (very fast)",
        brewFormula: "bun",
        installCheck: "bun --version",
        url: "https://bun.sh",
        recommended: false,
      },
    ],
  },

  // ── Containers ────────────────────────────────────────────────────────
  {
    id: "containers",
    label: "Containers",
    description: "Container runtime for local development",
    tools: [
      {
        name: "OrbStack",
        description: "Lightweight Docker & Linux VM manager for macOS (fast, low resource)",
        brewCask: "orbstack",
        installCheck: "orbctl version",
        url: "https://orbstack.dev",
        recommended: true,
      },
      {
        name: "Docker Desktop",
        description: "Official Docker GUI and runtime",
        brewCask: "docker",
        installCheck: "docker --version",
        url: "https://www.docker.com/products/docker-desktop",
        recommended: false,
      },
      {
        name: "Podman",
        description: "Daemonless container engine (Docker-compatible)",
        brewFormula: "podman",
        installCheck: "podman --version",
        url: "https://podman.io",
        recommended: false,
      },
    ],
  },

  // ── AI Coding ─────────────────────────────────────────────────────────
  {
    id: "ai-coding",
    label: "AI Coding",
    description: "AI-powered coding assistants",
    tools: [
      {
        name: "GitHub Copilot",
        description: "AI pair programmer integrated into VS Code / JetBrains",
        vscodeExtension: "GitHub.copilot",
        installCheck: "code --list-extensions | grep -i copilot",
        url: "https://github.com/features/copilot",
        recommended: true,
      },
      {
        name: "Cursor",
        description: "AI-first editor (fork of VS Code) with built-in AI",
        brewCask: "cursor",
        installCheck: "cursor --version",
        url: "https://cursor.sh",
        recommended: false,
      },
      {
        name: "OpenCode",
        description: "AI coding agent for the terminal",
        npmPackage: "opencode-ai",
        installCheck: "opencode --version",
        url: "https://opencode.ai",
        recommended: false,
      },
    ],
  },

  // ── Linting / Formatting ──────────────────────────────────────────────
  {
    id: "linting",
    label: "Linting / Formatting",
    description: "Code quality and formatting tools",
    tools: [
      {
        name: "Biome",
        description: "Fast all-in-one linter + formatter (replaces ESLint + Prettier)",
        brewFormula: "biome",
        installCheck: "biome --version",
        url: "https://biomejs.dev",
        recommended: true,
      },
      {
        name: "ESLint + Prettier",
        description: "Industry standard linter + formatter combo",
        installCheck: "eslint --version",
        url: "https://eslint.org",
        recommended: false,
      },
    ],
  },

  // ── CLI Utilities ─────────────────────────────────────────────────────
  {
    id: "cli-utils",
    label: "CLI Utilities",
    description: "Essential command-line productivity tools",
    tools: [
      {
        name: "fzf",
        description: "Fuzzy finder for the terminal",
        brewFormula: "fzf",
        installCheck: "fzf --version",
        url: "https://github.com/junegunn/fzf",
        recommended: true,
      },
      {
        name: "ripgrep",
        description: "Extremely fast text search (rg) — replaces grep",
        brewFormula: "ripgrep",
        installCheck: "rg --version",
        url: "https://github.com/BurntSushi/ripgrep",
        recommended: true,
      },
      {
        name: "bat",
        description: "A cat clone with syntax highlighting and git integration",
        brewFormula: "bat",
        installCheck: "bat --version",
        url: "https://github.com/sharkdp/bat",
        recommended: true,
      },
      {
        name: "eza",
        description: "Modern replacement for ls with icons and git status",
        brewFormula: "eza",
        installCheck: "eza --version",
        url: "https://eza.rocks",
        recommended: true,
      },
      {
        name: "jq",
        description: "Lightweight command-line JSON processor",
        brewFormula: "jq",
        installCheck: "jq --version",
        url: "https://jqlang.github.io/jq",
        recommended: true,
      },
      {
        name: "tldr",
        description: "Simplified, community-driven man pages",
        brewFormula: "tlrc",
        installCheck: "tldr --version",
        url: "https://tldr.sh",
        recommended: true,
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------

/** Get all recommended tools across all categories */
export function getRecommendedTools(): { category: Category; tool: Tool }[] {
  return categories.flatMap((cat) =>
    cat.tools
      .filter((t) => t.recommended)
      .map((tool) => ({ category: cat, tool }))
  );
}

/** Get a category by its id */
export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

/** Get all Homebrew formulas (non-cask) from recommended tools */
export function getBrewFormulas(onlyRecommended = true): string[] {
  return categories.flatMap((cat) =>
    cat.tools
      .filter((t) => (onlyRecommended ? t.recommended : true) && t.brewFormula)
      .map((t) => t.brewFormula!)
  );
}

/** Get all Homebrew casks from recommended tools */
export function getBrewCasks(onlyRecommended = true): string[] {
  return categories.flatMap((cat) =>
    cat.tools
      .filter((t) => (onlyRecommended ? t.recommended : true) && t.brewCask)
      .map((t) => t.brewCask!)
  );
}

/** Get all VS Code extensions from recommended tools */
export function getVSCodeExtensions(onlyRecommended = true): string[] {
  return categories.flatMap((cat) =>
    cat.tools
      .filter(
        (t) => (onlyRecommended ? t.recommended : true) && t.vscodeExtension
      )
      .map((t) => t.vscodeExtension!)
  );
}
