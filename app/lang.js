// The language this app teaches. Everything the engine (app.js) needs to know about Swahili is here.
(function () {
  const api = {
    code: 'sw',
    // Standard Swahili as spoken in Tanzania: the browser voice (only if a recording is missing) and
    // speech recognition for the optional "check my speaking".
    bcp47: 'sw-TZ',
    name: 'Swahili',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's Tanzanian voices Daudi and Rehema, until native
    // recordings replace them).
    speakers: { male: 'Juma', female: 'Neema' },
    testPhrase: 'habari yako?',
    // Anything that is not part of a word. The apostrophe stays, so ng'ombe is one word.
    notLetters: /[^A-Za-z'’]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-z]/,
    // The pronunciation guide has one guide word per Swahili word, syllables split by hyphens: hah-BAH-ree.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without capitals, apostrophes or punctuation.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"«»-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-swahili-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false per
    // character), so they can stand out and light up: the ch in chai, the ny in nyumba.
    //   a vowel: its first place in the word
    //   a spelling: everywhere it is, and everywhere its other spellings are (it.also)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      if (it.kind === 'vowel') {
        const i = low.indexOf(it.th.toLowerCase());
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(s => [...s.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
                    sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', consonant: 'spelling', nasal: 'sound that starts with m or n' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the five vowels, the spellings that sound different from English, and the sounds that start with n or m, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // The pronunciation guide, made from the spelling (Swahili is written as it is said). One guide word
    // per Swahili word, syllables split by hyphens, the stressed syllable in capitals. Stress is always on
    // the last syllable but one. Vowels in English spelling: a = ah, e = eh, i = ee, o = oh, u = oo.
    //   habari → hah-BAH-ree · asante → ah-SAHN-teh · mtoto → m-TOH-toh · nchi → N-chee · ng'ombe → NGOHM-beh
    // An m or n before another consonant at the start of a word is a syllable of its own (m-tu, n-chi),
    // except before b, w (m) and d, g, j, z (n), where it slides into the next sound (mbuzi, mwalimu, ndizi, nzuri).
    romanize(text) {
      const V = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo' };
      const ONSET = /^(?:[mn]?(?:ch|sh|th|dh|gh|kh|ny|ŋ|[bcdfghjklmnprstvwyz])?[wy]?)$/;
      const word = w => {
        const low = w.toLowerCase().replace(/ng['’]/g, 'ŋ').replace(/['’]/g, '');
        if (!/[aeiou]/.test(low)) return low.replace(/ŋ/g, 'ng');
        let syl = low.match(/[^aeiou]*[aeiou]/g);
        const tail = low.slice(syl.join('').length);
        if (tail) syl[syl.length - 1] += tail;
        // a syllabic m or n at the start of a word: its own syllable
        const m = syl[0].match(/^([mn])(?=[^aeiou])/);
        if (m && !(m[1] === 'm' ? /^m[bwy]/ : /^n(?:[dgjzy]|$)/).test(syl[0]) && syl[0].length > 2) {
          syl = [m[1], syl[0].slice(1), ...syl.slice(1)];
        }
        const first = syl[0] === 'm' || syl[0] === 'n' ? 1 : 0;
        // inside a word: a nasal before a consonant, and any other consonant that cannot start a
        // syllable, is said at the end of the syllable before it (a-san-te, dak-ta-ri)
        for (let k = first + 1; k < syl.length; k++) {
          let on = syl[k].match(/^[^aeiou]*/)[0];
          let move = '';
          if (/^[mn][^aeiouwy]/.test(on)) { move = on[0]; on = on.slice(1); }
          while (on.length > 1 && !ONSET.test(on.replace(/^[mn](?=[bdgjzv])/, ''))) { move += on[0]; on = on.slice(1); }
          if (/^[mn][^wy]/.test(on) && on.length > 1) { move += on[0]; on = on.slice(1); }
          if (move) { syl[k - 1] += move; syl[k] = syl[k].slice(move.length); }
        }
        const stress = syl.length >= 2 ? syl.length - 2 : -1;
        return syl.map((s, k) => {
          const g = s.replace(/[aeiou]/g, v => V[v]).replace(/ŋ/g, 'ng');
          return k === stress ? g.toUpperCase() : g;
        }).join('-');
      };
      return text.replace(/[A-Za-z’']+/g, word);
    },

    // Swahili has no masculine and feminine, not even he and she (yeye is both): the same words are
    // said by and to a man or a woman.
    // The marks still work if a phrase ever needs them:
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
