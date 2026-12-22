# Git Atomic Commits: Best Practices for Clean Version History

## Overview

Atomic commits are small, focused changes that each address a single issue or feature. They make code reviews faster, revert safer, and history more useful. This skill outlines the conventions to achieve atomicity in Git workflows.

---

## 1. Core Principles of Atomic Commits

### Single Responsibility per Commit

- Each commit must implement one logical change (fix a bug, add a feature, refactor one module)
- Avoid mixing unrelated changes (e.g., styling + new component in one commit)
- Treat commits as immutable units; use separate commits or revert to keep them focused

### Why Atomicity Matters

| Benefit                 | Description                                                             |
| ----------------------- | ----------------------------------------------------------------------- |
| **Easier Reviews**      | Reviewers understand context quickly without mental overhead            |
| **Safer Reverts**       | Reverting one commit doesn't break unrelated functionality              |
| **Better History**      | `git log` shows clear, searchable evolution rather than tangled changes |
| **Roll-forward Safety** | Cherry-pick or squashing can preserve intended behavior                 |

### Real-World Example

```bash
# ❌ Non-atomic (mixes three unrelated changes)
git commit -m "Add feature and fix"

# ✅ Atomic approach
git commit -m "feat: add user profile editing form"
git commit -m "fix: resolve validation error in profile modal"
git commit -m "docs: update CONTRIBUTING guide for profile section"
```

---

## 2. Identifying Non-Atomic Commits

### Common Signs of Non-Atomic Commit History

- Multiple distinct features introduced in one commit message
- Files belonging to separate concerns modified together (e.g., `App.jsx` + `utils.js` unrelated)
- Mixed refactorings and feature additions without clear boundaries
- "WIP" commits that accumulate over time without squashing

### Detection Strategies

- **Git blame inspection**: Look for unrelated changes in the same commit affecting disparate areas
- **File overlap analysis**: Use tools like `git diff --name-only` to see if too many unrelated files changed
- **Review patterns**: If reviewers request splitting, the commit was likely non-atomic

---

## 3. Strategies for Achieving Atomicity

### During Development

- **Frequent intermediate commits**: Commit each meaningful change as you make them
- **Feature branches per concern**: Use separate branches if unsure whether to group changes
- **Staging areas**: Keep working-in-progress in your editor's buffer or a "wip" directory until ready

### Refactoring Existing History

Use interactive rebase to split large commits:

```bash
# Find the large commit
git log --oneline -20

# Interactive rebase to edit previous 5 commits
git rebase -i HEAD~5

# In editor, mark commits you want to split with 'fixup' or manual edits
```

### Git Commands for Splitting Commits

```bash
# Extract specific changes from a commit and create new ones
git reset --soft <commit-hash>^1  # Move HEAD back without losing staged changes
git commit -m "New focused commit message"

# Use 'squash' in interactive rebase to combine or split logically
git rebase -i HEAD~3
# In editor, order commits as: pick, squash (combine), or split manually
```

---

## 4. Commit Message Best Practices for Atomicity

### Clear Subject Lines

Use conventional commit format for each atomic unit:

```bash
git commit -m "feat: add dark mode toggle to settings panel"
# ✅ Single feature clearly stated
```

### Avoid Ambiguity

- ❌ `fix: update code` (unclear what changed)
- ✅ `fix: resolve race condition in data fetch` (specific and actionable)

---

## 5. Tools Supporting Atomic Workflows

### Diff Tools with Stage Support

- **VS Code Source Control**: Use "staged changes" to selectively commit portions of a file
- **Fork, DogBox, or Meld**: Visualize changes per file and pick which to include

### Interactive Rebase Workflow Example

```bash
# Start an interactive rebase for the last 3 commits
git rebase -i HEAD~3

# In the editor:
# Pick commit 1 (keep)
# Pick -> squash commit 2 (combine related changes)
# Split by editing commit 3's diff manually
```

---

## 6. Atomic Commits in Team Environments

### Review-Time Enforcement

- **Code review**: If a PR includes >5 changed files with mixed purposes, request splitting
- **CI checks**: Add linting that flags commits affecting unrelated modules (advanced setups)

### Repository Policies

Some teams enforce strict atomicity:

- Require commit messages following conventional commits (`feat:`, `fix:`, etc.)
- Use pre-commit hooks to warn on large diffs or file counts

---

## 7. Example Workflow: Splitting a Commit

### Scenario

You've just made multiple changes but forgot to stage intermediate steps:

```bash
# Current state: messy commit exists
git log -1 --stat <commit-hash>

# Reset and prepare clean commits
git reset --soft HEAD~1  # Unstage all changes, keep them staged for re-commit
git add path/to/new-feature.js    # Stage only the new feature
git commit -m "feat: implement new search autocomplete"
git add path/to/bug-fix.js        # Stage only the bug fix
git commit -m "fix: correct off-by-one error in pagination logic"
```

---

## Quick Reference: Atomic Commit Checklist

- [ ] Does this commit address only one feature or bug?
- [ ] Is there no unrelated file changes included?
- [ ] Can I understand the purpose by reading only the commit message?
- [ ] Would reverting this change not break other features?
- [ ] Did I split large commits using `git rebase -i` if needed?

---

**Summary**: Atomic commits make Git history readable and reversible. By committing small, focused changes with clear messages, you create a version history that is valuable for both developers and reviewers.
