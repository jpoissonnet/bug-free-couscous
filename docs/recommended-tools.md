# Recommended Developer Tools

> This document is maintained alongside our chezmoi dotfiles repo.
> See the Quick Setup section below to get started.

## Overview

Everyone is free to use any setup. The tools below are our **recommended defaults**
for the best developer experience, especially for new joiners.

| Category | Recommended | Alternatives |
| --- | --- | --- |
| IDE / Editor | [Visual Studio Code](https://code.visualstudio.com) | [WebStorm](https://www.jetbrains.com/webstorm), [Cursor](https://cursor.sh), [Zed](https://zed.dev) |
| Terminal | [Warp](https://www.warp.dev) | [iTerm2](https://iterm2.com), [Alacritty](https://alacritty.org), [Kitty](https://sw.kovidgoyal.net/kitty) |
| Shell & Prompt | [zsh + Oh My Zsh + Starship](https://starship.rs) | [Fish](https://fishshell.com), [Powerlevel10k](https://github.com/romkatv/powerlevel10k) |
| Node Version Manager | [fnm](https://fnm.vercel.app) | [nvm](https://github.com/nvm-sh/nvm), [Volta](https://volta.sh) |
| Package Manager | [pnpm](https://pnpm.io) | [npm](https://www.npmjs.com), [Yarn](https://yarnpkg.com), [Bun](https://bun.sh) |
| Containers | [OrbStack](https://orbstack.dev) | [Docker Desktop](https://www.docker.com/products/docker-desktop), [Podman](https://podman.io) |
| AI Coding | [GitHub Copilot](https://github.com/features/copilot) | [Cursor](https://cursor.sh), [OpenCode](https://opencode.ai) |
| Linting / Formatting | [Biome](https://biomejs.dev) | [ESLint + Prettier](https://eslint.org) |
| CLI Utilities | [fzf](https://github.com/junegunn/fzf), [ripgrep](https://github.com/BurntSushi/ripgrep), [bat](https://github.com/sharkdp/bat), [eza](https://eza.rocks), [jq](https://jqlang.github.io/jq), [tldr](https://tldr.sh) | — |

---

## IDE / Editor

Primary code editor for day-to-day development

### Visual Studio Code **★ Recommended**

Free, extensible editor with a massive ecosystem

- Website: https://code.visualstudio.com
- Install: `brew install --cask visual-studio-code`

### WebStorm

JetBrains IDE with deep JS/TS intelligence (paid)

- Website: https://www.jetbrains.com/webstorm
- Install: `brew install --cask webstorm`

### Cursor

AI-first fork of VS Code with built-in Copilot++

- Website: https://cursor.sh
- Install: `brew install --cask cursor`

### Zed

High-performance editor written in Rust

- Website: https://zed.dev
- Install: `brew install --cask zed`

## Terminal

Terminal emulator for shell access

### Warp **★ Recommended**

Modern GPU-accelerated terminal with AI built-in

- Website: https://www.warp.dev
- Install: `brew install --cask warp`

### iTerm2

Feature-rich macOS terminal replacement

- Website: https://iterm2.com
- Install: `brew install --cask iterm2`

### Alacritty

Minimal, GPU-accelerated terminal emulator

- Website: https://alacritty.org
- Install: `brew install --cask alacritty`

### Kitty

Fast, feature-rich, GPU-based terminal

- Website: https://sw.kovidgoyal.net/kitty
- Install: `brew install --cask kitty`

## Shell & Prompt

Shell configuration and prompt customization

### zsh + Oh My Zsh + Starship **★ Recommended**

zsh is the default macOS shell; Oh My Zsh adds plugins; Starship adds a beautiful prompt

- Website: https://starship.rs
- Install: `brew install starship`

### Fish

User-friendly shell with great defaults out of the box

- Website: https://fishshell.com
- Install: `brew install fish`

### Powerlevel10k

Fast, flexible zsh theme (alternative to Starship)

- Website: https://github.com/romkatv/powerlevel10k

## Node Version Manager

Manage multiple Node.js versions

### fnm **★ Recommended**

Fast and simple Node.js version manager built in Rust

- Website: https://fnm.vercel.app
- Install: `brew install fnm`

### nvm

The original Node version manager (shell script based)

- Website: https://github.com/nvm-sh/nvm
- Install: `brew install nvm`

### Volta

Fast, reliable JS tool manager with automatic version switching

- Website: https://volta.sh
- Install: `brew install volta`

## Package Manager

JavaScript / Node.js package manager

### pnpm **★ Recommended**

Fast, disk space efficient package manager

- Website: https://pnpm.io
- Install: `brew install pnpm`

### npm

Default Node.js package manager (ships with Node)

- Website: https://www.npmjs.com

### Yarn

Facebook's alternative package manager

- Website: https://yarnpkg.com
- Install: `brew install yarn`

### Bun

All-in-one JS runtime & package manager (very fast)

- Website: https://bun.sh
- Install: `brew install bun`

## Containers

Container runtime for local development

### OrbStack **★ Recommended**

Lightweight Docker & Linux VM manager for macOS (fast, low resource)

- Website: https://orbstack.dev
- Install: `brew install --cask orbstack`

### Docker Desktop

Official Docker GUI and runtime

- Website: https://www.docker.com/products/docker-desktop
- Install: `brew install --cask docker`

### Podman

Daemonless container engine (Docker-compatible)

- Website: https://podman.io
- Install: `brew install podman`

## AI Coding

AI-powered coding assistants

### GitHub Copilot **★ Recommended**

AI pair programmer integrated into VS Code / JetBrains

- Website: https://github.com/features/copilot
- VS Code extension: `GitHub.copilot`

### Cursor

AI-first editor (fork of VS Code) with built-in AI

- Website: https://cursor.sh
- Install: `brew install --cask cursor`

### OpenCode

AI coding agent for the terminal

- Website: https://opencode.ai
- npm: `npm install -g opencode-ai`

## Linting / Formatting

Code quality and formatting tools

### Biome **★ Recommended**

Fast all-in-one linter + formatter (replaces ESLint + Prettier)

- Website: https://biomejs.dev
- Install: `brew install biome`

### ESLint + Prettier

Industry standard linter + formatter combo

- Website: https://eslint.org

## CLI Utilities

Essential command-line productivity tools

### fzf **★ Recommended**

Fuzzy finder for the terminal

- Website: https://github.com/junegunn/fzf
- Install: `brew install fzf`

### ripgrep **★ Recommended**

Extremely fast text search (rg) — replaces grep

- Website: https://github.com/BurntSushi/ripgrep
- Install: `brew install ripgrep`

### bat **★ Recommended**

A cat clone with syntax highlighting and git integration

- Website: https://github.com/sharkdp/bat
- Install: `brew install bat`

### eza **★ Recommended**

Modern replacement for ls with icons and git status

- Website: https://eza.rocks
- Install: `brew install eza`

### jq **★ Recommended**

Lightweight command-line JSON processor

- Website: https://jqlang.github.io/jq
- Install: `brew install jq`

### tldr **★ Recommended**

Simplified, community-driven man pages

- Website: https://tldr.sh
- Install: `brew install tlrc`

---

## Quick Setup

Set up your entire dev environment with a single command:

```bash
# One-liner: installs chezmoi + clones repo + prompts for your preferences + installs everything
sh -c "$(curl -fsLS get.chezmoi.io)" -- init --apply <org>/dev-tools
```

You'll be prompted to choose your preferred tool for each category (IDE, terminal, etc.).
chezmoi will then install everything via Homebrew and configure your dotfiles.

### After initial setup

```bash
# Pull latest changes and re-apply
chezmoi update

# Re-run init to change your tool choices
chezmoi init --apply <org>/dev-tools

# See what chezmoi would change
chezmoi diff

# Edit a managed file
chezmoi edit ~/.zshrc
```

### What gets managed

- `~/.zshrc` — shell config with your chosen Node manager, prompt, and aliases
- `~/.gitconfig` — git defaults with your name/email
- `~/.config/starship.toml` — prompt theme (if Starship chosen)
- `~/Library/Application Support/Code/User/settings.json` — VS Code settings (if VS Code chosen)
