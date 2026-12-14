// Swahili has no tones. The engine's tone tools (from the Thai course) stay switched off: check() never
// finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that differ in
// one sound an English ear easily misses, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Swahili, pronunciation, meaning], ...] }   (pronunciation made from the spelling)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const SOUNDS = [
    { key: 'v-1', kind: 'vowel', title: 'one vowel apart', words: [W('tembo', 'an elephant'), W('tumbo', 'a stomach')] },
    { key: 'v-2', kind: 'vowel', title: 'one vowel apart', words: [W('chai', 'tea'), W('chui', 'a leopard')] },
    { key: 'v-3', kind: 'vowel', title: 'one vowel apart', words: [W('njaa', 'hunger'), W('njia', 'a road, a way')] },
    { key: 'v-4', kind: 'vowel', title: 'one vowel apart', words: [W('pole', 'sorry'), W('pale', 'over there')] },
    { key: 'len-1', kind: 'length', title: 'every vowel is said', words: [W('saa', 'an hour; a clock'), W('sasa', 'now')] },
    { key: 'len-2', kind: 'length', title: 'every vowel is said', words: [W('kulia', 'to the right'), W('kula', 'to eat')] },
    { key: 'ng-1', kind: 'ng', title: "ng' or ng", words: [W("ng'ombe", 'a cow'), W('ngoma', 'a drum; a dance')] },
    { key: 'num-1', kind: 'numbers', title: 'four or eight', words: [W('nne', 'four'), W('nane', 'eight')] },
    { key: 'num-2', kind: 'numbers', title: 'three or five', words: [W('tatu', 'three'), W('tano', 'five')] },
    { key: 'num-3', kind: 'numbers', title: 'six or seven', words: [W('sita', 'six'), W('saba', 'seven')] },
  ];
  const KINDS = { vowel: 'One vowel apart', length: 'Two vowels together', ng: "ng' or ng", numbers: 'Numbers that sound alike' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
