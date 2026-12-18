#!/usr/bin/env bash
# Commits the already built dist/ to the gh-pages branch (run `task deploy`).
# Does not push — run `git push origin gh-pages` afterwards.
set -euo pipefail
cd "$(dirname "$0")"

BRANCH=gh-pages

if [ ! -f dist/index.html ]; then echo "dist/ is missing — run task build first" >&2; exit 1; fi

SOURCE_REV=$(git rev-parse --short HEAD 2>/dev/null || echo "uncommitted")
if [ -n "$(git status --porcelain -- src content build.mjs)" ]; then
  SOURCE_REV="$SOURCE_REV-dirty"
fi

WORKTREE=$(mktemp -d)
cleanup() { git worktree remove --force "$WORKTREE" >/dev/null 2>&1 || true; rm -rf "$WORKTREE"; }
trap cleanup EXIT

if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  git worktree add --quiet "$WORKTREE" "$BRANCH"
else
  git worktree add --quiet --orphan -b "$BRANCH" "$WORKTREE"
fi

# Replace the branch contents with the fresh build.
find "$WORKTREE" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r dist/. "$WORKTREE"/
touch "$WORKTREE/.nojekyll"

git -C "$WORKTREE" add -A
if git -C "$WORKTREE" diff --cached --quiet; then
  echo "No changes — $BRANCH is already up to date."
else
  git -C "$WORKTREE" commit --quiet -m "Deploy site from $SOURCE_REV"
  echo "Committed to $BRANCH. Publish with: git push origin $BRANCH"
fi
