// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Swahili builds words from pieces: a start that says what kind of thing it is (m- one person, wa-
// people, ki- a thing, vi- things), a root, and endings. And for a thousand years the East African
// coast traded with Arabia, Persia, India and Portugal, so many everyday words came across the sea.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Swahili, pronunciation, meaning of the piece on its own]
//          (pronunciation: null, made from the spelling at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'Kiswahili': { en: 'the Swahili language', parts: [['ki-', null, 'the language of, the way of'], ['swahili', null, 'the coast people (Arabic sawahil, coasts)']], note: 'Swahili means the language of the coasts. Mswahili is a Swahili person; Uswahilini, the Swahili lands.' },
  'Kiingereza': { en: 'the English language', parts: [['ki-', null, 'the language of'], ['ingereza', null, 'English (from Portuguese inglês)']], note: 'Uingereza is Britain, Mwingereza a British person.' },
  'Tanzania': { en: 'Tanzania', parts: [['Tan-', null, 'from Tanganyika'], ['-zan-', null, 'from Zanzibar'], ['-ia', null, 'a country']], note: 'Tanganyika and Zanzibar joined in 1964, and the new country was named after both.' },
  'Mtanzania': { en: 'a Tanzanian', parts: [['m-', null, 'one person'], ['Tanzania', null, 'Tanzania']], note: 'Wa- for more than one: Watanzania, Tanzanians.' },
  'Mmarekani': { en: 'an American', parts: [['m-', null, 'one person'], ['Marekani', null, 'America (from Arabic Amrika)']] },
  'mwanafunzi': { en: 'a student', parts: [['mwana', null, 'a child'], ['funzi', null, 'of learning (kujifunza, to learn)']], note: 'A child of learning. Wanafunzi, students.' },
  'mwalimu': { en: 'a teacher', parts: [['mwalimu', null, "from Arabic mu'allim, a teacher"]], note: 'Julius Nyerere, the first president of Tanzania, was a teacher, and is still called Mwalimu.' },
  'habari': { en: 'news; how are you?', parts: [['habari', null, 'from Arabic khabar, news']], note: 'Asking for news is asking how someone is.' },
  'asante': { en: 'thank you', parts: [['asante', null, 'from Arabic ahsanta, you have done well']] },
  'safari': { en: 'a journey', parts: [['safari', null, 'from Arabic safar, a journey']], note: 'English took the word from Swahili for a trip to see wild animals. In Swahili it is any journey: safari njema!' },
  'karibu': { en: 'welcome; near', parts: [['karibu', null, 'from Arabic qarib, near']], note: 'Come near: welcome.' },
  'rafiki': { en: 'a friend', parts: [['rafiki', null, 'from Arabic rafiq, a companion']] },
  'kitabu': { en: 'a book', parts: [['ki-', null, 'a thing'], ['tabu', null, 'from Arabic kitab, a book']], note: 'The ki- of the Arabic word was taken for the Swahili ki- of things, so two books is vitabu.' },
  'shule': { en: 'school', parts: [['shule', null, 'from German Schule']], note: 'Mainland Tanzania was a German colony until 1919.' },
  'meza': { en: 'a table', parts: [['meza', null, 'from Portuguese mesa']], note: 'The Portuguese were on the coast in the 1500s. Bendera, a flag, is Portuguese bandeira.' },
  'pesa': { en: 'money', parts: [['pesa', null, 'from Hindi paisa, a small coin']] },
  'gari': { en: 'a car', parts: [['gari', null, 'from Hindi gaadi, a cart']], note: 'It was a cart before it was a car.' },
  'chai': { en: 'tea', parts: [['chai', null, 'from Hindi chai, from Chinese cha']], note: 'Tea is called cha, chai or tea all over the world, and every one of those names comes from Chinese.' },
  'kahawa': { en: 'coffee', parts: [['kahawa', null, 'from Arabic qahwa']], note: 'The same Arabic word gave English coffee.' },
  'sukari': { en: 'sugar', parts: [['sukari', null, 'from Arabic sukkar']] },
  'basi': { en: 'a bus', parts: [['basi', null, 'from English bus']], note: 'English words get vowels on the end: hoteli, hotel; polisi, police; daktari, doctor; tiketi, ticket.' },
  'daktari': { en: 'a doctor', parts: [['daktari', null, 'from English doctor']] },
  'duka': { en: 'a shop', parts: [['duka', null, 'from Arabic dukkan']] },
  'dirisha': { en: 'a window', parts: [['dirisha', null, 'from Persian dariche']] },
  'saa': { en: 'an hour; a clock; a watch', parts: [['saa', null, "from Arabic sa'a, an hour"]] },
  'Jumatatu': { en: 'Monday', parts: [['juma', null, 'a week'], ['tatu', null, 'three']], note: 'The week starts on Saturday: Jumamosi day one, Jumapili day two, Jumatatu day three, Jumanne day four, Jumatano day five. Thursday and Friday keep their Arabic names, Alhamisi and Ijumaa.' },
  'Ijumaa': { en: 'Friday', parts: [['Ijumaa', null, "from Arabic jumu'a, the gathering"]], note: 'The day of gathering for prayer.' },
  'hakuna': { en: "there isn't, there's no", parts: [['ha-', null, 'not'], ['ku-', null, 'there'], ['na', null, 'with']], note: 'Kuna, there is; hakuna, there is not: hakuna shida, no problem.' },
  'nyumbani': { en: 'at home', parts: [['nyumba', null, 'a house'], ['-ni', null, 'at, in']], note: '-ni makes a place: sokoni, at the market; kazini, at work; shuleni, at school.' },
  'chakula': { en: 'food', parts: [['ki-', null, 'a thing'], ['kula', null, 'to eat']], note: 'A thing for eating. Ki- before a vowel becomes ch-: ch-akula.' },
  'mgahawa': { en: 'a restaurant, a café', parts: [['m-', null, 'a place'], ['gahawa', null, 'coffee (kahawa)']], note: 'First, a coffee house.' },
  'tafadhali': { en: 'please', parts: [['tafadhali', null, 'from Arabic tafaddal, be so kind']] },
};

// Families of words that share a start (or an ending): once you know the piece, you can guess the word.
window.ROOTS = [
  { root: 'm- / wa-', en: 'one person / people', note: 'Before a vowel: mw- and w-: mwalimu, walimu.', words: [['mtu', null, 'a person'], ['watu', null, 'people'], ['mtoto', null, 'a child'], ['watoto', null, 'children'], ['Mtanzania', null, 'a Tanzanian'], ['Watanzania', null, 'Tanzanians']] },
  { root: 'ki- / vi-', en: 'a thing / things', note: 'Before a vowel: ch- and vy-: chakula, food; vyakula, foods. Languages take ki- too: Kiswahili, Kiingereza.', words: [['kitabu', null, 'a book'], ['vitabu', null, 'books'], ['kiti', null, 'a chair'], ['viti', null, 'chairs'], ['kitanda', null, 'a bed'], ['chumba', null, 'a room']] },
  { root: 'ku-', en: 'to (a verb)', note: 'Before a vowel ku- can become kw-: kwenda, to go.', words: [['kula', null, 'to eat'], ['kunywa', null, 'to drink'], ['kusoma', null, 'to read'], ['kuandika', null, 'to write'], ['kwenda', null, 'to go'], ['kuja', null, 'to come']] },
  { root: 'ni- u- a- tu-', en: 'I, you, he or she, we', note: 'The start of a verb says who: ninasoma I read, unasoma you read, anasoma he or she reads, tunasoma we read.', words: [['ninasoma', null, "I'm reading"], ['unasoma', null, "you're reading"], ['anasoma', null, "he's reading, she's reading"], ['tunasoma', null, "we're reading"]] },
  { root: '-na- -li- -me- -ta-', en: 'now, did, has, will', note: 'The middle of a verb says when.', words: [['ninakula', null, "I'm eating"], ['nilikula', null, 'I ate'], ['nimekula', null, "I've eaten"], ['nitakula', null, "I'll eat"]] },
  { root: 'si- / ha-', en: 'not', note: 'Si- for I, ha- for the others (hu- for you): sijui, I don\'t know; hajui, he doesn\'t know.', words: [['sijui', null, "I don't know"], ['sielewi', null, "I don't understand"], ['sitaki', null, "I don't want"], ['sina', null, "I don't have"], ['hakuna', null, "there isn't"]] },
  { root: '-ni', en: 'at, in', words: [['nyumbani', null, 'at home'], ['sokoni', null, 'at the market'], ['kazini', null, 'at work'], ['shuleni', null, 'at school'], ['mjini', null, 'in town'], ['jikoni', null, 'in the kitchen']] },
  { root: 'Juma-', en: 'the days of the week', note: 'Counted from Saturday, the first day.', words: [['Jumamosi', null, 'Saturday: day one'], ['Jumapili', null, 'Sunday: day two'], ['Jumatatu', null, 'Monday: day three'], ['Jumanne', null, 'Tuesday: day four'], ['Jumatano', null, 'Wednesday: day five']] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0].replace(/^-|-$/g, ''));
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
