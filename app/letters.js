// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Swahili
// says it. Swahili spelling is very regular: every letter is said, always the same way, so once these
// sounds are known, any word can be read aloud. There is no c (except in ch), q or x.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide (made from the spelling at the end of this file)
//   kind    – 'vowel', 'consonant' (a spelling) or 'nasal' (a sound that starts with m or n)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings of the same sound, lit up in words too
//   note    – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('vowel', 'a', 'asante', 'ah', 'a is ah, as in father', ex('baba', 'father')),
          S('vowel', 'e', 'meza', 'eh', 'e is eh, as in bed', ex('pole', 'sorry')),
          S('vowel', 'i', 'kitabu', 'ee', 'i is ee, as in see, but short', ex('rafiki', 'friend')),
          S('vowel', 'o', 'moja', 'oh', 'o is oh, with no w at the end', ex('polepole', 'slowly')),
          S('vowel', 'u', 'kuku', 'oo', 'u is oo, as in food', ex('kumi', 'ten'),
            { note: 'every vowel is said, even two together: saa is sa-a, and leo is le-o. A vowel never goes quiet the way the a in about does in English' }),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 2 · ch, sh, j, ny, ng\'',
        items: [
          S('consonant', 'ch', 'chai', 'ch', 'ch is ch, as in church', ex('chakula', 'food')),
          S('consonant', 'sh', 'shilingi', 'sh', 'sh is sh, as in shop', ex('shule', 'school')),
          S('consonant', 'j', 'jana', 'j', 'j is j, as in jam', ex('jioni', 'evening')),
          S('consonant', 'ny', 'nyama', 'ny', 'ny is one sound, as in canyon', ex('nyumba', 'house')),
          S('consonant', "ng'", "ng'ombe", 'ng', "ng' with an apostrophe is the ng of singer, with no g after it. Without the apostrophe, ng is the ng of finger", ex("ng'ambo", 'abroad, the other side')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 3 · th, dh, gh, r, g',
        items: [
          S('consonant', 'th', 'thelathini', 'th', 'th is the th of think. Thelathini, thirty, came from Arabic with it', ex('thamani', 'value')),
          S('consonant', 'dh', 'tafadhali', 'dh', 'dh is the th of this', ex('dhahabu', 'gold')),
          S('consonant', 'gh', 'ghali', 'gh', 'gh is a soft g said from the back of the throat, like a French r', ex('lugha', 'language')),
          S('consonant', 'r', 'rafiki', 'r', 'r is a quick tap of the tongue, as in the Spanish pero', ex('rudia', 'repeat')),
          S('consonant', 'g', 'gari', 'g', 'g is always hard, as in go, even before e and i', ex('geuka', 'turn')),
        ],
      },
      {
        key: 'nasals', title: 'Sounds 4 · m and n before another sound',
        items: [
          S('nasal', 'm', 'mtu', 'm', 'an m before another consonant is a beat of its own: m-tu, a person. Hum it', ex('mtoto', 'child')),
          S('nasal', 'n', 'nchi', 'n', 'an n before another consonant is a beat too: n-chi, a country. Nne, four, starts with a long n', ex('nne', 'four')),
          S('nasal', 'mb', 'mbuzi', 'mb', 'mb: hum the m straight into the b, in one go', ex('mbwa', 'dog')),
          S('nasal', 'nd', 'ndizi', 'nd', 'nd: start with the n, straight into the d', ex('ndege', 'bird; plane')),
          S('nasal', 'ng', 'ngoma', 'ng', 'ng: n and a hard g, as in finger', ex('Mungu', 'God')),
          S('nasal', 'nz', 'nzuri', 'nz', 'nz: n straight into z', ex('mwanzo', 'the beginning')),
        ],
      },
    ],
  };

  // The pronunciation guide comes from the spelling (app/lang.js: romanize).
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
