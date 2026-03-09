# Contributing

Thanks for your interest in contributing to `opencode-prompt-coach`.

---

## What this project is

A single Markdown file — `commands/coach.md` — that opencode loads as a custom `/coach` slash command. There is no build step, no TypeScript, no dependencies. If you want to change how the coach behaves, you edit that one file.

---

## Setup

```bash
git clone https://github.com/your-org/opencode-prompt-coach
cd opencode-prompt-coach
make install
```

That's all. opencode will now show `/coach` in the slash command menu.

---

## Making changes

All coaching behavior lives in `commands/coach.md`. Because the install creates a symlink, any edit you make is live immediately — just save the file and run `/coach` again in opencode. No reinstall needed.

Things you might want to improve:
- The framework selection logic
- The output format or report structure
- Adding a new prompt engineering framework
- Fixing unclear or incorrect instructions

If you add a new framework, also add it to the table in `README.md` and `docs/frameworks.md`.

---

## What makes a good contribution

Good:
- Improving the coaching prompt for clearer, more actionable output
- Adding a well-established prompt engineering framework with a clear use case
- Fixing typos or incorrect framework descriptions
- Improving the README or docs

Please avoid:
- Adding a build system, `package.json`, or any dependencies
- Renaming `coach.md` — the filename is the slash command name and changing it breaks existing users
- Adding TypeScript, an MCP server, or any runtime code

---

## Submitting a pull request

1. Fork the repo and create a branch: `git checkout -b my-change`
2. Edit `commands/coach.md` (and docs if relevant)
3. Test by running `/coach` in opencode with a few different prompt types
4. Open a pull request — fill out the PR template and describe what you changed and why

---

## Reporting bugs or requesting features

Use the issue templates:
- **Bug report** — something `/coach` does wrong or unexpectedly
- **Feature request** — a new framework, output format, or behavior you'd like to see
