#!/usr/bin/env bash
# ===========================================================================
# setup.sh — Bootstrap script for developer environment
#
# Usage:
#   curl -sSL <hosted-url>/setup.sh | bash
#   — or —
#   ./setup.sh
# ===========================================================================

set -euo pipefail

BOLD="\033[1m"
GREEN="\033[32m"
YELLOW="\033[33m"
RED="\033[31m"
CYAN="\033[36m"
RESET="\033[0m"

info()  { echo -e "  ${CYAN}→${RESET} $1"; }
ok()    { echo -e "  ${GREEN}✔${RESET} $1"; }
warn()  { echo -e "  ${YELLOW}⚠${RESET} $1"; }
fail()  { echo -e "  ${RED}✖${RESET} $1"; }

echo ""
echo -e "${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
echo -e "${BOLD}  Developer Environment Bootstrap${RESET}"
echo -e "${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
echo ""

# ── 1. Xcode Command Line Tools ──────────────────────────────────────────────
if xcode-select -p &>/dev/null; then
  ok "Xcode CLT already installed"
else
  info "Installing Xcode Command Line Tools..."
  xcode-select --install 2>/dev/null || true
  warn "A dialog may have opened. Accept it, wait for install to finish, then re-run this script."
  exit 0
fi

# ── 2. Homebrew ──────────────────────────────────────────────────────────────
if command -v brew &>/dev/null; then
  ok "Homebrew already installed"
else
  info "Installing Homebrew..."
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

  # Add to PATH for Apple Silicon Macs
  if [[ -f /opt/homebrew/bin/brew ]]; then
    eval "$(/opt/homebrew/bin/brew shellenv)"
    echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> "$HOME/.zprofile"
  fi
  ok "Homebrew installed"
fi

# ── 3. Node.js via fnm ──────────────────────────────────────────────────────
if command -v fnm &>/dev/null; then
  ok "fnm already installed"
else
  info "Installing fnm (Node version manager)..."
  brew install fnm
  ok "fnm installed"
fi

# Ensure fnm is in current shell
eval "$(fnm env --use-on-cd --shell bash)"

# Install latest LTS Node if not present
if command -v node &>/dev/null; then
  ok "Node.js $(node --version) is available"
else
  info "Installing Node.js LTS via fnm..."
  fnm install --lts
  fnm default lts-latest
  ok "Node.js installed"
fi

# ── 4. pnpm ─────────────────────────────────────────────────────────────────
if command -v pnpm &>/dev/null; then
  ok "pnpm already installed"
else
  info "Installing pnpm..."
  brew install pnpm
  ok "pnpm installed"
fi

# ── 5. dx CLI ────────────────────────────────────────────────────────────────
if command -v dx &>/dev/null; then
  ok "dx CLI already installed"
else
  info "Installing dx CLI..."
  npm install -g @yourorg/dx 2>/dev/null || {
    warn "Could not install @yourorg/dx from npm (not published yet?)."
    warn "You can install it locally: cd cli && npm install -g ."
  }
fi

# ── 6. Brewfile — install recommended tools ──────────────────────────────────
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BREWFILE="${SCRIPT_DIR}/Brewfile"

if [[ -f "$BREWFILE" ]]; then
  info "Installing tools from Brewfile..."
  brew bundle --file="$BREWFILE" --no-lock || true
  ok "Brewfile tools installed"
else
  warn "No Brewfile found at $BREWFILE — skipping bulk install"
fi

# ── 7. Oh My Zsh ────────────────────────────────────────────────────────────
if [[ -d "$HOME/.oh-my-zsh" ]]; then
  ok "Oh My Zsh already installed"
else
  info "Installing Oh My Zsh..."
  RUNZSH=no sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
  ok "Oh My Zsh installed"
fi

# ── 8. Starship prompt ──────────────────────────────────────────────────────
if command -v starship &>/dev/null; then
  # Ensure starship init is in .zshrc
  if ! grep -q 'starship init' "$HOME/.zshrc" 2>/dev/null; then
    echo 'eval "$(starship init zsh)"' >> "$HOME/.zshrc"
    ok "Starship init added to .zshrc"
  else
    ok "Starship already configured"
  fi
else
  warn "Starship not found — install it via: brew install starship"
fi

# ── 9. fnm shell integration ────────────────────────────────────────────────
if ! grep -q 'fnm env' "$HOME/.zshrc" 2>/dev/null; then
  echo 'eval "$(fnm env --use-on-cd --shell zsh)"' >> "$HOME/.zshrc"
  ok "fnm shell integration added to .zshrc"
else
  ok "fnm already in .zshrc"
fi

# ── Done ─────────────────────────────────────────────────────────────────────
echo ""
echo -e "${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
echo -e "${BOLD}  Bootstrap complete!${RESET}"
echo -e "${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
echo ""
echo -e "  Next steps:"
echo -e "    ${CYAN}dx doctor${RESET}     — check your environment health"
echo -e "    ${CYAN}dx setup${RESET}      — interactive tool setup (pick your IDE, etc.)"
echo -e "    ${CYAN}dx check${RESET}      — see what's installed vs missing"
echo -e "    ${CYAN}dx recommend${RESET}  — view the recommended stack"
echo ""
echo -e "  Restart your terminal for all changes to take effect."
echo ""
