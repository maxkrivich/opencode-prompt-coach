# Prompt Evaluation Frameworks

description: Evaluate and improve AI prompts

Evaluate the following AI prompt using the most suitable framework from 8 prompt engineering frameworks. Provide a breakdown, strengths, weaknesses, and a rewritten improved version.

## Frameworks

### **RTF — Role · Task · Format**

**Best for:** Code writing, debugging, and clean documentation.

- **Role:** What expert persona should the AI adopt?
- **Task:** What specific action must be performed?
- **Format:** How should the output be structured?
- **Example:**

  ```text
  Role: Senior Java developer.
  Task: Write a unit test for the `EmailService`.
  Format: JUnit 5. Provide only the test class inside a code block.
  ```

### **CODE — Context · Objective · Details · Expectations**

**Best for:** Context-aware code tailored to existing codebases.

- **Context:** What is the broader system/situation?
- **Objective:** What specific goal should be achieved?
- **Details:** Technical details like constraints, libraries.
- **Expectations:** Format/requirements for output.
- **Example:**

  ```text
  Context: REST API for a task manager built with Spring Boot.
  Objective: Add a `POST /tasks` endpoint.
  Details: Task has fields `title`, `description`, `dueDate`.
  Expectations: Provide the controller method with annotations. No explanation.
  ```

### **CO-STAR — Context · Objective · Style · Tone · Audience · Response**

**Best for:** Documentation, READMEs, and tailored explanations.

- **Context:** What system or situation are you describing?
- **Objective:** What should the reader achieve?
- **Style:** Formal, conversational, or tutorial?
- **Tone:** Encouraging, neutral, direct?
- **Audience:** Who is this for?
- **Response format:** Numbered steps? Table?
- **Example:**

  ```text
  Context: A message queue using RabbitMQ.
  Objective: Help new hires understand message flow in our service.
  Style: Conversational. Tone: Welcoming.
  Audience: Junior backend developers.
  Response: Numbered steps for happy-path flow.
  ```

### **RISEN — Role · Instructions · Steps · End goal · Narrowing**

**Best for:** Multi-step workflows like CI/CD or migrations.

- **Role:** Persona AI adopts — e.g., "DevOps engineer."
- **Instructions:** High-level goal.
- **Steps:** Sequential? Numbered?
- **End Goal:** What does "done" look like?
- **Narrowing:** Constraints like runtime, libraries.
- **Example:**

  ```text
  Role: DevOps engineer.
  Instructions: Set up GitHub Actions for Kotlin project.
  Steps: Checkout, set JDK, cache Gradle, run tests.
  End Goal: Failures block PR merges. Workflow < 80 lines.
  Narrowing: Gradle 8, JUnit 5, JDK 21.
  ```

### **RACE — Role · Action · Context · Expectation**

**Best for:** Code reviews or targeted issue fixes.

- **Role:** What reviewer/fixer persona should AI take?
- **Action:** What should it do — review, fix, explain?
- **Context:** Where does the code run?
- **Expectation:** Fix format? Propose minimal or detailed solutions?
- **Example:**

  ```text
  Role: Code reviewer.
  Action: Spot null pointer risks in the function below.
  Context: Spring Boot service. DB fields nullable at runtime.
  Expectation: List risky lines with minimal fixes. No prose.
  ```

### **CoT — Chain of Thought**

**Best for:** Debugging logic and algorithm design.

- **Think step-by-step:** Prepend "Walk through reasoning."
- **Bound Steps:** "No more than 5 steps."
- **Example:**

  ```text
  Why does my DFS fail with cycles?
  Walk through step-by-step:
    1. Where infinite recursion happens.
    2. Code fix.
    3. Trade-offs introducing new edge cases.
  ```

### **ToT — Tree of Thoughts**

**Best for:** Exploring trade-offs, architecture, and APIs.

- **Explore N approaches:** "3 alternatives."
- **Evaluate:** List pros/cons.
- **Recommend:** Suggest the best with rationale.
- **Example:**

  ```text
  Explore 3 booking system APIs.
  List key endpoints, 2 pro/con each, and scale suitability.
  Recommend one.
  ```

### **CARE — Context · Action · Result · Example**

**Best for:** Teaching concepts or transforming code for clarity.

- **Context:** What’s the current code?
- **Action:** Refactor? Idiomatic improvements?
- **Result:** Outcome explained step-by-step.
- **Example:**

  ```text
  Context: Migrate from Java anonymous classes.
  Action: Replace with Kotlin lambdas.
  Result: Cleaner idiomatic code.
  ```

    // Before
    executor.execute(new Runnable() {
      @Override public void run() {
        handle();
      }
    });
    // After
    executor.execute(() -> handle());

  ```

---

## Output format

The evaluation will follow this template:

```plaintext
---
### 📊 Prompt Coaching Report

**Original Prompt:** "<input prompt>"

---
**📌 Framework Used:** <framework>
- **Reason for selection:** <1-line reason>

---
**⚠️ Issues:**
- Issue 1...
- Issue 2...

---
**💪 Strengths:**
- Strength 1...
- Strength 2...

---
**✨ Improved Prompt:**
<paste rewritten prompt>

---
**💡 Summary:**
1-line description of overall changes and improvements.
```

Use this to critically evaluate, refine, and enhance your AI prompts dynamically!
