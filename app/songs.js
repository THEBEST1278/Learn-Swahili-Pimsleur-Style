// Songs for the Song tab. Only words that are free to use: chants written for this app, a children's
// action song to a traditional tune, and two verses of a Psalm. (A modern song needs its writer's
// permission; one without it can still be "words only", with sections: [], teaching its vocabulary while
// the lyrics are read at the source.)
//   sections: lines of th (Swahili; spaces mark the pieces used for reverse building), en (meaning),
//             gloss: [English, Swahili] pairs in English order, so the meaning lights up word by word.
//             rom is made from the spelling at the end of this file.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'hesabu',
    title: 'moja, mbili, tatu',
    titleEn: 'One, two, three',
    artist: 'A counting chant · written for this app',
    source: '',
    video: '',
    about: 'Count from one to ten and back, the way children count in a clapping game. Clap on every number.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'moja, mbili, tatu', en: 'one, two, three', gloss: [['one', 'moja'], ['two', 'mbili'], ['three', 'tatu']] },
        { th: 'nne, tano', en: 'four, five', gloss: [['four', 'nne'], ['five', 'tano']] },
        { th: 'sita, saba, nane', en: 'six, seven, eight', gloss: [['six', 'sita'], ['seven', 'saba'], ['eight', 'nane']] },
        { th: 'tisa, kumi!', en: 'nine, ten!', gloss: [['nine', 'tisa'], ['ten', 'kumi']] },
        { th: 'kumi, tisa, nane', en: 'ten, nine, eight', gloss: [['ten', 'kumi'], ['nine', 'tisa'], ['eight', 'nane']] },
        { th: 'saba, sita, tano', en: 'seven, six, five', gloss: [['seven', 'saba'], ['six', 'sita'], ['five', 'tano']] },
        { th: 'nne, tatu, mbili, moja!', en: 'four, three, two, one!', gloss: [['four', 'nne'], ['three', 'tatu'], ['two', 'mbili'], ['one', 'moja']] },
      ] },
    ],
    words: [
      { id: 'song-hesabu', en: 'counting, arithmetic', th: 'hesabu' },
      { id: 'song-kuhesabu', en: 'to count', th: 'kuhesabu' },
    ],
  },
  {
    id: 'kichwa',
    title: 'kichwa, mabega, magoti, vidole',
    titleEn: 'Head, shoulders, knees and toes',
    artist: "A children's action song · traditional tune",
    source: '',
    video: '',
    about: 'Touch each part of your body as you sing it, faster every time. Swahili children sing it at school, to the same tune as in English.',
    sections: [
      { name: 'Song', lines: [
        { th: 'kichwa, mabega, magoti, vidole', en: 'head, shoulders, knees, toes', gloss: [['head', 'kichwa'], ['shoulders', 'mabega'], ['knees', 'magoti'], ['toes', 'vidole']] },
        { th: 'magoti, vidole', en: 'knees, toes', gloss: [['knees', 'magoti'], ['toes', 'vidole']] },
        { th: 'kichwa, mabega, magoti, vidole', en: 'head, shoulders, knees, toes', gloss: [['head', 'kichwa'], ['shoulders', 'mabega'], ['knees', 'magoti'], ['toes', 'vidole']] },
        { th: 'macho, masikio, mdomo na pua', en: 'eyes, ears, mouth and nose', gloss: [['eyes', 'macho'], ['ears', 'masikio'], ['mouth', 'mdomo'], ['and', 'na'], ['nose', 'pua']] },
      ] },
    ],
    words: [
      { id: 'song-kichwa', en: 'a head', th: 'kichwa' },
      { id: 'song-mabega', en: 'shoulders', th: 'mabega' },
      { id: 'song-magoti', en: 'knees', th: 'magoti' },
      { id: 'song-vidole', en: 'toes, fingers', th: 'vidole' },
    ],
    more: [
      { id: 'song-macho', en: 'eyes', th: 'macho' },
      { id: 'song-masikio', en: 'ears', th: 'masikio' },
      { id: 'song-mdomo', en: 'a mouth', th: 'mdomo' },
      { id: 'song-pua', en: 'a nose', th: 'pua' },
    ],
  },
  {
    id: 'salamu',
    title: 'hujambo? sijambo!',
    titleEn: 'Are you well? I am well!',
    artist: 'A greeting chant · written for this app',
    source: '',
    video: '',
    about: 'Two people greet each other the long Swahili way, one asking and one answering. Take turns with a friend, or answer the voice.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'hujambo? sijambo!', en: 'Are you well? I am well!', gloss: [['are you well', 'hujambo'], ['I am well', 'sijambo']] },
        { th: 'habari? nzuri!', en: 'What news? Good!', gloss: [['what news', 'habari'], ['good', 'nzuri']] },
        { th: 'habari za nyumbani? nzuri sana!', en: 'How is home? Very good!', gloss: [['news', 'habari'], ['of home', 'za nyumbani'], ['very good', 'nzuri sana']] },
        { th: 'karibu, rafiki! asante sana!', en: 'Welcome, friend! Thank you very much!', gloss: [['welcome', 'karibu'], ['friend', 'rafiki'], ['thank you', 'asante'], ['very much', 'sana']] },
      ] },
    ],
    words: [
      { id: 'song-salamu', en: 'greetings', th: 'salamu' },
    ],
  },
  {
    id: 'siku',
    title: 'Jumamosi, Jumapili',
    titleEn: 'The days of the week',
    artist: 'A days-of-the-week chant · written for this app',
    source: '',
    video: '',
    about: 'The Swahili week starts on Saturday, day one, and most days are counted from it. Only Thursday and Friday have their own names.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'Jumamosi, Jumapili', en: 'Saturday, Sunday', gloss: [['Saturday', 'Jumamosi'], ['Sunday', 'Jumapili']] },
        { th: 'Jumatatu, Jumanne', en: 'Monday, Tuesday', gloss: [['Monday', 'Jumatatu'], ['Tuesday', 'Jumanne']] },
        { th: 'Jumatano, Alhamisi', en: 'Wednesday, Thursday', gloss: [['Wednesday', 'Jumatano'], ['Thursday', 'Alhamisi']] },
        { th: 'Ijumaa, na wiki imeisha!', en: 'Friday, and the week is over!', gloss: [['Friday', 'Ijumaa'], ['and', 'na'], ['the week', 'wiki'], ['is over', 'imeisha']] },
      ] },
    ],
    words: [
      { id: 'song-wiki', en: 'a week', th: 'wiki' },
      { id: 'song-imeisha', en: "it's finished, it's over", th: 'imeisha' },
    ],
  },
  {
    id: 'zaburi',
    title: 'Bwana ndiye mchungaji wangu',
    titleEn: 'The Lord is my shepherd',
    artist: 'Psalm 23:1–2 · Swahili Union Version (1952)',
    source: '',
    video: '',
    about: 'The first two verses of Psalm 23, in the words of the Swahili Bible most churches in Tanzania read. Say it slowly, a line at a time.',
    sections: [
      { name: 'Verse 1', lines: [
        { th: 'Bwana ndiye mchungaji wangu', en: 'The Lord is my shepherd', gloss: [['the Lord', 'Bwana'], ['is', 'ndiye'], ['my', 'wangu'], ['shepherd', 'mchungaji']] },
        { th: 'sitapungukiwa na kitu', en: 'I shall not lack anything', gloss: [['I shall not lack', 'sitapungukiwa'], ['anything', 'na kitu']] },
      ] },
      { name: 'Verse 2', lines: [
        { th: 'katika malisho ya majani mabichi hunilaza', en: 'In pastures of green grass he makes me lie down', gloss: [['he makes me lie down', 'hunilaza'], ['in', 'katika'], ['pastures', 'malisho'], ['of', 'ya'], ['green', 'mabichi'], ['grass', 'majani']] },
        { th: 'kando ya maji ya utulivu huniongoza', en: 'Beside still waters he leads me', gloss: [['beside', 'kando ya'], ['waters', 'maji'], ['still', 'ya utulivu'], ['he leads me', 'huniongoza']] },
      ] },
    ],
    words: [
      { id: 'song-bwana', en: 'the Lord; sir, Mr.', th: 'Bwana' },
      { id: 'song-mchungaji', en: 'a shepherd; a pastor', th: 'mchungaji' },
      { id: 'song-kitu', en: 'a thing', th: 'kitu' },
      { id: 'song-maji', en: 'water', th: 'maji' },
    ],
    more: [
      { id: 'song-majani', en: 'grass; leaves', th: 'majani' },
      { id: 'song-kando', en: 'beside', th: 'kando' },
    ],
  },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
