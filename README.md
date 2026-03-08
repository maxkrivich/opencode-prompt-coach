# PromptCoach

> Your AI prompts, leveled up.

An [OpenCode](https://opencode.ai) plugin that evaluates your prompts in real-time, provides coaching tips, and rewrites vague prompts into clear, actionable instructions.

## Why?

Most developers new to AI-assisted coding struggle with prompt quality. A vague prompt like _"fix the bug"_ produces vague results. **PromptCoach** sits between you and the AI, catches weak prompts before they're sent, and teaches you to write better ones over time.

## Features

- **Auto-evaluation** - every prompt is scored (1-10) before it reaches the AI
- **Smart rewriting** - low-scoring prompts get an improved version applied automatically
- **Category breakdown** - specificity, context, scope, constraints, and OpenCode feature usage
- **On-demand analysis** - use the `prompt_coach` tool for deeper prompt coaching
- **Non-intrusive** - good prompts (7+) get a brief toast; only weak prompts trigger suggestions
- **Skip logic** - commands, short replies, and follow-ups are ignored automatically

## Installation

Add the plugin to your `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["opencode-prompt-coach"]
}
```

That's it. Restart OpenCode and PromptCoach will load automatically.

## How It Works

```
  You type a prompt
       |
       v
  PromptCoach intercepts it
       |
       v
  Should we evaluate?  ──── No (command, short reply) ──── Pass through
       |
      Yes
       |
       v
  LLM evaluates your prompt
       |
       v
  Score >= 7?  ──── Yes ──── Toast: "PromptCoach: 8/10 - Nice prompt!"
       |
      No
       |
       v
  Show issues + tips via toast
  Replace prompt with improved version
       |
       v
  Improved prompt is sent to the AI
```

### Example

**You type:**
```
fix the bug
```

**PromptCoach evaluates (score: 3/10):**
```
Issues:
- Too vague: which bug? In what file?
- No context: no error message or expected behavior

Tips:
1. Specify the file and function where the bug occurs
2. Include the error message or describe the unexpected behavior
3. Use @file references to point the AI at relevant code

Suggested rewrite:
"Fix the TypeError in src/api/auth.ts:42 where login() returns
undefined instead of a user object when the email contains
special characters"
```

**The rewritten prompt is sent to the AI instead.**

### On-Demand Analysis

You can also ask the AI to evaluate a prompt using the registered `prompt_coach` tool:

```
Can you evaluate this prompt for me: "add dark mode to the app"
```

The AI will call the `prompt_coach` tool and return a detailed markdown analysis with scores, category breakdowns, and improvement suggestions.

## Configuration

### Disabling the plugin

To temporarily disable PromptCoach without removing it from your config:

```json
{
  "tools": {
    "prompt_coach": false
  }
}
```

### Disabling for specific agents

```json
{
  "agent": {
    "plan": {
      "tools": {
        "prompt_coach": false
      }
    }
  }
}
```

## How Much Does It Cost?

Each auto-evaluation makes one additional LLM call (~500-800 tokens for the meta-prompt, ~200-400 tokens for the response). To minimize cost:

- Very short messages are skipped (< 15 chars)
- Slash commands (`/undo`, `/share`, etc.) are skipped
- Common follow-up replies ("yes", "ok", "looks good") are skipped
- You can disable auto-evaluation via the tools config above

## Contributing

We welcome contributions! Here's how to get started.

### Prerequisites

- [Node.js](https://nodejs.org/) >= 20
- npm (comes with Node.js)
- [OpenCode](https://opencode.ai) installed (for testing)

### Local Development

1. **Clone the repo:**

   ```bash
   git clone https://github.com/maxkrivich/opencode-prompt-coach.git
   cd opencode-prompt-coach
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run checks:**

   ```bash
   npm run check    # typecheck + lint + format check
   ```

4. **Build:**

   ```bash
   npm run build    # outputs to dist/
   ```

5. **Test locally with OpenCode:**

   Copy the plugin to your project's local plugins directory:

   ```bash
   # From your target project directory
   mkdir -p .opencode/plugins
   cp /path/to/opencode-prompt-coach/src/index.ts .opencode/plugins/prompt-coach.ts
   cp /path/to/opencode-prompt-coach/src/evaluate.ts .opencode/plugins/evaluate.ts
   ```

   Or use npm link:

   ```bash
   # In the plugin repo
   npm link

   # In your project's opencode.json
   # { "plugin": ["opencode-prompt-coach"] }
   ```

   Then start OpenCode and test your changes.

### Available Scripts

| Command | Description |
|---|---|
| `npm run build` | Build to `dist/` using Bun |
| `npm run typecheck` | TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | ESLint check |
| `npm run lint:fix` | ESLint auto-fix |
| `npm run format` | Prettier format |
| `npm run format:check` | Prettier check only |
| `npm run check` | Run all checks (typecheck + lint + format) |
| `npm test` | Run tests |

### Code Style

- **TypeScript** with strict mode enabled
- **Prettier** for formatting (no semicolons, double quotes, trailing commas)
- **ESLint** for linting (TypeScript strict rules)
- All exported functions should have **JSDoc comments**
- Use `client.app.log()` instead of `console.log` for structured logging

### Submitting Changes

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-improvement`)
3. Make your changes
4. Run `npm run check` to ensure everything passes
5. Commit with a descriptive message
6. Push and open a Pull Request

### Reporting Issues

Found a bug or have a feature request? [Open an issue](https://github.com/maxkrivich/opencode-prompt-coach/issues/new).

## License

[MIT](LICENSE)
