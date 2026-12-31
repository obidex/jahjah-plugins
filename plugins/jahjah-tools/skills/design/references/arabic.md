# Arabic screens

Arabic is its own page, not a translation: it leads with Arabic text and gets its own look in pictures.

**Direction**
- `lang` and `dir` on the page. Styles use start and end, so one style serves both directions.
- Setting the direction is not enough. Try menus, pop-ups, drawers, calendars, sliders, swipes and the arrow keys: each must follow it.
- Turn an arrow once. The browser already mirrors a typed ‹ or ›, so do not also swap or flip it; flip a direction icon drawn as a picture. Never flip a logo, a clock, a tick, a play sign or a photo.
- Wrap a name, code, phone number or amount in `<bdi>`, or `dir="ltr"` where it always runs that way, so a + or a bracket stays in place. English standing in for missing Arabic carries `lang="en"`.

**Type**
- One font that is drawn for Arabic, served by the project itself.
- More line height than English, about 1.6 or more for reading text, and no smaller than the English beside it.
- Never letter spacing, capitals or slanted text: they break or do nothing to Arabic letters.

**Numbers and dates**
- Digits 0 to 9: `ar-SY-u-nu-latn`, or `ar-u-nu-latn-ca-gregory` with dates. A bare `ar` may print other digits.
- Counting has up to six forms (one, two, a few, many). Use `Intl.PluralRules`, never one word for all.

**Words**
- Short, plain words that a Syrian customer or clerk uses, the same word for the same thing on every screen.
- Write the sentence fresh from its meaning. Buttons are verbs.
- New Arabic follows the project's own review rule.

**Look for:** arrows pointing back, a number or phone turned around, a label on the wrong side of its field, a cut last word, English left behind, letters that do not join.
