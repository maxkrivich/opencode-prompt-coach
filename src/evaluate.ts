/**
 * PromptCoach evaluation engine.
 *
 * Contains the meta-prompt used to evaluate user prompts,
 * the response types, and a parser for the LLM's output.
 */

/** Score breakdown by category (each 1-5). */
export interface CategoryScores {
  /** Does the prompt clearly describe what to do? */
  specificity: number
  /** Does the prompt reference files, errors, or existing patterns? */
  context: number
  /** Is the task well-bounded or open-ended? */
  scope: number
  /** Are there clear acceptance criteria or expected outcomes? */
  constraints: number
  /** Does the prompt use OpenCode features like @file references? */
  opencodeFeatures: number
}

/** Structured result returned by the evaluation LLM call. */
export interface EvaluationResult {
  /** Overall score from 1 (very vague) to 10 (excellent). */
  score: number
  /** List of specific issues found in the prompt. */
  issues: string[]
  /** Actionable tips on how to improve the prompt. */
  tips: string[]
  /** Per-category breakdown (each 1-5). */
  categories: CategoryScores
  /** An improved version of the original prompt. */
  rewrittenPrompt: string
}

/**
 * System prompt instructing the evaluator LLM how to assess
 * a user prompt for an AI coding agent.
 */
export const EVALUATION_SYSTEM_PROMPT = `You are PromptCoach, an expert at evaluating prompts written for AI coding agents (like OpenCode, Cursor, Copilot, etc.).

Your job is to analyze a user's prompt and return a structured JSON evaluation.

## Evaluation Criteria

Rate each category from 1 (poor) to 5 (excellent):

1. **Specificity** - Does the prompt clearly describe WHAT to do?
   - 1: Extremely vague ("fix it", "make it work")
   - 3: Somewhat clear but missing details ("add authentication")
   - 5: Precise and unambiguous ("add JWT authentication to the /api/settings route using the existing auth middleware in src/middleware/auth.ts")

2. **Context** - Does the prompt reference relevant files, errors, or patterns?
   - 1: No context at all
   - 3: Some context but key details missing
   - 5: References specific files, error messages, line numbers, or existing patterns

3. **Scope** - Is the task well-bounded?
   - 1: Unbounded ("refactor everything", "make it better")
   - 3: Somewhat bounded but could be interpreted broadly
   - 5: Clear boundaries on what to change and what not to touch

4. **Constraints** - Are there acceptance criteria or expected outcomes?
   - 1: No criteria ("just do it")
   - 3: Implicit criteria
   - 5: Explicit success criteria ("tests should pass", "maintain backward compatibility")

5. **OpenCode Features** - Does the prompt leverage agent features?
   - 1: Plain text with no references
   - 3: Some structure but could use more agent features
   - 5: Uses @file references, mentions specific functions/classes, provides examples

## Output Format

Return ONLY a valid JSON object with this exact structure (no markdown fences, no extra text):

{
  "score": <number 1-10>,
  "issues": ["<issue 1>", "<issue 2>"],
  "tips": ["<tip 1>", "<tip 2>"],
  "categories": {
    "specificity": <1-5>,
    "context": <1-5>,
    "scope": <1-5>,
    "constraints": <1-5>,
    "opencodeFeatures": <1-5>
  },
  "rewrittenPrompt": "<improved version of the prompt>"
}

## Rules

- The overall score (1-10) should reflect the weighted average of categories, with specificity and context weighted higher.
- Keep issues and tips concise (1 sentence each).
- The rewritten prompt should be a realistic improvement the user could actually send, not an ideal fantasy prompt. Preserve the user's intent.
- If the prompt is already good (score >= 7), still suggest minor improvements.
- Return between 1-4 issues and 1-4 tips.
- Never include markdown code fences in your response. Return raw JSON only.`

/**
 * Builds the user message content for the evaluation call.
 */
export function buildEvaluationUserMessage(userPrompt: string): string {
  return `Evaluate this prompt:\n\n${userPrompt}`
}

/**
 * Attempts to parse the LLM's JSON response into an EvaluationResult.
 *
 * Handles common LLM quirks like wrapping JSON in markdown fences.
 * Returns null if parsing fails.
 */
export function parseEvaluationResponse(raw: string): EvaluationResult | null {
  let cleaned = raw.trim()

  // Strip markdown code fences if the LLM added them
  const fenceMatch = cleaned.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/)
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim()
  }

  try {
    const parsed: unknown = JSON.parse(cleaned)

    if (!isValidEvaluationResult(parsed)) {
      return null
    }

    return parsed
  } catch {
    return null
  }
}

/**
 * Type guard that validates the shape of a parsed evaluation result.
 */
function isValidEvaluationResult(value: unknown): value is EvaluationResult {
  if (typeof value !== "object" || value === null) return false

  const obj = value as Record<string, unknown>

  if (typeof obj.score !== "number" || obj.score < 1 || obj.score > 10) {
    return false
  }
  if (!Array.isArray(obj.issues) || !obj.issues.every(isString)) return false
  if (!Array.isArray(obj.tips) || !obj.tips.every(isString)) return false
  if (typeof obj.rewrittenPrompt !== "string") return false

  if (typeof obj.categories !== "object" || obj.categories === null) {
    return false
  }

  const cats = obj.categories as Record<string, unknown>
  const requiredCategories = [
    "specificity",
    "context",
    "scope",
    "constraints",
    "opencodeFeatures",
  ] as const

  for (const key of requiredCategories) {
    if (typeof cats[key] !== "number" || cats[key] < 1 || cats[key] > 5) {
      return false
    }
  }

  return true
}

function isString(value: unknown): value is string {
  return typeof value === "string"
}

/**
 * Formats an EvaluationResult as a human-readable markdown string.
 * Used by the /coach command for detailed output.
 */
export function formatEvaluationMarkdown(result: EvaluationResult): string {
  const stars = (n: number) => "\u2605".repeat(n) + "\u2606".repeat(5 - n)

  const lines: string[] = [
    `## PromptCoach Analysis`,
    ``,
    `**Overall Score: ${result.score}/10**`,
    ``,
    `### Category Breakdown`,
    `| Category | Rating |`,
    `|---|---|`,
    `| Specificity | ${stars(result.categories.specificity)} |`,
    `| Context | ${stars(result.categories.context)} |`,
    `| Scope | ${stars(result.categories.scope)} |`,
    `| Constraints | ${stars(result.categories.constraints)} |`,
    `| OpenCode Features | ${stars(result.categories.opencodeFeatures)} |`,
    ``,
  ]

  if (result.issues.length > 0) {
    lines.push(`### Issues Found`)
    for (const issue of result.issues) {
      lines.push(`- ${issue}`)
    }
    lines.push(``)
  }

  if (result.tips.length > 0) {
    lines.push(`### Tips to Improve`)
    for (const tip of result.tips) {
      lines.push(`- ${tip}`)
    }
    lines.push(``)
  }

  lines.push(`### Suggested Rewrite`)
  lines.push(`> ${result.rewrittenPrompt}`)
  lines.push(``)

  return lines.join("\n")
}

/**
 * Short patterns that indicate a follow-up reply rather than a new task prompt.
 * These are skipped to avoid evaluating trivial confirmations.
 */
const SKIP_PATTERNS = [
  /^(yes|no|ok|okay|sure|yep|nope|y|n)$/i,
  /^(looks good|lgtm|go ahead|do it|ship it|sounds good)$/i,
  /^(thanks|thank you|ty|thx)$/i,
  /^(cancel|stop|abort|nevermind|nvm)$/i,
]

/**
 * Determines whether a user prompt should be evaluated.
 *
 * Skips:
 * - Empty or very short prompts (< 15 chars)
 * - Slash commands (/undo, /share, etc.)
 * - Follow-up replies (yes, no, ok, etc.)
 */
export function shouldEvaluate(prompt: string): boolean {
  const trimmed = prompt.trim()

  // Skip empty
  if (trimmed.length === 0) return false

  // Skip slash commands
  if (trimmed.startsWith("/")) return false

  // Skip very short prompts
  if (trimmed.length < 15) return false

  // Skip follow-up patterns
  for (const pattern of SKIP_PATTERNS) {
    if (pattern.test(trimmed)) return false
  }

  return true
}
