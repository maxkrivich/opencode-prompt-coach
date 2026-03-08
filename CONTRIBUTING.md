# Contributing to This Project

We welcome contributions from everyone! Follow the guidelines below to ensure a smooth contribution process.

## How to Contribute

1. **Fork the Repository**
   - Click on "Fork" to create a personal copy of the repository.
   - Clone your forked repository:
     ```bash
     git clone https://github.com/your-username/ocpc.git
     cd ocpc
     ```

2. **Set Up Your Environment**
   - Install pre-commit hooks:
     ```bash
     pre-commit install
     ```
   - Test your setup by running:
     ```bash
     pre-commit run --all-files
     ```

3. **Make Your Changes**
   - Create a new branch for your work:
     ```bash
     git checkout -b feature/new-feature
     ```
   - Work on your changes, ensuring to follow Markdown and code style guidelines.

4. **Commit Your Changes**
   - Stage your changes:
     ```bash
     git add .
     ```
   - Run pre-commit checks:
     ```bash
     pre-commit run
     ```
   - Commit:
     ```bash
     git commit -m "Add new feature"
     ```

5. **Submit a Pull Request**
   - Push your branch to your fork:
     ```bash
     git push origin feature/new-feature
     ```
   - Go to the original repository and create a Pull Request.
   - Describe your changes thoroughly and link to any related issues.

---

## Code of Conduct

- Be respectful and inclusive to everyone.
- Provide constructive feedback and reviews.
- Honor existing contributions with care.
