// =====================================================
// data.js — kursdagi barcha so'zlar, savollar va matnlar
// Ma'lumotlar alohida faylda turadi: yangi so'z yoki savol
// qo'shish uchun faqat shu faylni o'zgartirish kifoya.
// =====================================================

// ---------- 1-modul: uy va yovvoyi hayvonlar ----------
// Har bir so'z: inglizcha nomi, transkripsiya, tarjima, rasm (emoji), guruhi
const MODULE1_WORDS = [
  { en: "cat",      ipa: "/kæt/",       uz: "mushuk",   pic: "🐱", group: "domestic" },
  { en: "dog",      ipa: "/dɒɡ/",       uz: "it",       pic: "🐶", group: "domestic" },
  { en: "cow",      ipa: "/kaʊ/",       uz: "sigir",    pic: "🐄", group: "domestic" },
  { en: "horse",    ipa: "/hɔːs/",      uz: "ot",       pic: "🐴", group: "domestic" },
  { en: "sheep",    ipa: "/ʃiːp/",      uz: "qo'y",     pic: "🐑", group: "domestic" },
  { en: "goat",     ipa: "/ɡəʊt/",      uz: "echki",    pic: "🐐", group: "domestic" },
  { en: "chicken",  ipa: "/ˈtʃɪkɪn/",   uz: "tovuq",    pic: "🐔", group: "domestic" },
  { en: "rabbit",   ipa: "/ˈræbɪt/",    uz: "quyon",    pic: "🐰", group: "domestic" },
  { en: "lion",     ipa: "/ˈlaɪən/",    uz: "sher",     pic: "🦁", group: "wild" },
  { en: "tiger",    ipa: "/ˈtaɪɡə/",    uz: "yo'lbars", pic: "🐯", group: "wild" },
  { en: "elephant", ipa: "/ˈelɪfənt/",  uz: "fil",      pic: "🐘", group: "wild" },
  { en: "monkey",   ipa: "/ˈmʌŋki/",    uz: "maymun",   pic: "🐵", group: "wild" },
  { en: "bear",     ipa: "/beə/",       uz: "ayiq",     pic: "🐻", group: "wild" },
  { en: "wolf",     ipa: "/wʊlf/",      uz: "bo'ri",    pic: "🐺", group: "wild" },
  { en: "fox",      ipa: "/fɒks/",      uz: "tulki",    pic: "🦊", group: "wild" },
  { en: "giraffe",  ipa: "/dʒəˈrɑːf/",  uz: "jirafa",   pic: "🦒", group: "wild" }
];

// ---------- 2-modul: hayvonlarni tasvirlash ----------
const MODULE2_WORDS = [
  { en: "trunk", ipa: "/trʌŋk/", uz: "xartum",   pic: "🐘" },
  { en: "neck",  ipa: "/nek/",   uz: "bo'yin",   pic: "🦒" },
  { en: "tail",  ipa: "/teɪl/",  uz: "dum",      pic: "🐒" },
  { en: "wing",  ipa: "/wɪŋ/",   uz: "qanot",    pic: "🦅" },
  { en: "big",   ipa: "/bɪɡ/",   uz: "katta",    pic: "🐘" },
  { en: "small", ipa: "/smɔːl/", uz: "kichik",   pic: "🐭" },
  { en: "fast",  ipa: "/fɑːst/", uz: "tez",      pic: "🐆" },
  { en: "slow",  ipa: "/sləʊ/",  uz: "sekin",    pic: "🐢" }
];

// "Fill the gaps" topshirig'i: ___ o'rniga to'g'ri so'z qo'yiladi
const MODULE2_GAPS = [
  { text: "An elephant ___ got a long trunk.", answer: "has" },
  { text: "A bird can ___.",                   answer: "fly" },
  { text: "A fish ___ walk.",                  answer: "can't" },
  { text: "A giraffe has got a long ___.",     answer: "neck" }
];

// "Memory game": hayvon va u qila oladigan ish juftligi
const MODULE2_PAIRS = [
  { a: "🐟 fish",     b: "swim" },
  { a: "🐦 bird",     b: "fly" },
  { a: "🐸 frog",     b: "jump" },
  { a: "🐒 monkey",   b: "climb" },
  { a: "🐆 cheetah",  b: "run" },
  { a: "🐰 rabbit",   b: "hop" }
];

// "Guess the animal": topishmoq va 4 ta javob varianti
const MODULE2_RIDDLES = [
  { q: "It is big and grey. It has got a long trunk. It can't jump. What is it?",
    options: ["elephant", "giraffe", "horse", "bear"], answer: "elephant" },
  { q: "It is small. It has got long ears. It eats carrots. What is it?",
    options: ["wolf", "rabbit", "cow", "tiger"], answer: "rabbit" },
  { q: "It is tall. It has got a very long neck. It lives in Africa. What is it?",
    options: ["monkey", "fox", "giraffe", "sheep"], answer: "giraffe" },
  { q: "It is orange and black. It is a big cat. It can swim. What is it?",
    options: ["lion", "tiger", "dog", "goat"], answer: "tiger" }
];

// ---------- 3-modul: yashash joyi va ozuqa ----------
const MODULE3_WORDS = [
  { en: "farm",    ipa: "/fɑːm/",    uz: "ferma",    pic: "🚜" },
  { en: "forest",  ipa: "/ˈfɒrɪst/", uz: "o'rmon",   pic: "🌲" },
  { en: "jungle",  ipa: "/ˈdʒʌŋɡl/", uz: "jungli",   pic: "🌴" },
  { en: "ocean",   ipa: "/ˈəʊʃn/",   uz: "okean",    pic: "🌊" },
  { en: "grass",   ipa: "/ɡrɑːs/",   uz: "o't",      pic: "🌿" },
  { en: "meat",    ipa: "/miːt/",    uz: "go'sht",   pic: "🍖" },
  { en: "fish",    ipa: "/fɪʃ/",     uz: "baliq",    pic: "🐟" },
  { en: "bananas", ipa: "/bəˈnɑːnəz/", uz: "banan",  pic: "🍌" }
];

const MODULE3_QUESTIONS = [
  { q: "Where does a cow live?",       options: ["on a farm", "in the ocean", "in the jungle"], answer: "on a farm" },
  { q: "Where does a monkey live?",    options: ["in the ocean", "in the jungle", "on a farm"], answer: "in the jungle" },
  { q: "Where does a dolphin live?",   options: ["in the forest", "on a farm", "in the ocean"], answer: "in the ocean" },
  { q: "Where does a bear live?",      options: ["in the forest", "in the ocean", "on a farm"], answer: "in the forest" },
  { q: "What does a cow eat?",         options: ["meat", "grass", "fish"],                      answer: "grass" },
  { q: "What does a lion eat?",        options: ["bananas", "grass", "meat"],                   answer: "meat" },
  { q: "What does a monkey eat?",      options: ["bananas", "fish", "meat"],                    answer: "bananas" },
  { q: "A rabbit ___ carrots.",        options: ["eat", "eats", "eating"],                      answer: "eats" }
];

// ---------- 4-modul: hayvonlarni asraylik ----------
const MODULE4_TEXT = [
  "Some animals are in danger. There are not many snow leopards, tigers and pandas in the world.",
  "Why? People cut down forests, and animals lose their homes. Some rivers and seas are dirty.",
  "We can help! We can plant trees. We can keep nature clean. We can learn about animals and tell our friends."
];

const MODULE4_QUESTIONS = [
  { q: "There are many snow leopards in the world.",  options: ["True", "False"], answer: "False" },
  { q: "Animals lose their homes when people cut down forests.", options: ["True", "False"], answer: "True" },
  { q: "We can help animals if we plant trees.",       options: ["True", "False"], answer: "True" },
  { q: "All rivers and seas are clean.",               options: ["True", "False"], answer: "False" }
];

// ---------- Yakuniy test (14 savol) ----------
// hint — javobdan keyin chiqadigan qisqa izoh
const QUIZ = [
  { q: "Which animal is domestic?", options: ["lion", "cow", "tiger", "wolf"], answer: "cow",
    hint: "Cow — uy hayvoni, u fermada yashaydi." },
  { q: "Which animal is wild?", options: ["sheep", "goat", "bear", "rabbit"], answer: "bear",
    hint: "Bear — yovvoyi hayvon, u o'rmonda yashaydi." },
  { q: "___ elephant is very big.", options: ["A", "An", "Two", "Many"], answer: "An",
    hint: "Elephant unli tovush bilan boshlanadi, shuning uchun AN." },
  { q: "The plural of wolf is:", options: ["wolfs", "wolves", "wolfes", "wolf"], answer: "wolves",
    hint: "Wolf — wolves: -f harfi -ves ga o'zgaradi." },
  { q: "The plural of sheep is:", options: ["sheeps", "sheepes", "sheep", "shipes"], answer: "sheep",
    hint: "Sheep ko'plikda ham sheep bo'lib qoladi." },
  { q: "A giraffe has got a long ___.", options: ["neck", "wing", "fin", "beak"], answer: "neck",
    hint: "Jirafaning bo'yni (neck) uzun." },
  { q: "An elephant has got a long ___.", options: ["neck", "trunk", "wing", "beak"], answer: "trunk",
    hint: "Filning xartumi — trunk." },
  { q: "It ___ got four legs and a long tail.", options: ["have", "has", "is", "are"], answer: "has",
    hint: "It bilan HAS got ishlatiladi." },
  { q: "A fish can ___.", options: ["fly", "swim", "climb trees", "run"], answer: "swim",
    hint: "Baliq suzadi — swim." },
  { q: "A penguin can't ___.", options: ["swim", "walk", "fly", "eat fish"], answer: "fly",
    hint: "Pingvin qush, lekin ucha olmaydi." },
  { q: "Maymun ingliz tilida:", options: ["donkey", "monkey", "mouse", "money"], answer: "monkey",
    hint: "Monkey — maymun. Money — pul, adashtirmang!" },
  { q: "Which animal is very fast?", options: ["snail", "turtle", "cheetah", "sloth"], answer: "cheetah",
    hint: "Cheetah (gepard) eng tez hayvonlardan biri." },
  { q: "A cow lives on a ___.", options: ["farm", "ocean", "jungle", "desert"], answer: "farm",
    hint: "Sigir fermada yashaydi." },
  { q: "A rabbit ___ carrots.", options: ["eat", "eats", "eating", "to eat"], answer: "eats",
    hint: "He / she / it bilan fe'lga -s qo'shiladi: eats." }
];
