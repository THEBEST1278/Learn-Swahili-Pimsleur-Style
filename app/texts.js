// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Swahili, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["wazi", null, "Open"],
    ["leo pamefungwa", null, "Closed today"],
    ["njia ya kutoka", null, "Exit"],
    ["choo", null, "Toilet"],
    ["duka la dawa", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Amina introduces herself", kind: "An introduction", lines: [
    ["habari! jina langu ni amina.", null, "Hello! My name is Amina."],
    ["ninakaa Dar es Salaam.", null, "I live in Dar es Salaam."],
    ["nina miaka thelathini, na mimi ni mwalimu.", null, "I'm thirty, and I'm a teacher."],
    ["nimeolewa, na nina watoto wawili.", null, "I'm married and I have two children."],
    ["ninapenda muziki.", null, "I like music."],
  ], questions: [
    ["How old is Amina?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["habari! samahani, nimechelewa.", null, "Hi! Sorry, I'm late."],
    ["mvua inanyesha sana.", null, "It's raining a lot."],
    ["niko kwenye basi.", null, "I'm on the bus."],
    ["nitafika mgahawani baada ya dakika kumi.", null, "I'll be at the café in ten minutes."],
    ["nina njaa sana! tutaonana!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["tafadhali, nenda sokoni.", null, "Please go to the market."],
    ["tunahitaji mkate, maziwa na mayai.", null, "We need bread, milk and eggs."],
    ["na kilo moja ya nyanya.", null, "And a kilo of tomatoes."],
    ["usinunue samaki: ni ghali sana.", null, "Don't buy fish: it's too expensive."],
    ["asante! tutaonana jioni.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Arusha", kind: "A message", lines: [
    ["habari! sasa niko Arusha.", null, "Hi! I'm in Arusha now."],
    ["ni mara yangu ya kwanza hapa, na ni pazuri sana.", null, "This is my first time here, and it's very beautiful."],
    ["jana nilikwenda makumbusho.", null, "Yesterday I went to the museum."],
    ["chakula ni kitamu sana, na ni rahisi.", null, "The food is very good, and it's cheap."],
    ["kesho mvua itanyesha, kwa hiyo nitabaki hotelini.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["nimekukumbuka!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["habari, mpenzi! hujambo leo?", null, "Hello, my dear! How are you today?"],
    ["mama yako alisema una homa.", null, "Your mum says you have a fever."],
    ["kunywa chai na lala sana.", null, "Drink tea and sleep a lot."],
    ["usiende kazini kesho.", null, "Don't go to work tomorrow."],
    ["ninakuombea.", null, "I'm praying for you."],
    ["ugua pole! Mungu akubariki!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["siku moja, Neema alikwenda sokoni.", null, "One day Neema went to the market."],
    ["ghafla alisema: \"pochi yangu iko wapi?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["alikuwa na wasiwasi sana.", null, "She was very worried."],
    ["mwanaume mmoja alisema: \"hii ni pochi yako?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ndiyo! asante!\" alisema Neema.", null, "“Yes! Thank you!” said Neema."],
    ["mwishoni alifurahi. \"asante Mungu!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Neema go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
