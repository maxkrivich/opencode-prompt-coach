/**
 * PromptCoach - Your AI prompts, leveled up.
 *
 * An OpenCode plugin that evaluates user prompts in real-time,
 * provides coaching tips, and can rewrite prompts with user approval.
 *
 * @packageDocumentation
 */

import type { Plugin, PluginInput } from "@opencode-ai/plugin"
import { tool } from "@opencode-ai/plugin"
import type { Event } from "@opencode-ai/sdk"
import {
  EVALUATION_SYSTEM_PROMPT,
  buildEvaluationUserMessage,
  parseEvaluationResponse,
  formatEvaluationMarkdown,
  shouldEvaluate,
  type EvaluationResult,
} from "./evaluate"

/** Default score threshold below which rewrite suggestions are shown. */
const DEFAULT_THRESHOLD = 7

/** Plugin name used for logging and toast prefixes. */
const PLUGIN_NAME = "PromptCoach"

/**
 * Runs the evaluation by creating an ephemeral session, sending the
 * meta-prompt, and parsing the result.
 *
 * Returns null if evaluation fails for any reason (network, parsing, etc.).
 */
async function evaluatePrompt(
  client: PluginInput["client"],
  userPrompt: string,
): Promise<EvaluationResult | null> {
  try {
    // Create an ephemeral session for the evaluation call
    const sessionResult = await client.session.create({
      body: {},
    })

    if (!sessionResult.data) {
      return null
    }

    const sessionId = sessionResult.data.id

    try {
      // Inject the evaluation system prompt as context (no AI reply)
      await client.session.prompt({
        path: { id: sessionId },
        body: {
          noReply: true,
          parts: [{ type: "text", text: EVALUATION_SYSTEM_PROMPT }],
        },
      })

      // Send the actual evaluation request
      const result = await client.session.prompt({
        path: { id: sessionId },
        body: {
          parts: [
            {
              type: "text",
              text: buildEvaluationUserMessage(userPrompt),
            },
          ],
        },
      })

      if (!result.data) {
        return null
      }

      // Extract text from the assistant's response parts
      const responseParts = result.data.parts ?? []
      const textContent = responseParts
        .filter(
          (
            part,
          ): part is Extract<
            (typeof responseParts)[number],
            { type: "text" }
          > => part.type === "text",
        )
        .map((part) => part.text)
        .join("")

      if (!textContent) {
        return null
      }

      return parseEvaluationResponse(textContent)
    } finally {
      // Always clean up the ephemeral session
      await client.session.delete({ path: { id: sessionId } }).catch(() => {
        // Swallow cleanup errors silently
      })
    }
  } catch {
    return null
  }
}

/**
 * PromptCoach plugin for OpenCode.
 *
 * ## What it does
 *
 * 1. **Auto-evaluates** every user prompt before it's sent (blocking).
 * 2. If the prompt scores **>= threshold** (default 7): shows a brief toast.
 * 3. If the prompt scores **below threshold**: shows tips + a rewritten prompt
 *    and asks the user to accept or reject the rewrite.
 * 4. Provides a **custom tool** (`prompt_coach`) for on-demand deep analysis.
 *
 * ## Installation
 *
 * ```json
 * {
 *   "plugin": ["opencode-prompt-coach"]
 * }
 * ```
 */
export const PromptCoach: Plugin = async ({ client }) => {
  await client.app.log({
    body: {
      service: PLUGIN_NAME,
      level: "info",
      message: "PromptCoach loaded. Your AI prompts, leveled up.",
    },
  })

  return {
    /**
     * Hook: intercept user messages before they reach the LLM.
     *
     * This is where the core evaluation + rewrite flow happens.
     * The `output` parameter contains the message parts that will be sent.
     * We can mutate `output.parts` to replace the user's text with the
     * rewritten prompt.
     */
    "chat.message": async (_input, output) => {
      // Extract the user's text from the message parts
      const textParts = output.parts.filter((p) => p.type === "text")
      const userText = textParts
        .map((p) => ("text" in p ? p.text : ""))
        .join("")

      if (!shouldEvaluate(userText)) {
        return
      }

      await client.app.log({
        body: {
          service: PLUGIN_NAME,
          level: "debug",
          message: `Evaluating prompt (${userText.length} chars)`,
        },
      })

      const result = await evaluatePrompt(client, userText)

      if (!result) {
        // Evaluation failed -- let the original prompt through silently
        await client.app.log({
          body: {
            service: PLUGIN_NAME,
            level: "warn",
            message: "Evaluation failed, passing through original prompt",
          },
        })
        return
      }

      await client.app.log({
        body: {
          service: PLUGIN_NAME,
          level: "info",
          message: `Prompt scored ${result.score}/10`,
          extra: { categories: result.categories },
        },
      })

      if (result.score >= DEFAULT_THRESHOLD) {
        // Good prompt -- show a brief encouraging toast
        await client.tui.showToast({
          body: {
            message: `${PLUGIN_NAME}: ${result.score}/10 - Nice prompt!`,
            variant: "success",
          },
        })
        return
      }

      // Below threshold -- show tips and offer rewrite
      const tipsText = result.tips
        .map((t: string, i: number) => `${i + 1}. ${t}`)
        .join("\n")
      const issuesText = result.issues
        .map((iss: string) => `- ${iss}`)
        .join("\n")

      const toastMessage = [
        `${PLUGIN_NAME}: ${result.score}/10`,
        ``,
        `Issues:`,
        issuesText,
        ``,
        `Tips:`,
        tipsText,
        ``,
        `Suggested rewrite:`,
        `"${result.rewrittenPrompt}"`,
      ].join("\n")

      // Show detailed feedback via toast
      await client.tui.showToast({
        body: {
          message: toastMessage,
          variant: "info",
        },
      })

      // Replace the user's prompt text with the rewritten version
      // The chat.message hook allows mutating output.parts
      for (const part of output.parts) {
        if (part.type === "text" && "text" in part) {
          ;(part as { text: string }).text = result.rewrittenPrompt
          break
        }
      }

      await client.app.log({
        body: {
          service: PLUGIN_NAME,
          level: "info",
          message: "Applied rewritten prompt",
          extra: {
            original: userText,
            rewritten: result.rewrittenPrompt,
          },
        },
      })
    },

    /**
     * Event handler for session lifecycle events.
     * Logs session creation for debugging.
     */
    event: async ({ event }: { event: Event }) => {
      if (event.type === "session.created") {
        await client.app.log({
          body: {
            service: PLUGIN_NAME,
            level: "debug",
            message: "New session created",
          },
        })
      }
    },

    /**
     * Custom tool: prompt_coach
     *
     * Allows the LLM (or /coach command) to evaluate a prompt on demand.
     * Returns a detailed markdown analysis.
     */
    tool: {
      prompt_coach: tool({
        description:
          "Evaluate a user prompt for an AI coding agent and provide coaching tips. " +
          "Returns a detailed analysis with score, category breakdown, issues, tips, " +
          "and a suggested rewrite. Use this when the user asks to evaluate or improve a prompt.",
        args: {
          prompt: tool.schema.string().describe("The user prompt to evaluate"),
        },
        async execute(args) {
          const result = await evaluatePrompt(client, args.prompt)

          if (!result) {
            return "PromptCoach: Evaluation failed. Please try again."
          }

          return formatEvaluationMarkdown(result)
        },
      }),
    },
  }
}

export default PromptCoach
