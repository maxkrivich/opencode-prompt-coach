# opencode-prompt-coach

> An [opencode](https://opencode.ai) custom command that evaluates your AI prompts and rewrites them using established prompt engineering frameworks — helping you get better results while spending fewer tokens.

---

## How it works

opencode supports custom slash commands defined as Markdown files placed in `~/.config/opencode/commands/`. This project is a single file — `commands/coach.md` — installed via a symlink so your local edits are reflected immediately without reinstalling.

Type `/coach` in opencode, enter your prompt, and get back a rating, framework breakdown, and a fully rewritten prompt.

---

## Installation

```bash
git clone https://github.com/your-org/opencode-prompt-coach
cd opencode-prompt-coach
make install
```

That's it. Open opencode and type `/coach`.

To uninstall:

```bash
make uninstall
```

---

## The 8 frameworks

| Framework | Components | Best for |
|-----------|-----------|---------|
| ⚡ **RTF** | Role · Task · Format | Code writing, debugging, focused docs |
| 🧱 **CODE** | Context · Objective · Details · Expectations | Code that must fit an existing codebase |
| 🌟 **CO-STAR** | Context · Objective · Style · Tone · Audience · Response | Docs, READMEs, audience-specific explanations |
| 🪜 **RISEN** | Role · Instructions · Steps · End goal · Narrowing | Multi-step tasks: CI/CD, migrations, refactors |
| 🏁 **RACE** | Role · Action · Context · Expectation | Code reviews and targeted fixes |
| 🧠 **CoT** | Chain of Thought | Debugging tricky logic, algorithm design |
| 🌳 **ToT** | Tree of Thoughts | Architecture decisions, design trade-offs |
| 🎯 **CARE** | Context · Action · Result · Example | Teaching patterns, before/after code |

---

## Usage

```
/coach fix my code
/coach write a function that sorts users by last active date
/coach set up GitHub Actions for a Kotlin project
/coach review this function for null pointer risks
/coach explain the difference between these two API designs
```

---

## Project structure

```
opencode-prompt-coach/
├── commands/
│   └── coach.md          ← the entire project — edit this to change behavior
├── docs/
│   └── frameworks.md     ← reference for the 8 frameworks
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   └── pull_request_template.md
├── Makefile              ← install / uninstall symlink
├── AGENTS.md
├── CONTRIBUTING.md
└── README.md
```

---

## How the symlink works

`make install` runs:

```bash
ln -sf $(CURDIR)/commands/coach.md ~/.config/opencode/commands/coach.md
```

Because it's a symlink, any edit you make to `commands/coach.md` is instantly live — no reinstall needed. opencode reads the file on each invocation.

---

## License

MIT
