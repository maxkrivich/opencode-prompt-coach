# AGENTS.md

Guidelines for AI agents (Codex, Claude, Copilot, etc.) working on this repo.

---

## What this project is

`opencode-prompt-coach` is a **single Markdown file** — `commands/coach.md` — that opencode loads as a custom `/coach` slash command.

It is **not** a TypeScript project. It is **not** an MCP server. It is **not** a CLI tool. There is no build step. There is no `dist/`. The entire coaching logic lives in one `.md` file.

---

## Architecture

```
commands/coach.md   ← the whole project
Makefile            ← symlinks coach.md into ~/.config/opencode/commands/
```

`make install` creates:
```
~/.config/opencode/commands/coach.md → /path/to/repo/commands/coach.md
```

opencode discovers any `.md` file in `~/.config/opencode/commands/` and exposes it as a slash command. The filename becomes the command name — `coach.md` → `/coach`.

---

## Key constraints

- **Do not add TypeScript, a build system, or an MCP server** — the project was deliberately simplified to a single Markdown file
- **Do not rename `coach.md`** — the filename is the slash command name; renaming it changes or breaks the command for existing users
- **Do not add a `package.json`** — there are no dependencies
- **All coaching logic lives in `commands/coach.md`** — that is the only file that matters for behavior

---

## How to change the coaching behavior

Edit `commands/coach.md`. Because the install is a symlink, changes are live immediately — no `make install` needed after the first install.

Things you might want to change:
- The system prompt / instructions at the top of the file
- The framework selection logic or framework table
- The output format / report structure
- Adding or removing frameworks

---

## How to test changes

1. Run `make install` once (if not already installed)
2. Edit `commands/coach.md`
3. Open opencode and type `/coach` — changes are live immediately

There is no automated test suite. Testing is manual via opencode.

---

## What NOT to do

- Do not create `dist/`, `src/`, `node_modules/`, or any build artifacts
- Do not add a `prepublishOnly` script or npm publish workflow
- Do not change the Makefile symlink target path — it must point to `~/.config/opencode/commands/`
- Do not add runtime dependencies
