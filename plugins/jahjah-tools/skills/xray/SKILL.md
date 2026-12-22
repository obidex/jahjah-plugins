---
name: xray
description: Full status report across Jahjah's projects, checked live, in the shape the owner's "x-ray" definition sets. Use when the owner says "x-ray".
---
The definition (what to check, the sections and their order, what never to do) is the "x-ray" entry in https://github.com/obidex/roadmap/issues/42; this file copies none of it. Suggestions stay proposals unless separately authorized.

1. Read the definition through the code-words skill, once per task (its first route: `gh api repos/obidex/roadmap/issues/42`). Check: the "x-ray" entry is in context.
2. Check each claim live in this turn at its source, for example a project's open pull requests with `gh api repos/<owner>/<repo>/pulls`. Check: each claim has a link, a reply or a commit, and merged code, deployed behaviour, rehearsals and production proof stay separate.

Then write the report in the definition's sections and order, in plain language about what the apps do.

| If | Do |
|---|---|
| Evidence is inaccessible or stale | Mark it "not checked" or stale, never as fact. |
| Schedules need creating or extending | Report them; do not create or extend them. |
