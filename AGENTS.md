# PromptCoach - OpenCode Plugin

## Project Overview

This is an OpenCode plugin called **PromptCoach** that evaluates user prompts in real-time and provides coaching tips to help users write better prompts for AI coding agents.

**Slogan**: Your AI prompts, leveled up.

## Tech Stack

- **Language**: TypeScript (strict mode)
- **Runtime**: Bun (OpenCode plugins run via Bun)
- **Build**: `bun build src/index.ts --outdir dist --target node`
- **Package Manager**: npm (for publishing), bun (at runtime)
- **Linting**: ESLint 9 (flat config) + Prettier
- **CI**: GitHub Actions

## Project Structure

```
opencode-prompt-coach/
├── src/
│   ├── index.ts          # Main plugin export (PromptCoach) + custom tool
│   └── evaluate.ts       # Evaluation meta-prompt, types, response parser
├── .github/
│   └── workflows/
│       ├── ci.yml        # Build + lint + typecheck on PRs
│       └── release.yml   # Publish to npm on version tags
├── package.json
├── tsconfig.json
├── eslint.config.js
├── .prettierrc
├── LICENSE               # MIT
└── README.md
```

## Key Architecture Decisions

1. **Plugin hook**: Uses `chat.message` hook to intercept user messages before they reach the LLM. This allows mutation of `output.parts` to replace prompt text with the rewritten version.

2. **Ephemeral sessions**: Evaluation calls create a temporary OpenCode session, send the meta-prompt + user prompt, then delete the session. This avoids polluting the user's conversation context.

3. **Skip logic**: Short messages, slash commands, and common follow-up replies (yes, no, ok, etc.) are skipped to avoid unnecessary evaluations.

4. **Custom tool**: The `prompt_coach` tool is registered so the LLM can also evaluate prompts on demand (used by the `/coach` command pattern).

5. **Single entry point**: Everything exports from `src/index.ts`. The plugin, custom tool, and hooks are all defined in the return object of the `PromptCoach` plugin function.

## Important Types

- `Plugin` and `PluginInput` from `@opencode-ai/plugin` - the plugin function signature and its input context
- `tool` from `@opencode-ai/plugin` - helper to define custom tools with Zod schema validation
- `Event` from `@opencode-ai/sdk` - event types for the event hook
- `EvaluationResult` in `src/evaluate.ts` - structured result from the evaluation LLM call

## Development Commands

```bash
npm install              # Install dependencies
npm run typecheck        # TypeScript type checking (tsc --noEmit)
npm run lint             # ESLint check
npm run lint:fix         # ESLint auto-fix
npm run format           # Prettier format
npm run format:check     # Prettier check
npm run check            # All checks (typecheck + lint + format)
npm run build            # Build to dist/
npm test                 # Run tests
```

## Code Style

- Prettier: no semicolons, double quotes, trailing commas
- ESLint: TypeScript strict, no unused vars (except `_` prefixed), warn on `console.log` (use `client.app.log` instead)
- All functions should have JSDoc comments
- Export types explicitly from their defining module
