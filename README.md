# opencode-prompt-coach
> An [opencode](https://opencode.ai) plugin that evaluates your AI prompts and rewrites them using established prompt engineering frameworks — helping beginners get better results while spending fewer tokens.

## How to Use

### Prerequisites

Ensure you have the following tools installed:

- **Make**: To execute the installation and removal targets.
- **OpenCode**: For testing the global command integration.

### Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/your-username/ocpc.git
    cd ocpc
    ```
2. Use `make install` to link the `coach.md` command globally:
    ```bash
    make install
    ```
3. Verify the installation by checking the command directory:
    ```bash
    ls ~/.config/opencode/commands/
    # coach.md should appear
    ```

### Uninstallation

To remove the command from the global scope:

```bash
make uninstall
```

### Editor Configuration

This project includes an `.editorconfig` file to enforce consistent conventions. Ensure your text editor or IDE supports EditorConfig.

### Linting

Markdown linting is enforced via the following steps:

1. **Install Markdown Linting Tools**: Install the required packages locally:
   ```sh
   npm install --save-dev markdownlint markdownlint-cli
   ```

2. **Run Linter Locally**: To manually run the linter and ensure all Markdown files adhere to standards:
   ```sh
   npx markdownlint '**/*.md'
   ```

3. **GitHub Actions Integration**: Linting is automated in CI/CD to validate Markdown files in the pipeline before they are merged. See `.github/workflows/lint-markdown.yml` for details.

4. **Configuration File**: The `.markdownlint.json` file defines rules for linting, including exceptions and must-adhered conventions.

## Project Structure

```
.
├── .editorconfig                # Enforces coding standards
├── .github                      # GitHub workflows and templates
│   ├── ISSUE_TEMPLATE           # Issue and feature request templates
│   ├── workflows
│       ├── pre-commit.yml       # Runs lint checks
├── commands
│   └── coach.md                 # Sample command linked globally
├── Makefile                     # Used for installation and uninstallation
└── README.md                    # Project documentation
```

## Contribution

If you'd like to contribute:

1. Follow the [CONTRIBUTING.md](CONTRIBUTING.md) guide.
2. Submit a pull request with your enhancements.

## License

This project is licensed under the [MIT License](LICENSE).
