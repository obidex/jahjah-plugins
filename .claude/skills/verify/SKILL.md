---
name: verify
description: Load and drive the real plugin before every commit here, and in review.
---

# verify: a plugin change is verified by loading the plugin (kit K085, K129)

This repository has no CI, so this is the only check a change gets before it reaches every session that installs it.

1. Run `node <kit>/.harness/tools/verify.mjs run --root . --all`, with `<kit>` a clone of obidex/harness-kit at 0.109.0
   or later and `claude` on the path. Check: the last line is `Verified: <sha> loads behaves OK`.
2. For a changed skill, start `claude --plugin-dir plugins/jahjah-tools` and type the words that should call it.
   Check: it is called, and its answer says what the skill promises.
3. Compare versions with `git diff origin/main -- plugins/jahjah-tools/.claude-plugin/plugin.json`.
   Check: the version is higher whenever a file under `plugins/` changed.
4. Look at `git diff --stat origin/main -- plugins/jahjah-tools/hooks`.
   Check: it is empty. A change to the permission mod is the owner's own card, never part of another.

| Failure | Fix |
|---|---|
| `loads` fails | the validator names the file and field; fix it there, the plugin would not load for anyone |
| `behaves` fails on a permission case | the change moved a limit: undo it; the cases are never edited to fit |
| `claude: command not found` | install Claude Code on this machine, or say in the pull request that `loads` was not run |
