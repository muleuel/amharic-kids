import { ADVANCED_DIALOGUES } from "./dialogues/advanced";

// Source data for the seed script. Kept separate from seed.ts so the raw
// content (which is large) is easy to scan and extend on its own.

export type FidelFamily = {
  /** Common family name shown in lesson titles, e.g. "Ha" */
  name: string;
  /** Simplified Latin consonant used to build transliterations */
  consonant: string;
  /** The 7 orders (Ge'ez, Kaib, Salis, Rabi, Hamis, Sadis, Sabi) */
  chars: [string, string, string, string, string, string, string];
  /** Special-case transliterations for glottal families where the "consonant" is silent */
  vowelsOnly?: boolean;
};

// The traditional 33-family Amharic Fidel chart. Each row is one consonant
// across its 7 vocalic orders. This is the standard chart taught in
// Ethiopian primary schools.
export const FIDEL_FAMILIES: FidelFamily[] = [
  { name: "Ha", consonant: "h", chars: ["ሀ", "ሁ", "ሂ", "ሃ", "ሄ", "ህ", "ሆ"] },
  { name: "Le", consonant: "l", chars: ["ለ", "ሉ", "ሊ", "ላ", "ሌ", "ል", "ሎ"] },
  { name: "Hha", consonant: "h", chars: ["ሐ", "ሑ", "ሒ", "ሓ", "ሔ", "ሕ", "ሖ"] },
  { name: "Me", consonant: "m", chars: ["መ", "ሙ", "ሚ", "ማ", "ሜ", "ም", "ሞ"] },
  { name: "Sse", consonant: "s", chars: ["ሠ", "ሡ", "ሢ", "ሣ", "ሤ", "ሥ", "ሦ"] },
  { name: "Re", consonant: "r", chars: ["ረ", "ሩ", "ሪ", "ራ", "ሬ", "ር", "ሮ"] },
  { name: "Se", consonant: "s", chars: ["ሰ", "ሱ", "ሲ", "ሳ", "ሴ", "ስ", "ሶ"] },
  { name: "She", consonant: "sh", chars: ["ሸ", "ሹ", "ሺ", "ሻ", "ሼ", "ሽ", "ሾ"] },
  { name: "Qe", consonant: "q", chars: ["ቀ", "ቁ", "ቂ", "ቃ", "ቄ", "ቅ", "ቆ"] },
  { name: "Be", consonant: "b", chars: ["በ", "ቡ", "ቢ", "ባ", "ቤ", "ብ", "ቦ"] },
  { name: "Ve", consonant: "v", chars: ["ቨ", "ቩ", "ቪ", "ቫ", "ቬ", "ቭ", "ቮ"] },
  { name: "Te", consonant: "t", chars: ["ተ", "ቱ", "ቲ", "ታ", "ቴ", "ት", "ቶ"] },
  { name: "Che", consonant: "ch", chars: ["ቸ", "ቹ", "ቺ", "ቻ", "ቼ", "ች", "ቾ"] },
  { name: "Ne", consonant: "n", chars: ["ነ", "ኑ", "ኒ", "ና", "ኔ", "ን", "ኖ"] },
  { name: "Nye", consonant: "ny", chars: ["ኘ", "ኙ", "ኚ", "ኛ", "ኜ", "ኝ", "ኞ"] },
  {
    name: "A",
    consonant: "",
    chars: ["አ", "ኡ", "ኢ", "ኣ", "ኤ", "እ", "ኦ"],
    vowelsOnly: true,
  },
  { name: "Ke", consonant: "k", chars: ["ከ", "ኩ", "ኪ", "ካ", "ኬ", "ክ", "ኮ"] },
  { name: "Khe", consonant: "kh", chars: ["ኸ", "ኹ", "ኺ", "ኻ", "ኼ", "ኽ", "ኾ"] },
  { name: "We", consonant: "w", chars: ["ወ", "ዉ", "ዊ", "ዋ", "ዌ", "ው", "ዎ"] },
  { name: "Ze", consonant: "z", chars: ["ዘ", "ዙ", "ዚ", "ዛ", "ዜ", "ዝ", "ዞ"] },
  { name: "Zhe", consonant: "zh", chars: ["ዠ", "ዡ", "ዢ", "ዣ", "ዤ", "ዥ", "ዦ"] },
  { name: "Ye", consonant: "y", chars: ["የ", "ዩ", "ዪ", "ያ", "ዬ", "ይ", "ዮ"] },
  { name: "De", consonant: "d", chars: ["ደ", "ዱ", "ዲ", "ዳ", "ዴ", "ድ", "ዶ"] },
  { name: "Je", consonant: "j", chars: ["ጀ", "ጁ", "ጂ", "ጃ", "ጄ", "ጅ", "ጆ"] },
  { name: "Ge", consonant: "g", chars: ["ገ", "ጉ", "ጊ", "ጋ", "ጌ", "ግ", "ጎ"] },
  { name: "Tte", consonant: "t", chars: ["ጠ", "ጡ", "ጢ", "ጣ", "ጤ", "ጥ", "ጦ"] },
  { name: "Cche", consonant: "ch", chars: ["ጨ", "ጩ", "ጪ", "ጫ", "ጬ", "ጭ", "ጮ"] },
  { name: "Ppe", consonant: "p", chars: ["ጰ", "ጱ", "ጲ", "ጳ", "ጴ", "ጵ", "ጶ"] },
  { name: "Tse", consonant: "ts", chars: ["ጸ", "ጹ", "ጺ", "ጻ", "ጼ", "ጽ", "ጾ"] },
  { name: "Tse2", consonant: "ts", chars: ["ፀ", "ፁ", "ፂ", "ፃ", "ፄ", "ፅ", "ፆ"] },
  { name: "Fe", consonant: "f", chars: ["ፈ", "ፉ", "ፊ", "ፋ", "ፌ", "ፍ", "ፎ"] },
  { name: "Pe", consonant: "p", chars: ["ፐ", "ፑ", "ፒ", "ፓ", "ፔ", "ፕ", "ፖ"] },
  {
    name: "Ayn",
    consonant: "",
    chars: ["ዐ", "ዑ", "ዒ", "ዓ", "ዔ", "ዕ", "ዖ"],
    vowelsOnly: true,
  },
  { name: "Xa", consonant: "h", chars: ["ኀ", "ኁ", "ኂ", "ኃ", "ኄ", "ኅ", "ኆ"] },
];

// The traditional 33-family recitation order used for the "Abugida chant" —
// a diagonal reading of the chart that gives the writing system its name
// (its first four syllables spell "a-bu-gi-da"). Row N reads family
// ABUGIDA_ORDER[N], ABUGIDA_ORDER[N+1], ... at orders 1, 2, 3... 7,
// wrapping around the 33-family cycle.
export const ABUGIDA_ORDER = [
  "A",
  "Be",
  "Ge",
  "De",
  "Ha",
  "We",
  "Ze",
  "Zhe",
  "Hha",
  "Tte",
  "Cche",
  "Ye",
  "Ke",
  "Khe",
  "Le",
  "Me",
  "Ne",
  "Nye",
  "Se",
  "She",
  "Ayn",
  "Fe",
  "Tse",
  "Qe",
  "Re",
  "Sse",
  "Te",
  "Che",
  "Xa",
  "Ppe",
  "Tse2",
  "Pe",
  "Je",
];

// Standard Ethiopic dictionary/alphabetical order (matches Unicode block
// order), used for the dictionary's letter-browse index. Independent of
// FIDEL_FAMILIES' array order (which drives lesson numbering) and
// ABUGIDA_ORDER (which drives the chant).
export const DICTIONARY_ALPHABET_ORDER = [
  "Ha",
  "Le",
  "Hha",
  "Me",
  "Sse",
  "Re",
  "Se",
  "She",
  "Qe",
  "Be",
  "Ve",
  "Te",
  "Che",
  "Xa",
  "Ne",
  "Nye",
  "A",
  "Ke",
  "Khe",
  "We",
  "Ayn",
  "Ze",
  "Zhe",
  "Ye",
  "De",
  "Je",
  "Ge",
  "Tte",
  "Cche",
  "Ppe",
  "Tse",
  "Tse2",
  "Fe",
  "Pe",
];

export type AbugidaCell = { symbol: string; latin: string };

export function buildAbugidaChant(): AbugidaCell[][] {
  const byName = new Map(FIDEL_FAMILIES.map((f) => [f.name, f]));
  const n = ABUGIDA_ORDER.length;
  const rows: AbugidaCell[][] = [];
  for (let row = 0; row < n; row++) {
    const cells: AbugidaCell[] = [];
    for (let col = 0; col < 7; col++) {
      const family = byName.get(ABUGIDA_ORDER[(row + col) % n]);
      if (!family) continue;
      cells.push({ symbol: family.chars[col], latin: fidelLatin(family, col) });
    }
    rows.push(cells);
  }
  return rows;
}

const ORDER_VOWELS = ["a", "u", "i", "aa", "e", "ə", "o"];
const GLOTTAL_VOWELS = ["a", "u", "i", "aa", "e", "ə", "o"];

export function fidelLatin(family: FidelFamily, orderIndex: number): string {
  if (family.vowelsOnly) return GLOTTAL_VOWELS[orderIndex];
  const vowel = ORDER_VOWELS[orderIndex];
  return vowel ? `${family.consonant}${vowel}` : family.consonant;
}

export type NumberEntry = { numeral: string; value: number };

export const NUMBERS_ONES: NumberEntry[] = [
  { numeral: "፩", value: 1 },
  { numeral: "፪", value: 2 },
  { numeral: "፫", value: 3 },
  { numeral: "፬", value: 4 },
  { numeral: "፭", value: 5 },
  { numeral: "፮", value: 6 },
  { numeral: "፯", value: 7 },
  { numeral: "፰", value: 8 },
  { numeral: "፱", value: 9 },
  { numeral: "፲", value: 10 },
];

export const NUMBERS_TENS: NumberEntry[] = [
  { numeral: "፳", value: 20 },
  { numeral: "፴", value: 30 },
  { numeral: "፵", value: 40 },
  { numeral: "፶", value: 50 },
  { numeral: "፷", value: 60 },
  { numeral: "፸", value: 70 },
  { numeral: "፹", value: 80 },
  { numeral: "፺", value: 90 },
  { numeral: "፻", value: 100 },
];

export type WordEntry = { am: string; en: string; emoji: string };
export type WordCategory = { slug: string; title: string; titleAm: string; words: WordEntry[] };

export const WORD_CATEGORIES: WordCategory[] = [
  {
    slug: "animals",
    title: "Animals",
    titleAm: "እንስሳት",
    words: [
      { am: "ውሻ", en: "dog", emoji: "🐶" },
      { am: "ድመት", en: "cat", emoji: "🐱" },
      { am: "አንበሳ", en: "lion", emoji: "🦁" },
      { am: "ዝሆን", en: "elephant", emoji: "🐘" },
      { am: "ላም", en: "cow", emoji: "🐄" },
      { am: "ፈረስ", en: "horse", emoji: "🐴" },
      { am: "ዶሮ", en: "chicken", emoji: "🐔" },
      { am: "አሳ", en: "fish", emoji: "🐟" },
    ],
  },
  {
    slug: "colors",
    title: "Colors",
    titleAm: "ቀለማት",
    words: [
      { am: "ቀይ", en: "red", emoji: "🔴" },
      { am: "ሰማያዊ", en: "blue", emoji: "🔵" },
      { am: "ቢጫ", en: "yellow", emoji: "🟡" },
      { am: "አረንጓዴ", en: "green", emoji: "🟢" },
      { am: "ጥቁር", en: "black", emoji: "⚫" },
      { am: "ነጭ", en: "white", emoji: "⚪" },
      { am: "ብርቱካናማ", en: "orange", emoji: "🟠" },
      { am: "ሮዝ", en: "pink", emoji: "💗" },
    ],
  },
  {
    slug: "family",
    title: "Family",
    titleAm: "ቤተሰብ",
    words: [
      { am: "እናት", en: "mother", emoji: "👩" },
      { am: "አባት", en: "father", emoji: "👨" },
      { am: "እህት", en: "sister", emoji: "👧" },
      { am: "ወንድም", en: "brother", emoji: "👦" },
      { am: "አያት", en: "grandparent", emoji: "👴" },
      { am: "ልጅ", en: "child", emoji: "🧒" },
      { am: "ቤተሰብ", en: "family", emoji: "👪" },
      { am: "ሕፃን", en: "baby", emoji: "👶" },
    ],
  },
  {
    slug: "food",
    title: "Food",
    titleAm: "ምግብ",
    words: [
      { am: "ዳቦ", en: "bread", emoji: "🍞" },
      { am: "ውሃ", en: "water", emoji: "💧" },
      { am: "ወተት", en: "milk", emoji: "🥛" },
      { am: "ሙዝ", en: "banana", emoji: "🍌" },
      { am: "ፖም", en: "apple", emoji: "🍎" },
      { am: "እንቁላል", en: "egg", emoji: "🥚" },
      { am: "ማር", en: "honey", emoji: "🍯" },
      { am: "ብርቱካን", en: "orange", emoji: "🍊" },
    ],
  },
  {
    slug: "body",
    title: "Body",
    titleAm: "የሰውነት ክፍል",
    words: [
      { am: "ራስ", en: "head", emoji: "🗣️" },
      { am: "አይን", en: "eye", emoji: "👁️" },
      { am: "አፍ", en: "mouth", emoji: "👄" },
      { am: "እጅ", en: "hand", emoji: "✋" },
      { am: "እግር", en: "foot", emoji: "🦶" },
      { am: "ጆሮ", en: "ear", emoji: "👂" },
      { am: "አፍንጫ", en: "nose", emoji: "👃" },
      { am: "ጸጉር", en: "hair", emoji: "💇" },
    ],
  },
];

// Advanced content: short scripted conversations between two recurring
// characters (Sara and Dawit), each followed by comprehension questions.
export type DialogueLineEntry = {
  speaker: string;
  speakerEmoji: string;
  am: string;
  en: string;
};

export type DialogueQuestionEntry = {
  prompt: string;
  correct: string;
  options: string[];
};

export type DialogueLesson = {
  slug: string;
  title: string;
  titleAm: string;
  lines: DialogueLineEntry[];
  questions: DialogueQuestionEntry[];
};

const SARA = { speaker: "Sara", speakerEmoji: "👧" };
const DAWIT = { speaker: "Dawit", speakerEmoji: "👦" };

export const DIALOGUE_LESSONS: DialogueLesson[] = [
  {
    slug: "family",
    title: "Family",
    titleAm: "ቤተሰብ",
    lines: [
      { ...SARA, am: "ሰላም! ስሜ ሳራ ነው።", en: "Hi! My name is Sara." },
      { ...DAWIT, am: "ሰላም ሳራ! ስሜ ዳዊት ነው።", en: "Hi Sara! My name is Dawit." },
      { ...SARA, am: "ቤተሰብህ ስንት ናቸው?", en: "How many are in your family?" },
      {
        ...DAWIT,
        am: "ቤተሰቤ አምስት ናቸው፡ አባቴ፣ እናቴ፣ ወንድሜ፣ እህቴ እና እኔ።",
        en: "My family is five: my father, my mother, my brother, my sister, and me.",
      },
      {
        ...DAWIT,
        am: "አንቺስ? ቤተሰብሽ ስንት ናቸው?",
        en: "And you? How many are in your family?",
      },
      {
        ...SARA,
        am: "ቤተሰቤ አራት ናቸው፡ አባቴ፣ እናቴ፣ ወንድሜ እና እኔ።",
        en: "My family is four: my father, my mother, my brother, and me.",
      },
      { ...SARA, am: "እኔ የመጀመሪያ ልጅ ነኝ።", en: "I am the first child." },
      { ...DAWIT, am: "እኔም እንዲሁ! ደስ ይላል።", en: "Me too! Nice." },
    ],
    questions: [
      {
        prompt: "የዳዊት ቤተሰብ ስንት ናቸው?",
        correct: "5",
        options: ["5", "4", "3", "6"],
      },
      {
        prompt: "የሳራ ቤተሰብ ስንት ናቸው?",
        correct: "4",
        options: ["5", "4", "3", "2"],
      },
      {
        prompt: "ማን የመጀመሪያ ልጅ ነው?",
        correct: "ሁለቱም",
        options: ["ሳራ", "ዳዊት", "ሁለቱም", "ማንም"],
      },
      {
        prompt: "የሳራ ጓደኛ ስም ማን ይባላል?",
        correct: "ዳዊት",
        options: ["ዳዊት", "ሮቤል", "ዮሴፍ", "አበበ"],
      },
    ],
  },
  {
    slug: "education",
    title: "Education",
    titleAm: "ትምህርት",
    lines: [
      { ...SARA, am: "ትምህርት ቤት ትወዳለህ?", en: "Do you like school?" },
      { ...DAWIT, am: "አዎ በጣም እወዳለሁ! አንቺስ?", en: "Yes, I like it a lot! And you?" },
      {
        ...SARA,
        am: "እኔም እወዳለሁ። የትኛውን ትምህርት ትወዳለህ?",
        en: "I like it too. Which subject do you like?",
      },
      {
        ...DAWIT,
        am: "ሂሳብ እወዳለሁ። አንቺስ የትኛውን ትወዳለሽ?",
        en: "I like math. And you, which one do you like?",
      },
      {
        ...SARA,
        am: "እኔ አማርኛ እወዳለሁ። መምህራችን ጥሩ ናቸው።",
        en: "I like Amharic. Our teacher is good.",
      },
      {
        ...DAWIT,
        am: "አዎ በጣም ጥሩ ናቸው! ወደ ትምህርት ቤት አብረን እንሂድ?",
        en: "Yes, very good! Shall we go to school together?",
      },
      {
        ...SARA,
        am: "እሺ! ደብተሬን እና እስክርቢቶዬን ያዝኩ።",
        en: "Okay! I have my notebook and pen.",
      },
      { ...DAWIT, am: "እኔም ደብተሬን ያዝኩ። እንሂድ!", en: "I have my notebook too. Let's go!" },
    ],
    questions: [
      {
        prompt: "ማን ትምህርት ቤት ይወዳል?",
        correct: "ሁለቱም",
        options: ["ሳራ", "ዳዊት", "ሁለቱም", "ማንም"],
      },
      {
        prompt: "ዳዊት የትኛውን ትምህርት ይወዳል?",
        correct: "ሂሳብ",
        options: ["ሂሳብ", "አማርኛ", "ሳይንስ", "እንግሊዝኛ"],
      },
      {
        prompt: "ሳራ የትኛውን ትምህርት ትወዳለች?",
        correct: "አማርኛ",
        options: ["አማርኛ", "ሂሳብ", "ስፖርት", "ሙዚቃ"],
      },
      {
        prompt: "መምህራቸው እንዴት ናቸው?",
        correct: "ጥሩ",
        options: ["ጥሩ", "መጥፎ", "ትንሽ", "አዲስ"],
      },
    ],
  },
  {
    slug: "time",
    title: "Time & Calendar",
    titleAm: "ጊዜ እና ቀን መቁጠሪያ",
    lines: [
      { ...SARA, am: "ዛሬ ስንተኛው ቀን ነው?", en: "What day is it today?" },
      {
        ...DAWIT,
        am: "ዛሬ ሰኞ ነው። ትምህርት ቤት የመጀመሪያ ቀን ነው።",
        en: "Today is Monday. It's the first day of school.",
      },
      { ...SARA, am: "የሳምንቱ ቀናት ስንት ናቸው?", en: "How many days are in the week?" },
      {
        ...DAWIT,
        am: "ሰባት ናቸው፡ ሰኞ፣ ማክሰኞ፣ ረቡዕ፣ ሐሙስ፣ ዓርብ፣ ቅዳሜ እና እሁድ።",
        en: "There are seven: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday.",
      },
      {
        ...SARA,
        am: "ቅዳሜ እና እሁድ የእረፍት ቀናት ናቸው፣ አይደል?",
        en: "Saturday and Sunday are rest days, right?",
      },
      { ...DAWIT, am: "አዎ፣ ልክ ነሽ!", en: "Yes, you're right!" },
      { ...SARA, am: "አሁን የትኛው ወር ነው?", en: "What month is it now?" },
      {
        ...DAWIT,
        am: "መስከረም ነው፣ የመጀመሪያው ወር።",
        en: "It's Meskerem, the first month.",
      },
      {
        ...SARA,
        am: "የኢትዮጵያ አቆጣጠር ስንት ወራት አሉት?",
        en: "How many months does the Ethiopian calendar have?",
      },
      {
        ...DAWIT,
        am: "አስራ ሦስት ወራት አሉት! አስራ ሁለቱ ወራት እያንዳንዳቸው ሠላሳ ቀናት አሏቸው፣ ጳጉሜ ግን አምስት ወይም ስድስት ቀናት ብቻ አላት።",
        en: "It has thirteen months! The twelve months each have thirty days, but Pagume has only five or six days.",
      },
      {
        ...SARA,
        am: "እንዴት ያለ ደስ የሚል አቆጣጠር ነው! ዓመቱስ ስንት ነው?",
        en: "What a nice calendar! What year is it?",
      },
      { ...DAWIT, am: "ሁለት ሺህ አስራ ስምንት ነው።", en: "It's 2018." },
      {
        ...SARA,
        am: "አዲስ ዓመት መቼ ነው የሚከበረው?",
        en: "When is the new year celebrated?",
      },
      {
        ...DAWIT,
        am: "መስከረም አንድ ቀን! እንቁጣጣሽ እንለዋለን።",
        en: "On the first day of Meskerem! We call it Enkutatash.",
      },
      { ...SARA, am: "ደስ ይላል! እኔ እንቁጣጣሽ በጣም እወዳለሁ።", en: "Nice! I love Enkutatash a lot." },
      {
        ...DAWIT,
        am: "እኔም እንዲሁ! አበባ እንለቅማለን እና እንዘፍናለን።",
        en: "Me too! We pick flowers and sing.",
      },
    ],
    questions: [
      {
        prompt: "የሳምንቱ ቀናት ስንት ናቸው?",
        correct: "7",
        options: ["7", "5", "6", "10"],
      },
      {
        prompt: "የመጀመሪያው ወር ስም ማን ይባላል?",
        correct: "መስከረም",
        options: ["መስከረም", "ጥቅምት", "ጳጉሜ", "ሰኔ"],
      },
      {
        prompt: "የኢትዮጵያ አቆጣጠር ስንት ወራት አሉት?",
        correct: "13",
        options: ["12", "13", "10", "7"],
      },
      {
        prompt: "አስራ ሁለቱ ወራት እያንዳንዳቸው ስንት ቀናት አሏቸው?",
        correct: "30",
        options: ["30", "31", "28", "25"],
      },
      {
        prompt: "እንቁጣጣሽ የሚከበረው መቼ ነው?",
        correct: "መስከረም አንድ",
        options: ["መስከረም አንድ", "ጥር አንድ", "ጳጉሜ አንድ", "ሰኔ አንድ"],
      },
      {
        prompt: "ቅዳሜ እና እሁድ ምን ዓይነት ቀናት ናቸው?",
        correct: "የእረፍት ቀናት",
        options: ["የእረፍት ቀናት", "የትምህርት ቀናት", "የስራ ቀናት", "በዓል ቀናት"],
      },
      {
        prompt: "በንግግሩ ውስጥ ዛሬ ስንተኛው ቀን ነው?",
        correct: "ሰኞ",
        options: ["ሰኞ", "ማክሰኞ", "ዓርብ", "እሁድ"],
      },
    ],
  },
  {
    slug: "greetings",
    title: "Greetings",
    titleAm: "ሰላምታ",
    lines: [
      {
        ...DAWIT,
        am: "እንደምን አደርሽ ሳራ? ጥዋት ነው።",
        en: "Good morning Sara! It's morning.",
      },
      {
        ...SARA,
        am: "ደህና አድሬያለሁ፣ አመሰግናለሁ! አንተስ እንደምን አደርክ?",
        en: "I spent the night well, thank you! And you?",
      },
      {
        ...DAWIT,
        am: 'እኔም ደህና አድሬያለሁ። ጥዋት ላይ "እንደምን አደርክ" ወይም "እንደምን አደርሽ" እንላለን።',
        en: 'I also spent the night well. In the morning we say "endemin aderk" (to a boy) or "endemin adersh" (to a girl).',
      },
      {
        ...SARA,
        am: "ገባኝ! ታዲያ ከሰዓት በኋላ ምን እንላለን?",
        en: "I understand! So what do we say in the afternoon?",
      },
      {
        ...DAWIT,
        am: 'ከሰዓት በኋላ "እንደምን ዋልክ" ወይም "እንደምን ዋልሽ" እንላለን። ትርጉሙ "ቀኑን እንዴት አሳለፍክ" ማለት ነው።',
        en: 'In the afternoon we say "endemin walk" or "endemin walsh". It means "how did you spend the day".',
      },
      { ...SARA, am: "እሺ፣ ማታ ስንገናኝስ?", en: "Okay, and when we meet in the evening?" },
      {
        ...DAWIT,
        am: 'ማታ "እንደምን አመሸህ" ወይም "እንደምን አመሽሽ" እንላለን።',
        en: 'In the evening we say "endemin ameshh" or "endemin ameshsh".',
      },
      {
        ...SARA,
        am: "ከመተኛታችን በፊት ደግሞ ምን እንላለን?",
        en: "And before we sleep, what do we say?",
      },
      {
        ...DAWIT,
        am: '"ደህና እደር" ወይም "ደህና እደሪ" እንላለን፣ ትርጉሙም "መልካም ሌሊት" ማለት ነው።',
        en: 'We say "dehna eder" or "dehna ederi", meaning "good night".',
      },
      {
        ...SARA,
        am: "ስንት ያምራል! ስንለያይስ ምን እንላለን?",
        en: "How nice! And when we part ways, what do we say?",
      },
      {
        ...DAWIT,
        am: '"ደህና ሁን" ወይም "ደህና ሁኚ" እንላለን፣ ማለትም "ደህና ሁን" ማለት ነው።',
        en: 'We say "dehna hun" or "dehna hugni", meaning "stay well".',
      },
      {
        ...SARA,
        am: "አመሰግናለሁ ዳዊት! ብዙ ተምሬያለሁ ዛሬ።",
        en: "Thank you Dawit! I learned a lot today.",
      },
      {
        ...DAWIT,
        am: "እኔም ደስ ብሎኛል! ደህና ሁኚ ሳራ፣ ነገ እንገናኝ።",
        en: "I'm happy too! Goodbye Sara, see you tomorrow.",
      },
      { ...SARA, am: "ደህና ሁን ዳዊት! ነገ እንገናኝ።", en: "Goodbye Dawit! See you tomorrow." },
    ],
    questions: [
      {
        prompt: "ጥዋት ላይ ምን እንላለን?",
        correct: "እንደምን አደርክ",
        options: ["እንደምን አደርክ", "እንደምን ዋልክ", "እንደምን አመሸህ", "ደህና ሁን"],
      },
      {
        prompt: "ከሰዓት በኋላ ምን እንላለን?",
        correct: "እንደምን ዋልክ",
        options: ["እንደምን ዋልክ", "እንደምን አደርክ", "ደህና እደር", "ደህና ሁን"],
      },
      {
        prompt: "ማታ ላይ ምን እንላለን?",
        correct: "እንደምን አመሸህ",
        options: ["እንደምን አመሸህ", "እንደምን አደርክ", "እንደምን ዋልክ", "ደህና ሁን"],
      },
      {
        prompt: "ከመተኛታችን በፊት ምን እንላለን?",
        correct: "ደህና እደር",
        options: ["ደህና እደር", "እንደምን ዋልክ", "እንደምን አደርክ", "ታዲያስ"],
      },
      {
        prompt: "ስንለያይ ምን እንላለን?",
        correct: "ደህና ሁን",
        options: ["ደህና ሁን", "ደህና እደር", "እንደምን አደርክ", "እንደምን ዋልክ"],
      },
      {
        prompt: "ሳራ ምን ተምራለች ዛሬ?",
        correct: "ሰላምታዎችን",
        options: ["ሰላምታዎችን", "ቁጥሮችን", "ወራትን", "እንስሳትን"],
      },
      {
        prompt: "ማን ለሳራ ሰላምታ አስተማራት?",
        correct: "ዳዊት",
        options: ["ዳዊት", "እናቷ", "አባቷ", "መምህር"],
      },
    ],
  },
  {
    slug: "baptism",
    title: "Baptism",
    titleAm: "ጥምቀት",
    lines: [
      {
        ...DAWIT,
        am: "ሳራ፣ ፎቶ አየሽ? ብዙ ሰዎች በነጭ ልብስ ወንዝ አጠገብ ነበሩ።",
        en: "Sara, did you see the photo? Many people in white clothes were near a river.",
      },
      { ...SARA, am: "አየሁ! ምንድን ነው?", en: "I saw it! What is it?" },
      {
        ...DAWIT,
        am: "ያ የጥምቀት በዓል ነው። በኢትዮጵያ ኦርቶዶክስ ቤተ ክርስቲያን በጣም ትልቅ በዓል ነው።",
        en: "That's the Timkat festival. It's a very big holiday in the Ethiopian Orthodox Church.",
      },
      { ...SARA, am: "ጥምቀት ምን ማለት ነው?", en: 'What does "timket" (baptism) mean?' },
      {
        ...DAWIT,
        am: "ጥምቀት ማለት በውሃ መጠመቅ ማለት ነው፣ ኢየሱስ ክርስቶስ በዮርዳኖስ ወንዝ የተጠመቀበትን ቀን የምናከብርበት ነው።",
        en: "Baptism means being immersed in water — it's the day we celebrate Jesus Christ being baptized in the Jordan River.",
      },
      { ...SARA, am: "መቼ ነው የሚከበረው?", en: "When is it celebrated?" },
      {
        ...DAWIT,
        am: "በጥር ወር አስራ አንድ ቀን ይከበራል፣ ታቦት ወደ ወንዝ ወይም ኩሬ ይወሰዳል።",
        en: "It's celebrated on the 11th of Tir; the Tabot is taken to a river or pool.",
      },
      { ...SARA, am: "ታቦት ምንድን ነው?", en: "What is a Tabot?" },
      {
        ...DAWIT,
        am: "ታቦት የኪዳኑ ታቦት ምሳሌ ሲሆን በካህናት ተከብሮ ይያዛል፣ ሰዎችም ዘምረው ይከተላሉ።",
        en: "The Tabot represents the Ark of the Covenant; it's carried respectfully by priests, and people follow singing.",
      },
      {
        ...SARA,
        am: "ልጆችስ ስንት ቀናቸው ይጠመቃሉ?",
        en: "And children — at how many days old are they baptized?",
      },
      {
        ...DAWIT,
        am: "ወንድ ልጅ በአርባ ቀኑ ይጠመቃል፣ ሴት ልጅ ደግሞ በሰማንያ ቀኗ ትጠመቃለች።",
        en: "A boy is baptized at 40 days old, and a girl is baptized at 80 days old.",
      },
      {
        ...SARA,
        am: "በጥምቀት ጊዜ ስም ይሰጣል አይደል?",
        en: "A name is given at baptism, right?",
      },
      {
        ...DAWIT,
        am: '"ክርስትና ስም" ይባላል፣ ካህኑ ልጁን ሦስት ጊዜ በውሃ ውስጥ ያጠምቃል፣ በአብ በወልድ በመንፈስ ቅዱስ ስም።',
        en: 'It\'s called the "christening name." The priest immerses the child in water three times, in the name of the Father, Son, and Holy Spirit.',
      },
      {
        ...SARA,
        am: "ክርስትና አባትና እናትስ ምን ይሰራሉ?",
        en: "And what do the godfather and godmother do?",
      },
      {
        ...DAWIT,
        am: "ልጁን በእምነት ያሳድጋሉ፣ ዘወትር ይመክሩታል፣ ይረዱታልም።",
        en: "They help raise the child in faith, always advise them, and support them.",
      },
      {
        ...SARA,
        am: "በጣም ደስ የሚል ልማድ ነው! የገባኝ ይመስለኛል አሁን።",
        en: "That's a very lovely tradition! I think I understand now.",
      },
    ],
    questions: [
      {
        prompt: "ጥምቀት መቼ ይከበራል?",
        correct: "ጥር አስራ አንድ",
        options: ["ጥር አስራ አንድ", "መስከረም አንድ", "ጳጉሜ አንድ", "ሰኔ አስራ አንድ"],
      },
      {
        prompt: "ወንድ ልጅ በስንተኛ ቀኑ ይጠመቃል?",
        correct: "40",
        options: ["40", "80", "30", "7"],
      },
      {
        prompt: "ሴት ልጅ በስንተኛ ቀኗ ትጠመቃለች?",
        correct: "80",
        options: ["80", "40", "60", "100"],
      },
      {
        prompt: "ካህኑ ልጁን ስንት ጊዜ በውሃ ውስጥ ያጠምቃል?",
        correct: "3",
        options: ["3", "1", "2", "7"],
      },
      {
        prompt: "ታቦት ምንን ይወክላል?",
        correct: "የኪዳኑ ታቦት",
        options: ["የኪዳኑ ታቦት", "መጽሐፍ", "መስቀል", "ደወል"],
      },
      {
        prompt: "በጥምቀት ወቅት የሚሰጠው ስም ምን ይባላል?",
        correct: "ክርስትና ስም",
        options: ["ክርስትና ስም", "የቤት ስም", "ቅጽል ስም", "የአባት ስም"],
      },
      {
        prompt: "ክርስትና አባትና እናት ምን ያደርጋሉ?",
        correct: "ልጁን በእምነት ያሳድጋሉ",
        options: ["ልጁን በእምነት ያሳድጋሉ", "ስጦታ ብቻ ይሰጣሉ", "ምንም አያደርጉም", "ገንዘብ ያከማቻሉ"],
      },
      {
        prompt: "ኢየሱስ ክርስቶስ የተጠመቀው በየትኛው ወንዝ ነው?",
        correct: "ዮርዳኖስ",
        options: ["ዮርዳኖስ", "አዋሽ", "አባይ", "ተከዜ"],
      },
    ],
  },
  {
    slug: "new-year",
    title: "Ethiopian New Year",
    titleAm: "እንቁጣጣሽ",
    lines: [
      {
        ...DAWIT,
        am: "ሳራ፣ እንቁጣጣሽ ደረሰ! ስለ ታሪኩ ታውቂያለሽ?",
        en: "Sara, Enkutatash has arrived! Do you know its history?",
      },
      {
        ...SARA,
        am: "ትንሽ አውቃለሁ፣ ግን በደንብ አላውቅም። ንገረኝ እስቲ!",
        en: "I know a little, but not well. Please tell me!",
      },
      {
        ...DAWIT,
        am: "እንደ ትውፊቱ፣ ስሙ የመጣው ከንግሥት ሳባ ታሪክ ነው።",
        en: "According to tradition, the name comes from the story of the Queen of Sheba.",
      },
      {
        ...SARA,
        am: "እንዴት ማለት ነው? ግንኙነቱ ምንድን ነው?",
        en: "What do you mean? What's the connection?",
      },
      {
        ...DAWIT,
        am: "ንግሥት ሳባ ንጉሥ ሰሎሞንን ከጎበኘች በኋላ ወደ ኢትዮጵያ ስትመለስ፣ መኳንንቷ በዕንቁ እየተቀበሏት ደስታቸውን ገለጹ።",
        en: "After the Queen of Sheba visited King Solomon and returned to Ethiopia, her chiefs welcomed her with jewels, expressing their joy.",
      },
      {
        ...SARA,
        am: 'ኦው! ስለዚህ "እንቁ" ማለት ውድ ድንጋይ ማለት ነው?',
        en: 'Oh! So "enku" means precious stone?',
      },
      {
        ...DAWIT,
        am: 'በትክክል! "እንቁጣጣሽ" ማለት "የእንቁ ስጦታ" ማለት ነው ብለው ይተረጉሙታል።',
        en: 'Exactly! They translate "Enkutatash" to mean "gift of jewels".',
      },
      {
        ...SARA,
        am: "ከዚህ ሌላ ምን ትርጉም አለው በዓሉ?",
        en: "What other meaning does the holiday have?",
      },
      {
        ...DAWIT,
        am: 'የክረምት ወቅት ስለሚጠናቀቅ፣ አዲስ ህይወት የሚጀምርበት ወቅት ተደርጎ ይታሰባል፣ ስለዚህም ሰዎች "አዲስ ገጽ እንገልብጣለን" ይላሉ።',
        en: 'Since the rainy season ends, it\'s considered a time when new life begins, which is why people say "we turn a new page."',
      },
      {
        ...SARA,
        am: "ልጆቹስ ምን ያደርጋሉ በዚህ ቀን?",
        en: "And what do the children do on this day?",
      },
      {
        ...DAWIT,
        am: "ልጆች የአደይ አበባ ይለቅማሉ፣ ከቤት ወደ ቤት እየዞሩ ይዘፍናሉ፣ በምላሹም ገንዘብ ወይም ዳቦ ይሰጣቸዋል።",
        en: "Children pick Adey Abeba (Meskel daisy) flowers, go from house to house singing, and are given money or bread in return.",
      },
      {
        ...SARA,
        am: "ያ በጣም አስደሳች ይመስላል! ዘፈኑስ ምን ይላል?",
        en: "That sounds so fun! What does the song say?",
      },
      {
        ...DAWIT,
        am: "እንኳን አደረሳችሁ እያሉ ይመርቃሉ፣ ለቤተሰቡም ጤናና ብልጽግና ይመኛሉ።",
        en: 'They bless people saying "may you reach it again," and wish the family health and prosperity.',
      },
      {
        ...SARA,
        am: "ከሃይማኖት ጋርስ ግንኙነት አለው?",
        en: "Does it have a connection to religion?",
      },
      {
        ...DAWIT,
        am: "አዎ፣ ይህ ቀን ከቅዱስ ዮሐንስ በዓል ጋር ይገጣጠማል፣ ስለዚህ ብዙ ቤተሰቦች ወደ ቤተ ክርስቲያን ይሄዳሉ።",
        en: "Yes, this day coincides with the feast of Saint John, so many families go to church.",
      },
      {
        ...SARA,
        am: "ቤተሰብስ በቤት ውስጥ ምን ያደርጋል?",
        en: "And what does the family do at home?",
      },
      {
        ...DAWIT,
        am: "ዘመዶች ተሰብስበው ልዩ ምግብ ይበላሉ፣ ብዙ ጊዜም ዶሮ ወጥ ይዘጋጃል፣ እንዲሁም እርስ በርስ ይጠያየቃሉ።",
        en: "Relatives gather and eat special food — doro wat is often prepared — and they visit one another.",
      },
      {
        ...SARA,
        am: "ከምዕራባውያኑ አዲስ ዓመት የተለየ የሚያደርገው ብዙ ነገር አለ!",
        en: "There's a lot that makes it different from the Western new year!",
      },
      {
        ...DAWIT,
        am: "በትክክል፣ ምክንያቱም ቀኑ ብቻ ሳይሆን ትርጉሙም የተለየ ነው፤ ተስፋንና እድሳትን ይወክላል።",
        en: "Exactly, because it's not just the date — the meaning is different too; it represents hope and renewal.",
      },
      {
        ...SARA,
        am: "በጣም አመሰግናለሁ ዳዊት፣ ዛሬ ብዙ ተምሬያለሁ!",
        en: "Thank you so much Dawit, I learned a lot today!",
      },
    ],
    questions: [
      {
        prompt: "እንቁጣጣሽ የሚለው ስም ግንኙነት ያለው ከማን ታሪክ ጋር ነው?",
        correct: "ንግሥት ሳባ",
        options: ["ንግሥት ሳባ", "ንጉሥ ሰሎሞን", "ቅዱስ ዮሐንስ", "ንጉሥ ላሊበላ"],
      },
      {
        prompt: "እንቁ ማለት ምን ማለት ነው?",
        correct: "ውድ ድንጋይ",
        options: ["ውድ ድንጋይ", "አበባ", "ወርቅ ብቻ", "ውሃ"],
      },
      {
        prompt: "እንቁጣጣሽ ከየትኛው ወቅት መጨረሻ ጋር ይገጣጠማል?",
        correct: "ክረምት",
        options: ["ክረምት", "በጋ", "መኸር", "ጸደይ"],
      },
      {
        prompt: "ልጆች በእንቁጣጣሽ ቀን የትኛውን አበባ ይለቅማሉ?",
        correct: "አደይ አበባ",
        options: ["አደይ አበባ", "ሮዝ", "የሱፍ አበባ", "ጽጌረዳ"],
      },
      {
        prompt: "ልጆች ከቤት ወደ ቤት ሲዞሩ ምን ያደርጋሉ?",
        correct: "ይዘፍናሉ",
        options: ["ይዘፍናሉ", "ይተኛሉ", "ያጠናሉ", "ይሮጣሉ"],
      },
      {
        prompt: "እንቁጣጣሽ ከየትኛው ሃይማኖታዊ በዓል ጋር ይገጣጠማል?",
        correct: "ቅዱስ ዮሐንስ",
        options: ["ቅዱስ ዮሐንስ", "ገና", "ትንሳኤ", "ጥምቀት"],
      },
      {
        prompt: "በዚህ በዓል ቀን ብዙ ጊዜ የሚዘጋጀው ምግብ ምንድን ነው?",
        correct: "ዶሮ ወጥ",
        options: ["ዶሮ ወጥ", "ፓስታ", "ፒዛ", "ሩዝ"],
      },
      {
        prompt: "እንደ ዳዊት ገለጻ፣ እንቁጣጣሽ ምንን ይወክላል?",
        correct: "ተስፋንና እድሳትን",
        options: ["ተስፋንና እድሳትን", "ፍርሃትን", "ድካምን", "ብቸኝነትን"],
      },
      {
        prompt: "'እንቁጣጣሽ' የሚለው ቃል ምን ማለት እንደሆነ ይተረጉሙታል?",
        correct: "የእንቁ ስጦታ",
        options: ["የእንቁ ስጦታ", "አዲስ ዓመት ብቻ", "የፀሐይ ቀን", "የውሃ በዓል"],
      },
    ],
  },
  {
    slug: "calendar-seasons",
    title: "Calendar & Seasons",
    titleAm: "የቀን አቆጣጠር እና ወቅቶች",
    lines: [
      {
        ...SARA,
        am: "ዳዊት፣ ስለ ኢትዮጵያ ወራት ሁሉንም በቅደም ተከተል ልትነግረኝ ትችላለህ?",
        en: "Dawit, can you tell me all the Ethiopian months in order?",
      },
      {
        ...DAWIT,
        am: "እሺ! አስራ ሦስት ወራት አሉ፦ መስከረም፣ ጥቅምት፣ ኅዳር፣ ታኅሳስ፣ ጥር፣ የካቲት፣ መጋቢት፣ ሚያዝያ፣ ግንቦት፣ ሰኔ፣ ሐምሌ፣ ነሐሴ፣ እና ጳጉሜ።",
        en: "Sure! There are thirteen: Meskerem, Tikimt, Hidar, Tahsas, Tir, Yekatit, Megabit, Miazia, Ginbot, Sene, Hamle, Nehase, and Pagume.",
      },
      {
        ...SARA,
        am: "ዋው፣ ስንት ብዬ ልቁጠራቸው! እነዚህ ወራት ከየትኞቹ የፈረንጅ ወራት ጋር ይመሳሰላሉ?",
        en: "Wow, that's a lot to count! Which Western months do these correspond to?",
      },
      {
        ...DAWIT,
        am: "መስከረም ከመስከረም አስራ አንድ ጀምሮ እስከ ጥቅምት አጋማሽ ይዘልቃል። እያንዳንዱ የኢትዮጵያ ወር ከፈረንጅ ወር ስምንት ቀናት ያህል ዘግይቶ ይጀምራል።",
        en: "Meskerem starts around September 11 and runs to mid-October. Each Ethiopian month starts about eight days later than its Western counterpart.",
      },
      {
        ...SARA,
        am: "ለምንድን ነው የኢትዮጵያ አቆጣጠር ከፈረንጅ አቆጣጠር የተለየ የሆነው?",
        en: "Why is the Ethiopian calendar different from the Western calendar?",
      },
      {
        ...DAWIT,
        am: "ልዩነቱ የመጣው ኢትዮጵያና ምዕራባውያን ኢየሱስ ክርስቶስ የተወለደበትን ዓመት በተለያየ ስሌት በማስላታቸው ነው፤ ስለዚህ የኢትዮጵያ ዘመን አቆጣጠር ከፈረንጅ በሰባት ወይም ስምንት ዓመት ያንሳል።",
        en: "The difference comes from Ethiopia and the West calculating the year of Christ's birth differently, so the Ethiopian year count is seven or eight years behind the Western one.",
      },
      {
        ...SARA,
        am: "ትዝ አለኝ፣ ጳጉሜ የተለየች ወር ናት! ስንት ቀናት አሏት?",
        en: "I remember, Pagume is a special month! How many days does it have?",
      },
      {
        ...DAWIT,
        am: "በአብዛኛው አምስት ቀናት አሏት፣ ነገር ግን በየአራት ዓመቱ አንድ ጊዜ፣ ጥንዝር ዓመት ሲሆን፣ ስድስት ቀናት ይኖሯታል።",
        en: "Mostly five days, but once every four years, in a leap year, it has six days.",
      },
      {
        ...SARA,
        am: "ጥሩ! አሁን ስለ ወቅቶች ንገረኝ። ኢትዮጵያ ስንት ወቅቶች አሏት?",
        en: "Great! Now tell me about the seasons. How many seasons does Ethiopia have?",
      },
      {
        ...DAWIT,
        am: "በዋናነት ሦስት ወቅቶች አሉ፦ ክረምት፣ በጋ፣ እና ጸደይ።",
        en: "There are mainly three: Kiremt, Bega, and Tsedey.",
      },
      { ...SARA, am: "እያንዳንዳቸውን አብራራልኝ!", en: "Explain each one to me!" },
      {
        ...DAWIT,
        am: "ክረምት ትልቁ የዝናብ ወቅት ነው፣ ከሰኔ እስከ መስከረም ድረስ ይቆያል፣ አብዛኛው የግብርና ሥራም የሚከናወነው በዚህ ወቅት ነው።",
        en: "Kiremt is the main rainy season, lasting from June to September; most farming work happens during it.",
      },
      { ...SARA, am: "እና በጋ?", en: "And Bega?" },
      {
        ...DAWIT,
        am: "በጋ ደረቃማው ወቅት ነው፣ ከጥቅምት እስከ የካቲት ድረስ ይዘልቃል፤ ብዙውን ጊዜ ምርት የሚሰበሰበውም በዚህ ወቅት ነው።",
        en: "Bega is the dry season, lasting from October to February; harvesting mostly happens during it.",
      },
      { ...SARA, am: "ታዲያ ጸደይስ?", en: "And what about Tsedey?" },
      {
        ...DAWIT,
        am: 'ጸደይ አጭር የዝናብ ወቅት ነው፣ ከመጋቢት እስከ ግንቦት ድረስ ይቆያል፤ አንዳንድ አካባቢዎች "በልግ ዝናብ" ብለው ይጠሩታል።',
        en: 'Tsedey is a short rainy season lasting from March to May; some areas call it the "belg rains".',
      },
      {
        ...SARA,
        am: "እሺ፣ አሁን ደግሞ ስለ ሳምንቱ ቀናት ልጠይቅህ። ስንት ቀናት አሉ፣ ስማቸውስ ማን ማን ናቸው?",
        en: "Okay, now let me ask about the days of the week. How many are there, and what are their names?",
      },
      {
        ...DAWIT,
        am: "ሰባት ቀናት አሉ፦ ሰኞ፣ ማክሰኞ፣ ረቡዕ፣ ሐሙስ፣ ዓርብ፣ ቅዳሜ፣ እና እሁድ።",
        en: "There are seven: Segno, Maksegno, Rebu, Hamus, Arb, Kidame, and Ehud.",
      },
      {
        ...SARA,
        am: "ከእነዚህ ቀናት ውስጥ ልዩ የሆኑ አሉ?",
        en: "Are any of these days special?",
      },
      {
        ...DAWIT,
        am: "አዎ፣ ኦርቶዶክስ ክርስቲያኖች ረቡዕንና ዓርብን የጾም ቀናት አድርገው ይይዟቸዋል፣ ስጋና የወተት ተዋጽኦ አይመገቡም።",
        en: "Yes, Orthodox Christians observe Wednesday and Friday as fasting days, and don't eat meat or dairy.",
      },
      { ...SARA, am: "እና ቅዳሜና እሁድስ?", en: "And Saturday and Sunday?" },
      {
        ...DAWIT,
        am: "ሁለቱም የዕረፍት ቀናት ናቸው፣ እሁድ ግን ለአምልኮ የተለየ ቀን ተደርጎ ይከበራል።",
        en: "Both are rest days, but Sunday is specially observed as a day of worship.",
      },
      {
        ...SARA,
        am: "በጣም ብዙ ተማርኩ ዛሬ! ኢትዮጵያ የራሷ የሆነ ልዩ የጊዜ አቆጣጠር አላት ማለት ነው።",
        en: "I learned so much today! Ethiopia really has its own unique way of reckoning time.",
      },
      {
        ...DAWIT,
        am: "በትክክል፣ ይህ ደግሞ የኢትዮጵያን ባህል ልዩ ከሚያደርጉት ነገሮች አንዱ ነው።",
        en: "Exactly, and this is one of the things that makes Ethiopian culture unique.",
      },
    ],
    questions: [
      {
        prompt: "የኢትዮጵያ ወራት ስንት ናቸው?",
        correct: "13",
        options: ["13", "12", "10", "7"],
      },
      {
        prompt: "የኢትዮጵያ ወራት ዝርዝር ውስጥ የመጀመሪያው የትኛው ነው?",
        correct: "መስከረም",
        options: ["መስከረም", "ጥር", "ጳጉሜ", "ሐምሌ"],
      },
      {
        prompt: "እያንዳንዱ የኢትዮጵያ ወር ከፈረንጅ ወር ስንት ቀናት ያህል ዘግይቶ ይጀምራል?",
        correct: "8",
        options: ["8", "30", "1", "15"],
      },
      {
        prompt: "የኢትዮጵያ ዘመን አቆጣጠር ለምን ከፈረንጅ የተለየ ሆነ?",
        correct: "ልደተ ክርስቶስን በተለያየ ስሌት በማስላታቸው",
        options: [
          "ልደተ ክርስቶስን በተለያየ ስሌት በማስላታቸው",
          "ምክንያት የለውም",
          "ኢትዮጵያ የራሷ ካላንደር ስለሌላት",
          "በስህተት ተከስቷል",
        ],
      },
      {
        prompt: "ጳጉሜ በጥንዝር ዓመት ስንት ቀናት ይኖሯታል?",
        correct: "6",
        options: ["6", "5", "7", "30"],
      },
      {
        prompt: "ኢትዮጵያ ስንት ዋና ዋና ወቅቶች አሏት?",
        correct: "3",
        options: ["3", "4", "2", "6"],
      },
      {
        prompt: "ትልቁ የዝናብ ወቅት ማን ይባላል?",
        correct: "ክረምት",
        options: ["ክረምት", "በጋ", "ጸደይ", "መኸር"],
      },
      {
        prompt: "ደረቃማው ወቅት ምን ይባላል?",
        correct: "በጋ",
        options: ["በጋ", "ክረምት", "ጸደይ", "መኸር"],
      },
      {
        prompt: "ኦርቶዶክስ ክርስቲያኖች የትኞቹን ቀናት የጾም ቀናት አድርገው ይይዟቸዋል?",
        correct: "ረቡዕና ዓርብ",
        options: ["ረቡዕና ዓርብ", "ቅዳሜና እሁድ", "ሰኞና ማክሰኞ", "ሐሙስና ቅዳሜ"],
      },
      {
        prompt: "ለአምልኮ የተለየ ቀን ተደርጎ የሚከበረው የትኛው ቀን ነው?",
        correct: "እሁድ",
        options: ["እሁድ", "ቅዳሜ", "ዓርብ", "ሰኞ"],
      },
    ],
  },
  {
    slug: "meskel",
    title: "Meskel",
    titleAm: "መስቀል",
    lines: [
      {
        ...DAWIT,
        am: "ሳራ፣ በያዝነው ሳምንት መስቀል አለ፣ ታውቂያለሽ ስለ በዓሉ ታሪክ?",
        en: "Sara, Meskel is this week — do you know the history of the holiday?",
      },
      {
        ...SARA,
        am: '"መስቀል" ስለሚለው ቃል ትርጉም ትንሽ አውቃለሁ፣ ግን ታሪኩን በደንብ አላውቅም።',
        en: 'I know a little about the meaning of the word "Meskel," but I don\'t know the history well.',
      },
      {
        ...DAWIT,
        am: '"መስቀል" ማለት በግዕዝም በአማርኛም "ክሮስ" ማለት ነው፤ በዓሉ የተሰየመው እውነተኛው መስቀል የተገኘበትን ቀን ለማሰብ ነው።',
        en: 'Meskel means "cross" in both Ge\'ez and Amharic; the holiday is named to commemorate the day the True Cross was found.',
      },
      { ...SARA, am: "እውነተኛው መስቀል ምንድን ነው?", en: "What is the True Cross?" },
      {
        ...DAWIT,
        am: "ኢየሱስ ክርስቶስ የተሰቀለበት መስቀል ነው፣ ይህም ከሞቱ በኋላ ለዘመናት ተደብቆ ቆይቷል።",
        en: "It's the cross Jesus Christ was crucified on, which remained hidden for centuries after his death.",
      },
      { ...SARA, am: "እንዴት ተገኘ ታዲያ?", en: "So how was it found, then?" },
      {
        ...DAWIT,
        am: "እንደ ትውፊቱ፣ ንግሥት ዕሌኒ የሮም ንጉሥ ቆስጠንጢኖስ እናት ስትሆን፣ መስቀሉን ለማግኘት ወደ ኢየሩሳሌም ተጓዘች።",
        en: "According to tradition, Queen Helena, mother of the Roman emperor Constantine, traveled to Jerusalem to find the cross.",
      },
      { ...SARA, am: "አገኘችውስ በቀላሉ?", en: "Did she find it easily?" },
      {
        ...DAWIT,
        am: "አይደለም፣ ቦታው ስለተረሳ ብዙ ተቸገረች፤ በመጨረሻም እግዚአብሔርን ለመንገድ ጸለየች፣ ዕጣንም አጨሰች።",
        en: "No, since the location had been forgotten, she struggled a lot; finally she prayed to God for guidance and burned incense.",
      },
      { ...SARA, am: "ዕጣኑ ምን አደረገ?", en: "What did the incense do?" },
      {
        ...DAWIT,
        am: "ጭሱ ወደ ሰማይ ወጣ፣ ከዚያም ተመልሶ ወደ አንድ ቦታ ጠቆመ፤ በዚያ ቦታ ቆፍረው መስቀሉን አገኙት።",
        en: "The smoke rose to the sky, then turned back and pointed to a spot; they dug there and found the cross.",
      },
      {
        ...SARA,
        am: "እንዴት ያለ ድንቅ ታሪክ ነው! ኢትዮጵያውያንስ በዓሉን እንዴት ያከብራሉ?",
        en: "What a wonderful story! How do Ethiopians celebrate the holiday?",
      },
      {
        ...DAWIT,
        am: "ዋናው ሥነ ሥርዓት \"ደመራ\" ይባላል፤ ትልቅ የእንጨት ክምር በአደባባይ ተሰብስቦ ይቃጠላል፣ ብዙውን ጊዜም በአደይ አበባ ያጌጣል።",
        en: 'The main ceremony is called "Demera"; a large pile of wood is gathered in a public square and burned, often decorated with Meskel daisies.',
      },
      {
        ...SARA,
        am: "ደመራው መቼ ነው የሚቃጠለው?",
        en: "When is the Demera lit?",
      },
      {
        ...DAWIT,
        am: "መስከረም አስራ ስድስት ምሽት ላይ ይቃጠላል፣ በዋዜማ ማለት ነው፤ ካህናት እየዘመሩ በችቦ እየመሩ ያከብራሉ።",
        en: "It's lit on the evening of Meskerem 16, the eve; priests lead the celebration singing hymns with torches.",
      },
      {
        ...SARA,
        am: "በደመራው ላይ ምን ይደረጋል ከዚያ በኋላ?",
        en: "What happens with the Demera after that?",
      },
      {
        ...DAWIT,
        am: "ሰዎች እሳቱ የሚወድቅበትን አቅጣጫ ይመለከታሉ፣ ለቀጣዩ ዓመት በረከትን ያመለክታል ብለው ያምናሉ፤ በማግስቱም አመዱን ይመረምራሉ።",
        en: "People watch the direction the fire falls, believing it signals blessing for the coming year; the next day they also examine the ashes.",
      },
      {
        ...SARA,
        am: "ይህ በዓል በዓለም አቀፍ ደረጃ የታወቀ ነው ትላለህ?",
        en: "Is this holiday known internationally, would you say?",
      },
      {
        ...DAWIT,
        am: "አዎ በትክክል! ዩኔስኮ እ.ኤ.አ. በ2013 የደመራን በዓል የሰው ልጅ የማይዳሰስ ባህላዊ ቅርስ ብሎ መዝግቦታል።",
        en: "Yes, exactly! UNESCO registered the Demera festival as an Intangible Cultural Heritage of Humanity in 2013.",
      },
      {
        ...SARA,
        am: "ዋው! ሌላ ስለ መስቀሉ የምናውቀው ነገር አለ?",
        en: "Wow! Is there anything else we know about the cross?",
      },
      {
        ...DAWIT,
        am: "እንደ ትውፊቱ፣ የመስቀሉ አንድ ቁራጭ ወደ ኢትዮጵያ መጥቶ በግሸን ደብረ ከርቤ ገዳም ተቀምጧል፣ ይህም በንጉሥ ዳዊት ዘመን እንደሆነ ይነገራል።",
        en: "According to tradition, a piece of the cross came to Ethiopia and is kept at Gishen Debre Kerbe monastery, said to be from the time of Emperor Dawit.",
      },
      {
        ...DAWIT,
        am: "ያ ንጉሥ ዳዊት ይባላል፣ ልክ እንደ እኔ ስም!",
        en: "That king is called Dawit, just like my name!",
      },
      {
        ...SARA,
        am: "እንዴት ያለ አጋጣሚ ነው! ልብሶቻችንስ ምን ይመስላሉ በዓሉ ቀን?",
        en: "What a coincidence! What do our clothes look like on the holiday?",
      },
      {
        ...DAWIT,
        am: "ነጭ የባህል ልብስ እንለብሳለን፣ ካህናቱም ደማቅ ቀለም ያላቸውን ልብሶች ለብሰው ጃንጥላ ይይዛሉ።",
        en: "We wear white traditional clothes, and the priests wear brightly colored vestments and carry ceremonial umbrellas.",
      },
      { ...SARA, am: "ከቤተሰብ ጋርስ ምን ይደረጋል?", en: "What's done with family?" },
      {
        ...DAWIT,
        am: "ቤተሰብ ተሰብስቦ ደመራውን ለማየት አብረው ይሄዳሉ፣ ከዚያም ልዩ ምግብ ይበላሉ፣ ዘፈንና ጭፈራም ይኖራል።",
        en: "Family gathers and goes together to watch the Demera, then eats special food, and there's singing and dancing.",
      },
      {
        ...SARA,
        am: "በጣም አስደሳች እና ትርጉም ያለው በዓል ነው! ብዙ ተምሬያለሁ ዳዊት፣ አመሰግናለሁ።",
        en: "This is such a joyful and meaningful holiday! I learned a lot, Dawit, thank you.",
      },
      {
        ...DAWIT,
        am: "እኔም ደስ ብሎኛል ላካፍልሽ! በሚቀጥለው ዓመትም አብረን እናከብረዋለን።",
        en: "I'm happy I could share it with you! We'll celebrate it together next year too.",
      },
    ],
    questions: [
      {
        prompt: "'መስቀል' የሚለው ቃል ምን ማለት ነው?",
        correct: "ክሮስ",
        options: ["ክሮስ", "አበባ", "እሳት", "ብርሃን"],
      },
      {
        prompt: "እውነተኛው መስቀል ማን ላይ ጥቅም ላይ ውሏል?",
        correct: "ኢየሱስ ክርስቶስ",
        options: ["ኢየሱስ ክርስቶስ", "ንጉሥ ሰሎሞን", "ቅዱስ ዮሐንስ", "ንግሥት ሳባ"],
      },
      {
        prompt: "መስቀሉን ፈልጋ ወደ ኢየሩሳሌም የተጓዘችው ማን ናት?",
        correct: "ንግሥት ዕሌኒ",
        options: ["ንግሥት ዕሌኒ", "ንግሥት ሳባ", "ንግሥት ዓለም", "ንግሥት ማርያም"],
      },
      {
        prompt: "ንግሥት ዕሌኒ መስቀሉን ለማግኘት ምን አደረገች?",
        correct: "ጸለየች እና ዕጣን አጨሰች",
        options: ["ጸለየች እና ዕጣን አጨሰች", "ወታደር ላከች", "ገንዘብ ከፈለች", "ምንም አላደረገችም"],
      },
      {
        prompt: "ዋናው የመስቀል ሥነ ሥርዓት ምን ይባላል?",
        correct: "ደመራ",
        options: ["ደመራ", "ጥምቀት", "እንቁጣጣሽ", "ገና"],
      },
      {
        prompt: "ደመራው የሚቃጠለው መቼ ነው?",
        correct: "መስከረም አስራ ስድስት ምሽት",
        options: [
          "መስከረም አስራ ስድስት ምሽት",
          "ጥር አስራ አንድ",
          "መስከረም አንድ",
          "ጳጉሜ አንድ",
        ],
      },
      {
        prompt: "ሰዎች ከደመራው እሳት ምንን ይመለከታሉ?",
        correct: "እሳቱ የሚወድቅበትን አቅጣጫ",
        options: [
          "እሳቱ የሚወድቅበትን አቅጣጫ",
          "የእንጨቱን ብዛት",
          "የጭሱን ቀለም",
          "የካህናቱን ቁጥር",
        ],
      },
      {
        prompt: "ዩኔስኮ የደመራን በዓል በምን መዝግቦታል?",
        correct: "የማይዳሰስ ባህላዊ ቅርስ",
        options: ["የማይዳሰስ ባህላዊ ቅርስ", "የስፖርት ውድድር", "የምግብ በዓል", "ምንም"],
      },
      {
        prompt: "የመስቀሉ ቁራጭ በኢትዮጵያ የት ይገኛል ተብሎ ይታመናል?",
        correct: "ግሸን ደብረ ከርቤ",
        options: ["ግሸን ደብረ ከርቤ", "አክሱም ጽዮን", "ላሊበላ", "ደብረ ዳሞ"],
      },
      {
        prompt: "በበዓሉ ቀን ሰዎች ምን ዓይነት ልብስ ይለብሳሉ?",
        correct: "ነጭ",
        options: ["ነጭ", "ጥቁር", "ቀይ", "ሰማያዊ"],
      },
      {
        prompt: "ካህናቱ ከሌላው ልብስ በተጨማሪ ምን ይይዛሉ?",
        correct: "ጃንጥላ",
        options: ["ጃንጥላ", "ኳስ", "ጃኬት", "ቦርሳ"],
      },
    ],
  },

  // Longer, more advanced conversations (prisma/dialogues/advanced.ts)
  ...ADVANCED_DIALOGUES,
];
