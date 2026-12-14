# Checking the Swahili: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Tanzanian actually say it this way?** The course teaches everyday spoken Swahili, not
   textbook Swahili. If people would say it differently, change it.
2. **Spelling** in standard Swahili.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says it badly, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `habari`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*tembo* / *tumbo*).
- **Word stories and families** in [app/etymology.js](../app/etymology.js): where words come from.
- **Songs** in [app/songs.js](../app/songs.js): chants written for the course, a children's song and Psalm 23.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `speak-english`, `little-swahili` | *unaongea* / *ninaongea*: or would people say *unazungumza*, *unasema*? |
| `menu`, `bill` | *naomba menyu*, *naomba bili*: what people say in a café? |
| `takeaway` | *kwa kuchukua*: or *ya kubeba*? |
| `lower-price` | *punguza bei kidogo*: what people say when bargaining? |
| `drop-here` | *nishushe hapa*: natural for "let me off here" on a daladala? |
| `battery` | *simu yangu imeisha chaji*: natural? |
| `airtime` | *vocha* for phone airtime: still the usual word? |
| `one-night` | *kwa usiku mmoja*: or *kwa siku moja*? |
| `wifi` | *kuna wifi?*: how do people say it? |
| `beautiful-here` | *hapa ni pazuri sana*: natural? |
| `ten-thirty`, `nine-fifteen` | Swahili time: *saa nne na nusu* for 10:30, *saa tatu na robo* for 9:15. Right? |
| `meet-two` | *tukutane saa nane mchana*: natural for "let's meet at two"? |
| `restaurant` | *mgahawa*, and the word story that it comes from *kahawa*: right? |
| `married`, `not-married` | *nimeoa* / *nimeolewa*, *sijaoa* / *sijaolewa*: right? |
| `kichwa` song | Do Tanzanian children sing *kichwa, mabega, magoti, vidole* with these words? |
