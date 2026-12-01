# Notes for Claude

## Pull requests and commits

- Always use a semantic (Conventional Commits) PR title, e.g. `feat(web): ...`, `fix: ...`,
  `docs: ...`, `chore(deps): ...`. PRs are squash-merged and release-please builds the changelog
  and version bump from these titles, so a non-semantic title breaks releases.
- Use the same format for commit messages.
