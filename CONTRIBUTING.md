# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Swahili:** standard Swahili (Kiswahili sanifu) as people say it in Tanzania today, in
  everyday situations. Where Kenya says it differently, Tanzania's form comes first.
- **Lowercase:** write the Swahili in lowercase except names (Mungu, Tanzania, Kiswahili, Jumatatu), so a
  tapped word always finds its meaning in `app/lexicon.js`.
- **Pronunciation guide:** leave `rom` out; it is made from the spelling (`LANG.romanize` in
  `app/lang.js`), with the stress on the last syllable but one. Give a `rom` only when the spelling
  would mislead.
- **Gender forms:** Swahili words don't change for men and women, except the words for being married.
  Those use `{man|woman}` for the speaker (`{nimeoa|nimeolewa}`) and `{>man|woman}` for the listener.
- **Check your work:** `node tools/check_course.js` catches duplicates and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
