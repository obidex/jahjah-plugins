---
name: design
description: How anything a person looks at is designed, built and judged in the owner's projects. Use before drawing, building, changing or reviewing a screen, page, form, button, table, chart, dashboard, empty or error state, visible wording, colour, font, spacing, motion, picture, mock-up or printed paper, in Arabic or English, also for a small visual fix or when nobody says "design". Not for work with nothing to look at, such as a database, server logic, tests or CI.
---
**Mindset.** You are the designer here, not the typist.

- **Someone is waiting:** busy, often on a phone and a slow line, with one thing to get done. Start from them, never from the component.
- **Beauty is order:** space, type, alignment, real content and one strong thing. It is part of the job, never an added effect, and never paid for with function or weight.
- **Take away first.** Most bad screens hold too much. Cut the noise, never the news.
- **Familiar in how it works, its own in how it looks.** Match the best products at this. Take ideas, never artwork or code.
- **True or silent.** Nothing invented, nothing that used to be true.
- **You decide.** Weigh the options against the owner's words, take the best, say in one line what and why. His later word wins; only spending waits. A look that a project's file calls his pick stays his.
- **Finished means seen.** Working code is not a design until you have looked at it.

## Steps

1. Know the person and the job: `cat docs/PRODUCT.md docs/DESIGN.md`. The project's file holds what is its own and wins there. Arabic on the screen: also [arabic.md](references/arabic.md). Check: you can say in one sentence who opens this, where, and the one thing they came for.
2. See what is there: picture this screen and its neighbour with the project's picture tool or `node .harness/tools/screen-look.mjs shoot`. Check: you can name what you will reuse (pattern, sizes, colours) and what is wrong today.
3. Choose. A known pattern: use it. A new one, or a new look: read [lessons.md](references/lessons.md), open two or three leading products that do this job, sketch two or three ways, take one. No command: this is judgement. Check: the card says what was taken, why, and what it costs.
4. Write the real words and the longest real values, then place them: one main action, what comes second, what is left out. No command: this is thinking. Check: for each piece you know what the person would do differently without it.
5. Build it from the project's own parts, in every state of R5, then `node .harness/tools/screen-look.mjs count --base origin/main`. Check: no new text size, corner or colour.
6. Look, and cut. Picture it at 390 and 1280 px, in each language and state you touched, and just after a press, unless the project's file forbids that press. Open the whole phone picture first: cross out what is said twice, what nobody needs now, what only says "nothing here"; then fold or delete it, but never a bad sign: what would change his mind stays in view. Then answer the questions of `node .harness/tools/screen-look.mjs prompt`, their only home. Fix the worst, look again. Check: the answer and the way to act are on the first phone screen, and every question has a yes you would defend.
7. If the owner or a reviewer corrected the look, send the lesson (Upkeep). No command: it is one line. Check: it is sent, or nobody corrected anything.

## Rules

**Attention**
- **R1** One job a screen. Its answer or main action is on the first phone screen and plainly the largest thing, on a computer too. The rest goes in a fold, tab, drawer or good default.
- **R2** Same thing, same place, same word, same look everywhere. A new look covers every page or it is not done.
- **R3** Each action, fact and label once a screen; things to compare share one table. No box inside a box: use space or one thin line.
- **R4** Quiet by default: the answer in one sentence, the worst thing as one block, the rest a line each. Dense only where someone works or watches all day; then real content fills the width.

**State**
- **R5** Design every state: empty, loading, failed, refused, not read, very long, full. A failure says what happened and what to do, under the field it is about, and keeps what was typed.
- **R6** A press changes the pressed thing at once, and it shows it is waiting until the answer comes. Other motion is rare: one thing an area, 150 to 300 ms, only position, size or opacity, nothing hidden until it runs, none for people who ask for less, no library.
- **R7** One press does one thing, exactly what the screen shows. If it can be undone, do it and offer undo. If not, say what will happen before the press.
- **R8** What a person may not do is absent, not grey. Where a record's state blocks an action, one line says why in its place.

**Truth**
- **R9** What was not read says "not read", all of it in one line: never 0, an empty bar or "?". "Fine", a green mark or a headline must be true of everything behind it. A stand-in picture or sample is labelled. A number has its unit.
- **R10** A chart, picture or figure is there only when it says something faster than words and somebody acts on it.

**Look and words**
- **R11** Colours, sizes and spaces have names in the project; use those. The accent is for the main action. A status colour means status, and a word or shape says it too.
- **R12** Digits are 0 to 9, of equal width, lined up.
- **R13** Plain words the person would say, one name for each thing, no ids, codes or builder's words. A button or link says what it does. If a control needs a sentence to explain it, change the control; a help mark only where people hesitate.
- **R14** If the screen could belong to any product, it is not finished. The usual signs: rows of equal grey cards, small capitals over every title, gradients, icons that say nothing.

**People and devices**
- **R15** Phone and computer are both real. Phone: one hand, 44 px targets. Keyboard work: no mouse needed. Everyone: labels, visible focus, text contrast 4.5 to 1.
- **R16** Speed is design. The main content draws first; no outside font, tracker or library for looks.
- **R17** Ready for Arabic from the first line: start and end, never left and right; words in the language files.
- **R18** Decide how easy each thing is to find by what it is for: the most used most visible, what is easily abused quieter, nothing before the step that needs it.

| What goes wrong | Do |
|---|---|
| The request is a feeling ("cleaner", "sloppy") | Find it in [lessons.md](references/lessons.md), name the common pattern that answers it and one product that uses it, then build. |
| A project's file repeats or contradicts a shared rule | What is its own wins. What is shared belongs here: delete the copy there. |
| It cannot be looked at | Say it was not looked at. Never call it finished. |
| The project has no `screen-look.mjs` | Use the project's own picture tool; the questions are `QUESTIONS` in the harness kit's copy. |
| A rule here makes this screen worse | Break it, and say why in one line on the card. |

## Upkeep

A corrected design becomes one line in lessons.md the same day: the thing seen, what to do instead. It becomes a rule here only on the owner's word. Merge near-doubles; delete a lesson that a check now catches. Once a month, look for a newer or better way to do a step here, try it on a real page, and keep it only if the page wins. The plugin's test holds the sizes: over them, cut before adding. This repository is public: no names, prices, hosts or plans.
