# Learn Swahili by Ear

*Jifunze Kiswahili kwa masikio*

A free, audio-first course in **Swahili** (Kiswahili, as it is spoken in Tanzania) for English speakers.
It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading required
at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Swahili.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how Swahili says the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Swahili → English, trains the ear) and *How do you say…?* (English →
  Swahili, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Juma and Neema
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how Swahili says the alphabet you already know ([app/letters.js](app/letters.js)):
  the five pure vowels, the spellings that sound different from English (*ch*, *sh*, *j*, *ny*, *ng'*,
  *th*, *dh*, *gh*, the *r*), and the m and n sounds that start so many words (*mtu*, *nchi*, *mb*,
  *nd*, *ng*, *nz*). **Read** shows phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: sound pairs (*tembo* / *tumbo*,
  *saa* / *sasa*, *nne* / *nane*) and new sentences made only of words you know.
- **Word families** (Words › Families): Swahili builds words from pieces. *m-* is one person, *wa-*
  people, *ki-* a thing, *vi-* things, *ku-* to (a verb), *-ni* at; in a verb, *ni-* I, *-li-* did,
  *-me-* has, *-ta-* will. *Mtoto* a child, *watoto* children; *kitabu* a book, *vitabu* books. Tapping a
  word also shows where it came from: *safari* and *habari* from Arabic, *shule* from German, *meza*
  from Portuguese, *pesa* from Hindi.
- **Songs:** a counting chant, a greeting chant and a days-of-the-week chant written for this course,
  *kichwa, mabega, magoti, vidole* (head, shoulders, knees and toes), and Psalm 23:1–2.
- **Follow along:** while Swahili plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Swahili is written the way it sounds, and the stress is always on the last syllable but one, so the
guide is made from the spelling (`LANG.romanize` in [app/lang.js](app/lang.js)), split into syllables
with the stressed one in capitals: *a* is *ah*, *e* is *eh*, *i* is *ee*, *o* is *oh*, *u* is *oo*.
*Habari* is *hah-BAH-ree*, *asante* is *ah-SAHN-teh*. An *m* or *n* before a consonant at the start of a
word is a syllable of its own: *mtoto* is *m-TOH-toh*, *nchi* is *N-chee*.

### Almost one form for everyone

Swahili words don't change for men and women (*yeye* is both he and she), so the him-or-her settings of
the other courses are switched off. The one exception is being married: a man says *nimeoa*, a woman
*nimeolewa*. You pick whose voice gives your answers, Juma's or Neema's, and that also picks those forms.

### The voices

The computer voices are Microsoft's Tanzanian neural voices, Daudi (called Juma here) and Rehema
(Neema), made with [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`).
Recordings by native speakers are better still, and the app is built for them: see below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Swahili: computer voices (Juma and Neema), follow-along text with the
  pronunciation guide, native speaker audio, sync between devices.
- **A1, Units 1 to 31:** greetings (including *shikamoo*), getting by, numbers and money, want / have /
  can, question words, the café, food, the market, directions, getting around (daladala, bajaji),
  arriving, the hotel, about you, family, free time, days, Swahili time (the first hour is 7 a.m.),
  weather, feelings, health, the phone, travel and safari, faith, reactions, places, home, problems,
  opinions, work, describing things.
- **A2, Units 32 to 37:** the past (-li-), done and not yet (-me-), the future (-ta-), to + verb (ku-),
  and / but / because, telling a story.
- **Letters**, Sounds and Read, a printable chart; **Listen** (10 sound pairs, new sentences in 37 sets);
  8 word families and 32 word stories; five songs.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Swahili the engine needs: codes, voices, the pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
I('want-tea', 'I want tea', 'ninataka chai'),
```

The pronunciation guide (`rom`) is made from the spelling. Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: missing meanings, duplicates
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
