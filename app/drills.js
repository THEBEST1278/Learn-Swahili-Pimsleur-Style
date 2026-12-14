// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Swahili, pronunciation, meaning]   (pronunciation: null, made from the spelling at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['habari za jioni? nzuri sana', 'Good evening! Very good.'], ['mambo? poa, asante', "What's up? Fine, thanks."], ['asante sana, kwa heri', 'Thank you very much, goodbye.'], ['shikamoo! marahaba, habari yako?', 'My respects! I accept, how are you?']),
  S('getting-by', ['sijui, samahani', "I don't know, sorry."], ['ninaelewa Kiswahili kidogo', 'I understand a little Swahili.'], ['unaongea Kiswahili?', 'Do you speak Swahili?'], ['hapana, sielewi Kiingereza', "No, I don't understand English."]),
  S('numbers', ['nina miaka ishirini', "I'm twenty."], ['una miaka kumi?', 'Are you ten?'], ['kumi na mbili', 'Twelve.'], ['mia moja na hamsini', 'A hundred and fifty.']),
  S('money', ['ni shilingi elfu tatu', "It's three thousand shillings."], ['ni shilingi mia tano', "It's five hundred shillings."], ['sina pesa nyingi', "I don't have much money."], ['elfu tano? ghali sana!', "Five thousand? That's very expensive!"]),
  S('want-have-can', ['sitaki chai, asante', "I don't want tea, thank you."], ['una swali?', 'Do you have a question?'], ['ninahitaji maji', 'I need water.'], ['ningependa kahawa', "I'd like coffee."]),
  S('question-words', ['unaenda wapi?', 'Where are you going?'], ['hii ni chai gani?', 'Which tea is this?'], ['nani anakaa hapa?', 'Who lives here?'], ['kwa nini unajifunza Kiswahili?', 'Why are you learning Swahili?']),
  S('cafe', ['naomba kahawa na maziwa', 'May I have coffee with milk?'], ['naomba maji ya baridi', 'May I have cold water?'], ['chai ni tamu sana', 'The tea is very sweet.'], ['nimeshiba, asante', "I'm full, thank you."]),
  S('food', ['ninapenda wali na kuku', 'I like rice and chicken.'], ['sili samaki', "I don't eat fish."], ['ugali na mboga, tafadhali', 'Ugali and greens, please.'], ['ninapenda matunda sana', 'I like fruit a lot.']),
  S('market', ['nipe nyanya tatu', 'Give me three tomatoes.'], ['unauza ndizi?', 'Do you sell bananas?'], ['nitachukua kilo moja', "I'll take one kilo."], ['nipe ndogo zaidi', 'Give me a smaller one.']),
  S('directions', ['hoteli iko wapi?', 'Where is the hotel?'], ['geuka kulia, halafu kushoto', 'Turn right, then left.'], ['ni mbali sana', "It's very far."], ['benki iko pale', 'The bank is over there.']),
  S('transport', ['daladala hii inaenda mjini?', 'Does this daladala go to town?'], ['ninaenda Arusha kesho', "I'm going to Arusha tomorrow."], ['tiketi mbili, tafadhali', 'Two tickets, please.'], ['simama pale, tafadhali', 'Stop there, please.']),
  S('airport', ['ninatoka Uingereza', "I'm from Britain."], ['nimekuja kwa wiki moja', "I've come for one week."], ['mizigo yangu iko hapa', 'My luggage is here.'], ['ndege imefika', 'The plane has arrived.']),
  S('hotel', ['kwa usiku mbili', 'For two nights.'], ['chumba hiki ni safi sana', 'This room is very clean.'], ['hakuna wifi', "There's no wifi."], ['ninaondoka leo', "I'm leaving today."]),
  S('about-you', ['mimi ni Mtanzania', "I'm Tanzanian."], ['ninakaa Dar es Salaam', 'I live in Dar es Salaam.'], ['wewe ni mwalimu?', 'Are you a teacher?'], ['ninafanya kazi Arusha', 'I work in Arusha.']),
  S('family', ['nina dada wawili', 'I have two sisters.'], ['mama yangu anakaa Moshi', 'My mother lives in Moshi.'], ['una kaka?', 'Do you have a brother?'], ['baba yangu ni mwalimu', 'My father is a teacher.']),
  S('free-time', ['ninapenda kupika', 'I like cooking.'], ['sipendi kuogelea', "I don't like swimming."], ['twende sokoni', "Let's go to the market."], ['sina muda wikendi hii', "I don't have time this weekend."]),
  S('days', ['kesho ni Ijumaa', 'Tomorrow is Friday.'], ['jana ilikuwa Jumapili', 'Yesterday was Sunday.'], ['tutaonana Jumamosi', 'See you on Saturday.'], ['wiki ijayo ninaenda Moshi', "Next week I'm going to Moshi."]),
  S('telling-time', ['ni saa mbili asubuhi', "It's eight in the morning."], ['ni saa nne usiku', "It's ten at night."], ['tukutane saa tatu', "Let's meet at nine."], ['ni saa moja na nusu', "It's half past seven."]),
  S('weather', ['leo kuna baridi', "It's cold today."], ['kesho kuna jua', "Tomorrow it's sunny."], ['mvua inanyesha sana', "It's raining a lot."], ['leo kuna upepo', "It's windy today."]),
  S('feelings', ['nimechoka kidogo', "I'm a little tired."], ['una njaa?', 'Are you hungry?'], ['nina furaha sana', "I'm very happy."], ['niko sawa, usijali', "I'm OK, don't worry."]),
  S('health', ['mtoto anaumwa', 'The child is sick.'], ['nina malaria', 'I have malaria.'], ['ninahitaji dawa', 'I need medicine.'], ['tumbo linaniuma sana', 'My stomach hurts a lot.']),
  S('phone', ['nipigie simu kesho', 'Call me tomorrow.'], ['namba yangu ni hii', 'This is my number.'], ['nitakutumia ujumbe', "I'll send you a message."], ['sikusikii vizuri', "I can't hear you well."]),
  S('safari', ['tuliona tembo na twiga', 'We saw elephants and giraffes.'], ['ninataka kwenda pwani', 'I want to go to the coast.'], ['bahari ni nzuri sana', 'The sea is very beautiful.'], ['naweza kupiga picha hapa?', 'Can I take a photo here?']),
  S('faith', ['Mungu anakupenda', 'God loves you.'], ['ninaenda msikitini', "I'm going to the mosque."], ['tuombe pamoja', "Let's pray together."], ['Mungu akubariki sana', 'God bless you greatly.']),
  S('reactions', ['kweli? haiwezekani!', 'Really? Impossible!'], ['hongera sana!', 'Many congratulations!'], ['ni kweli kabisa', "It's completely true."], ['bahati nzuri!', 'Good luck!']),
  S('places', ['niko sokoni', "I'm at the market."], ['ninaenda kazini', "I'm going to work."], ['mama yuko kijijini', 'Mother is in the village.'], ['niko mjini sasa', "I'm in town now."]),
  S('home', ['karibu jikoni', 'Come into the kitchen.'], ['fungua dirisha', 'Open the window.'], ['funga mlango, tafadhali', 'Close the door, please.'], ['chumba changu ni kidogo', 'My room is small.']),
  S('problems', ['nimepoteza simu yangu', "I've lost my phone."], ['hakuna umeme leo', "There's no electricity today."], ['basi limeharibika', 'The bus has broken down.'], ['kuna tatizo kubwa', "There's a big problem."]),
  S('opinions', ['nafikiri ni mbaya', 'I think it is bad.'], ['labda ni kweli', 'Maybe it is true.'], ['sikubali, si nzuri', "I don't agree, it's not good."], ['ni wazo zuri sana', "It's a very good idea."]),
  S('work', ['ninafanya kazi ofisini', 'I work in an office.'], ['nina mkutano kesho', 'I have a meeting tomorrow.'], ['bosi wangu ni mzuri', 'My boss is good.'], ['ninatafuta kazi nzuri', "I'm looking for a good job."]),
  S('describing', ['nyumba yangu ni ndogo', 'My house is small.'], ['chumba hiki ni kikubwa', 'This room is big.'], ['gari hili ni la zamani', 'This car is old.'], ['maji haya ni safi', 'This water is clean.']),
  S('past-1', ['nilikula ugali jana', 'I ate ugali yesterday.'], ['tulifika Arusha', 'We arrived in Arusha.'], ['ulilala vizuri?', 'Did you sleep well?'], ['alikwenda sokoni', 'She went to the market.']),
  S('past-2', ['nimefika nyumbani', "I've arrived home."], ['sijaelewa bado', "I haven't understood yet."], ['umesahau?', 'Have you forgotten?'], ['sikula jana', "I didn't eat yesterday."]),
  S('future', ['nitakula baadaye', "I'll eat later."], ['tutakwenda pwani kesho', "We'll go to the beach tomorrow."], ['utarudi lini?', 'When will you come back?'], ['sitakwenda kesho', "I won't go tomorrow."]),
  S('infinitives', ['ninapenda kuandika', 'I like writing.'], ['ninataka kunywa maji', 'I want to drink water.'], ['ninahitaji kwenda sasa', 'I need to go now.'], ['sitaki kulala', "I don't want to sleep."]),
  S('connectors', ['chai au kahawa?', 'Tea or coffee?'], ['ninapenda samaki pia', 'I like fish too.'], ['sema tena, tafadhali', 'Say it again, please.'], ['nimechoka, kwa hiyo nitalala', "I'm tired, so I'll sleep."]),
  S('story', ['zamani nilikuwa mwanafunzi', 'Long ago I was a student.'], ['tulikula pamoja', 'We ate together.'], ['halafu tulikwenda nyumbani', 'Then we went home.'], ['niambie kilitokea nini', 'Tell me what happened.']),
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const s of set.items) if (!s[1]) s[1] = window.LANG.romanize(s[0]);
})();
