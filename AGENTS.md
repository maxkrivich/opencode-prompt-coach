# Agents Directory

This file is a placeholder for detailed documentation regarding agents used in this project.

### Purpose

- Each agent serves a specific role related to the functionality of the repository.
- Add information about newly developed or integrated agents here.

### Example Agent

- **Name**: Evaluation Agent
- **Role**: Assists in evaluating prompts for clarity and precision.
- **Implementation Details**:
  - Configuration files
  - Supporting scripts

### Markdown Linting

- **Purpose**: Enforces consistent formatting standards for Markdown files throughout the repository.
- **Setup**:
  1. Install `markdownlint` and `markdownlint-cli`:
     ```sh
     npm install --save-dev markdownlint markdownlint-cli
     ```
  2. Add a `.markdownlint.json` file to configure linting rules (already provided in the repo).

- **Usage**:
  - Run the linter manually using:
    ```sh
    npx markdownlint '**/*.md'
    ```
  - The GitHub Action ensures linting on every `push` or `pull_request` for Markdown files.

- **GitHub Action**:
  - Located at `.github/workflows/lint-markdown.yml`.
  - Automatically runs the linter to validate Markdown files.

Keep this section updated with additional tooling or configurations added to enhance the linting setup!