# Framework reference

This document describes each of the eight prompt engineering frameworks supported by the coach, with components, use cases, and before/after developer examples.

Source: [Writing Effective AI Prompts](https://nvoulgaris.com/writing-effective-ai-prompts)

---

## Quick selection guide

| If your prompt is about… | Use |
| ------------------------------- | ------ |
| Writing code, a function, or a test | RTF |
| Code that must fit your existing codebase | CODE |
| Documentation, a README, or an explanation for an audience | CO-STAR |
| A multi-step workflow (CI, migration, refactor plan) | RISEN |
| Reviewing code or making a targeted fix | RACE |
| Debugging or stepping through logic | CoT |
| Comparing design options before committing | ToT |
| Showing a pattern with a before/after example | CARE |

---

## RTF — Role · Task · Format

**Best for:** Code writing, debugging, and documentation where you want a clean, predictable output.

| Component | Question it answers |
|-----------|-------------------|
| **Role** | What expert persona should the AI adopt? |
| **Task** | What specific action must be performed? |
| **Format** | How should the output be structured? |

### Before (no framework)

```text
write a unit test for the email service
```

### After (RTF)

```text
Role: Senior Java developer.
Task: Write a unit test for EmailNotificationService.send() that covers the happy path and a failed SMTP connection.
Format: JUnit 5. Provide only the test class inside a code block, no explanation.
```

---

## CODE — Context · Objective · Details · Expectations

**Best for:** Context-aware code generation that must align tightly with an existing codebase.

| Component | Question it answers |
|-----------|-------------------|
| **Context** | What is the broader system or situation? |
| **Objective** | What specific goal should be achieved? |
| **Details** | What are the technical specifics (entity fields, libraries, constraints)? |
| **Expectations** | What does a good output look like? |

### Before

```text
add an endpoint for creating tasks
```

### After (CODE)

```text
Context: REST API for a task management app built with Spring Boot and Kotlin.
Objective: Add a controller method to create a new Task.
Details: Task has fields: title (String, required), description (String, optional), dueDate (LocalDate). Use the existing TaskService.create(TaskRequest) method. The app uses Spring Security — the endpoint must require authentication.
Expectations: Provide only the controller method with correct annotations for a POST to /api/tasks. No explanation.
```

---

## CO-STAR — Context · Objective · Style · Tone · Audience · Response format

**Best for:** Technical documentation, API specs, READMEs, commit messages, and any prose output tailored to a specific reader.

| Component | Question it answers |
|-----------|-------------------|
| **Context** | What is the situation or system being described? |
| **Objective** | What should the reader understand or be able to do after reading? |
| **Style** | Formal, conversational, tutorial-like? |
| **Tone** | Encouraging, neutral, direct? |
| **Audience** | Who is reading this? What is their level? |
| **Response format** | Numbered list, prose paragraphs, table? |

### Before

```text
explain our message queue to the new hire
```

### After (CO-STAR)

```text
Context: We recently added a RabbitMQ-backed message queue to handle background job processing in our Spring Boot app.
Objective: Help a new backend hire understand why it exists and how messages flow through the system.
Style: Conversational but technically accurate.
Tone: Welcoming and encouraging — assume they are smart but unfamiliar with our stack.
Audience: Junior backend developer, comfortable with REST APIs, new to message queues.
Response format: Numbered steps for the happy-path flow, then a short paragraph on failure handling.
```

---

## RISEN — Role · Instructions · Steps · End goal · Narrowing

**Best for:** Multi-step engineering tasks — CI/CD setup, database migrations, large refactors — where you need the AI to work methodically.

| Component | Question it answers |
|-----------|-------------------|
| **Role** | What expert persona should the AI adopt? |
| **Instructions** | What is the overall task? |
| **Steps** | Should steps be sequential? Numbered? |
| **End goal** | What does "done" look like? |
| **Narrowing** | What constraints or assumptions apply? |

### Before

```text
help me set up GitHub Actions for my Kotlin project
```

### After (RISEN)

```text
Role: DevOps engineer experienced with Kotlin and GitHub Actions.
Instructions: Create a GitHub Actions CI pipeline for a Kotlin multi-module project.
Steps: Provide them in order — checkout, set up JDK, cache Gradle dependencies, run tests, report results.
End goal: Every push to main and every pull request triggers a full build and test run. Failures block the PR merge.
Narrowing: Uses Gradle 8, JUnit 5, JDK 21. Assume no self-hosted runners. Keep the workflow file under 80 lines.
```

---

## RACE — Role · Action · Context · Expectation

**Best for:** Code reviews and targeted fixes where you want direct, actionable feedback without lengthy background.

| Component | Question it answers |
|-----------|-------------------|
| **Role** | What reviewer/fixer persona should the AI take? |
| **Action** | What should it do — review, fix, identify, explain? |
| **Context** | What is the code doing and where does it run? |
| **Expectation** | What format should the output take? |

### Before

```text
review my function
```

### After (RACE)

```text
Role: Kotlin code reviewer focused on correctness and safety.
Action: Identify potential NullPointerException risks in the function below.
Context: This runs in a Spring Boot service. Some fields come from the database and may be null at runtime even if not marked nullable in the Kotlin type.
Expectation: List only the risky lines with a one-line explanation and the minimal fix for each. No prose summary.

[paste function here]
```

---

## CoT — Chain of Thought

**Best for:** Debugging, algorithm design, and any task that requires visible reasoning before the answer.

| Structure | How to use it |
|-----------|--------------|
| **Think step-by-step** | Prepend "Think step-by-step:" or "Walk me through your reasoning:" to the prompt |
| **Bound the steps** | Optionally add "in no more than 5 steps" to control output length |

### Before

```text
why does my DFS fail on cyclic graphs
```

### After (CoT)

```text
Think step-by-step.

Given this recursive Kotlin DFS traversal function [paste code], explain:
1. Why it enters an infinite loop on cyclic graphs.
2. The minimal change to fix it.
3. Any edge cases the fix introduces.

Keep each step to 2–3 sentences.
```

---

## ToT — Tree of Thoughts

**Best for:** Architecture decisions, API design trade-offs, and schema planning — anywhere you want options explored before committing to one.

| Structure | How to use it |
|-----------|--------------|
| **Explore N approaches** | Ask for a fixed number of alternatives (2–3 is usually enough) |
| **Evaluate** | Ask for pros/cons per option |
| **Recommend** | Ask for a final recommendation with rationale |

how should I design the API for a booking system

### Before

```text
how should I design the API for a booking system
```

### After (ToT)

```text
Explore three different REST resource structures for a booking system API (resources: users, venues, bookings, time slots).

For each approach:
- Show the key endpoints
- List two pros and two cons
- Note which team size or scale it suits best

Then recommend one and explain why in 2 sentences. Keep the total response under 400 words.
```

---

## CARE — Context · Action · Result · Example

**Best for:** Teaching idiomatic patterns, demonstrating refactors, and explaining best practices with concrete before/after code.

| Component | Question it answers |
|-----------|-------------------|
| **Context** | What is the current situation or codebase? |
| **Action** | What transformation or pattern should be demonstrated? |
| **Result** | What outcome or improvement should the reader walk away with? |
| **Example** | Provide a before snippet for the AI to work from |

### Before

```text
show me how to use lambdas in Kotlin
```

### After (CARE)

```text
Context: We are migrating a Spring Boot service from Java to Kotlin. Some code still uses anonymous inner classes.
Action: Show how to replace anonymous Runnable and Comparator implementations with Kotlin lambdas.
Result: Idiomatic, concise Kotlin that a Java developer can understand.
Example:
  // Java-style anonymous class (before)
  executor.execute(new Runnable() {
      @Override public void run() { processQueue(); }
  });

Provide the Kotlin equivalent (after) and a one-line note on why this is preferred.
```

---

## Comparison table

| Framework | Code Generation | Debugging | Architecture | Documentation |
| --------- | :------------: | :-------: | :----------: | :-----------: |
| **RTF** | ✅✅✅ | ✅✅ | ✅ | ✅✅ |
| **CODE** | ✅✅✅ | ✅✅ | ✅✅ | ✅✅ |
| **CO-STAR** | ✅✅ | ✅ | ✅✅ | ✅✅✅ |
| **RISEN** | ✅✅ | ✅✅ | ✅✅✅ | ✅ |
| **RACE** | ✅✅ | ✅✅✅ | ✅ | ✅ |
| **CoT** | ✅ | ✅✅✅ | ✅✅ | ✅ |
| **ToT** | ✅ | ✅✅ | ✅✅✅ | ✅ |
| **CARE** | ✅✅ | ✅ | ✅ | ✅✅✅ |

✅✅✅ Excellent fit · ✅✅ Good fit · ✅ Somewhat suitable
