# CLAUDE.md — jahjah-plugins

The owner's Claude Code plugin marketplace: one plugin, `jahjah-tools` (`README.md`). Public:
generic tools and sanitized text only; no project's hosts, people or secrets.
Before working here, read obidex/harness-kit `.harness/core.md` and `.harness/owner-defaults.md`:
this repository has no copy of them, and they bind every thread.
- The permission mod (`plugins/jahjah-tools/hooks/`) is never broadened or changed by the agents it
  governs; a change to it is the owner's own card. A release is a new version in `plugin.json`, which
  the tests tie to the mod's version literal, so it ships with such a card; until then a change waits
  under "Unreleased" in `README.md`.
- Checks: `npm test`. Decisions: the kit's `decisions/K###.md`.
- Cloud threads load no settings: set `git config user.name` and `user.email` before the first commit.
