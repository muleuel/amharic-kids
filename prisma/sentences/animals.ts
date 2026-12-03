import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const ANIMALS: SentenceLessonEntry = {
  slug: "animals",
  title: "Animals",
  titleAm: "እንስሳት",
  steps: [
    {
      title: "What is a sentence?",
      titleAm: "ዐረፍተ ነገር ምንድን ነው?",
      explanation:
        "ቃል አንድን ነገር ይጠራል። ሐረግ አብረው የሚሄዱ ሁለት ወይም ከዚያ በላይ ቃላት ናቸው፤ ሆኖም ሙሉ ሐሳብ ገና አይሰጥም። ዐረፍተ ነገር ደግሞ ሙሉ ሐሳብ ይሰጣል፤ በአማርኛ ሙሉ ነጥብ «።» ይጠናቀቃል። በዚህ ትምህርት እንስሳትን በመጠቀም እንደ መሰላል ደረጃ በደረጃ እንወጣለን — ቃል፣ ሐረግ፣ ዐረፍተ ነገር።",
      tip: "አማርኛ ግሡን፣ ወይም «ነው» የሚለውን ትንሽ ቃል፣ በዐረፍተ ነገሩ መጨረሻ ላይ ያስቀምጣል። በእያንዳንዱ ምሳሌ ውስጥ እንመልከተው!",
      examples: [
        { am: "ውሻ", en: "A word: dog", parts: [noun("ውሻ", "dog")] },
        {
          am: "ትልቅ ውሻ",
          en: "A phrase: a big dog (the idea is not finished yet)",
          parts: [adj("ትልቅ", "big"), noun("ውሻ", "dog")],
        },
        {
          am: "ውሻው ትልቅ ነው።",
          en: "A sentence: The dog is big. (a complete idea)",
          parts: [subj("ውሻው", "the dog"), adj("ትልቅ", "big"), verb("ነው", "is")],
        },
      ],
    },
    {
      title: "Meet the animal words",
      titleAm: "የእንስሳት ስሞች",
      explanation:
        "እንስሳትን፣ ሰዎችን፣ ቦታዎችንና ነገሮችን የሚጠሩ ቃላት ስም ይባላሉ። እያንዳንዱን ቃል ለመስማት 🔊 ን ንኩ፤ ከዚያም ጮክ ብላችሁ ደግሙት።",
      examples: [
        { am: "ውሻ", en: "dog 🐶" },
        { am: "ድመት", en: "cat 🐱" },
        { am: "አንበሳ", en: "lion 🦁" },
        { am: "ዝሆን", en: "elephant 🐘" },
        { am: "ላም", en: "cow 🐄" },
        { am: "ፈረስ", en: "horse 🐴" },
        { am: "ዶሮ", en: "chicken 🐔" },
        { am: "አሳ", en: "fish 🐟" },
      ],
    },
    {
      title: "Describing words",
      titleAm: "ቅጽል",
      formula: "ቅጽል + ስም",
      explanation:
        "ቅጽል ስለ አንድ ስም ተጨማሪ ነገር ይነግረናል። ሐረግ ለመሥራት ቅጽሉን ከስሙ በፊት አስቀምጡ። ለምሳሌ፦ ትልቅ፣ ትንሽ፣ ጠንካራ፣ ፈጣን።",
      tip: "ሐረግ ገና ሙሉ ዐረፍተ ነገር አይደለም፤ እንደ «ነው» ያለ የሚያጠናቅቅ ቃል የለውም።",
      examples: [
        {
          am: "ትልቅ ዝሆን",
          en: "a big elephant",
          parts: [adj("ትልቅ", "big"), noun("ዝሆን", "elephant")],
        },
        {
          am: "ትንሽ ድመት",
          en: "a small cat",
          parts: [adj("ትንሽ", "small"), noun("ድመት", "cat")],
        },
        {
          am: "ጠንካራ አንበሳ",
          en: "a strong lion",
          parts: [adj("ጠንካራ", "strong"), noun("አንበሳ", "lion")],
        },
        {
          am: "ፈጣን ፈረስ",
          en: "a fast horse",
          parts: [adj("ፈጣን", "fast"), noun("ፈረስ", "horse")],
        },
      ],
    },
    {
      title: "This is a…",
      titleAm: "ይህ … ነው",
      formula: "ይህ + ስም + ነው",
      explanation:
        "«ይህ» አጠገባችን ያለን ነገር ለማሳየት የሚጠቅም ቃል ነው፤ «ነው» ደግሞ መሆንን ያሳያል። «ነው» በዐረፍተ ነገሩ መጨረሻ ላይ እንደሚቀመጥ ልብ በሉ። ለሴት እንስሳ ግን «ይህች … ናት» እንላለን።",
      tip: "«ይህ ውሻ ነው» ለማለት «አንድ» የሚለውን ቃል መጨመር አያስፈልግም።",
      examples: [
        {
          am: "ይህ ውሻ ነው።",
          en: "This is a dog.",
          parts: [other("ይህ", "this"), noun("ውሻ", "dog"), verb("ነው", "is")],
        },
        {
          am: "ይህ ዝሆን ነው።",
          en: "This is an elephant.",
          parts: [other("ይህ", "this"), noun("ዝሆን", "elephant"), verb("ነው", "is")],
        },
        {
          am: "ይህች ላም ናት።",
          en: "This is a cow. (a female animal)",
          parts: [other("ይህች", "this (f.)"), noun("ላም", "cow"), verb("ናት", "is (f.)")],
        },
        {
          am: "ይህች ድመት ናት።",
          en: "This is a cat.",
          parts: [other("ይህች", "this (f.)"), noun("ድመት", "cat"), verb("ናት", "is (f.)")],
        },
      ],
    },
    {
      title: "More than one",
      titleAm: "ብዙ ቁጥር",
      formula: "እነዚህ + ብዙ ስም + ናቸው",
      explanation:
        "ስለ ብዙ እንስሳት ለመናገር በስሙ መጨረሻ ላይ «ዎች» ወይም «ኦች» እንጨምራለን (ውሻ → ውሾች)። ከዚያ «ይህ» ወደ «እነዚህ»፣ «ነው» ደግሞ ወደ «ናቸው» ይቀየራል።",
      tip: "ቅጽሎችም ለብዙ ቁጥር ይቀየራሉ፦ ትልቅ → ትላልቅ፣ ትንሽ → ትናንሽ።",
      examples: [
        { am: "ውሾች", en: "dogs (ውሻ → ውሾች)" },
        { am: "ድመቶች", en: "cats (ድመት → ድመቶች)" },
        { am: "ዝሆኖች", en: "elephants (ዝሆን → ዝሆኖች)" },
        {
          am: "እነዚህ ላሞች ናቸው።",
          en: "These are cows.",
          parts: [other("እነዚህ", "these"), noun("ላሞች", "cows"), verb("ናቸው", "are")],
        },
        {
          am: "ትላልቅ ዝሆኖች",
          en: "big elephants",
          parts: [adj("ትላልቅ", "big (many)"), noun("ዝሆኖች", "elephants")],
        },
        {
          am: "ትናንሽ ድመቶች",
          en: "small cats",
          parts: [adj("ትናንሽ", "small (many)"), noun("ድመቶች", "cats")],
        },
      ],
    },
    {
      title: "Saying 'the'",
      titleAm: "ቅጥያዎች",
      explanation:
        "የታወቀን እንስሳ ለመጥራት በስሙ መጨረሻ ላይ ትንሽ ቅጥያ እንጨምራለን፦ ለወንድ «ው»፣ ለሴት «ዋ» ወይም «ቷ»። ስሙ በተነባቢ ፊደል ከጨረሰ ቅጥያው «ኡ» ይሆናል (ዝሆን → ዝሆኑ)።",
      tip: "ቅጥያዎቹን በድምፃቸው ተማሩ — እያንዳንዱን ለመስማት 🔊 ን ንኩና ደግሙት።",
      examples: [
        { am: "ውሻው", en: "the dog (ውሻ + ው)" },
        { am: "ዝሆኑ", en: "the elephant (ዝሆን + ኡ)" },
        { am: "ፈረሱ", en: "the horse (ፈረስ + ኡ)" },
        { am: "ድመቷ", en: "the cat (ድመት + ዋ)" },
        { am: "ላሟ", en: "the cow (ላም + ዋ)" },
        { am: "ዶሮዋ", en: "the hen (ዶሮ + ዋ)" },
        { am: "ውሾቹ", en: "the dogs (ውሾች → ውሾቹ)" },
      ],
    },
    {
      title: "What is the animal like?",
      titleAm: "ስም + ቅጽል + ነው",
      formula: "ስም + ቅጽል + ነው",
      explanation:
        "አንድን እንስሳ በሙሉ ዐረፍተ ነገር ለመግለጽ መጀመሪያ ስሙን፣ ቀጥሎ ቅጽሉን እንናገራለን፤ በመጨረሻም «ነው» እንላለን። ለሴት እንስሳ «ናት»፣ ለብዙ እንስሳት ደግሞ «ናቸው» እንጠቀማለን።",
      tip: "ንጽጽሩን እዩ፦ «ትልቅ ውሻ» ሐረግ ብቻ ነው፤ «ውሻው ትልቅ ነው» ግን ዐረፍተ ነገር ነው።",
      examples: [
        {
          am: "ውሻው ትልቅ ነው።",
          en: "The dog is big.",
          parts: [subj("ውሻው", "the dog"), adj("ትልቅ", "big"), verb("ነው", "is")],
        },
        {
          am: "ዝሆኑ ጠንካራ ነው።",
          en: "The elephant is strong.",
          parts: [subj("ዝሆኑ", "the elephant"), adj("ጠንካራ", "strong"), verb("ነው", "is")],
        },
        {
          am: "ድመቷ ትንሽ ናት።",
          en: "The cat is small.",
          parts: [subj("ድመቷ", "the cat"), adj("ትንሽ", "small"), verb("ናት", "is (f.)")],
        },
        {
          am: "ፈረሱ ፈጣን ነው።",
          en: "The horse is fast.",
          parts: [subj("ፈረሱ", "the horse"), adj("ፈጣን", "fast"), verb("ነው", "is")],
        },
        {
          am: "ላሞቹ ጥሩ ናቸው።",
          en: "The cows are good.",
          parts: [subj("ላሞቹ", "the cows"), adj("ጥሩ", "good"), verb("ናቸው", "are")],
        },
      ],
    },
    {
      title: "What does the animal do?",
      titleAm: "ባለቤት + ግስ",
      formula: "ባለቤት + ግስ",
      explanation:
        "ግስ አንድ ሰው ወይም እንስሳ ምን እንደሚያደርግ ይነግረናል። ሥራውን የሚሠራው ባለቤት ይባላል። በአማርኛ ግሱ ሁልጊዜ በመጨረሻ ይመጣል፤ እንደ ባለቤቱም ይለወጣል፦ ለ«እሱ» በ«ይ» ይጀምርና በ«ል» ይጨርሳል፤ ለ«እሷ» ደግሞ በ«ት» ይጀምርና በ«ች» ይጨርሳል።",
      tip: "ምሳሌ ግሶች፦ ይሮጣል ፣ ይዋኛል ፣ ይተኛል ፣ ይበላል ፣ ይጠጣል ፣ ይጮኃል።",
      examples: [
        {
          am: "ውሻው ይሮጣል።",
          en: "The dog runs.",
          parts: [subj("ውሻው", "the dog"), verb("ይሮጣል", "runs")],
        },
        {
          am: "አሳው ይዋኛል።",
          en: "The fish swims.",
          parts: [subj("አሳው", "the fish"), verb("ይዋኛል", "swims")],
        },
        {
          am: "ውሻው ይጮኃል።",
          en: "The dog barks.",
          parts: [subj("ውሻው", "the dog"), verb("ይጮኃል", "barks")],
        },
        {
          am: "ዶሮዋ ትተኛለች።",
          en: "The hen sleeps.",
          parts: [subj("ዶሮዋ", "the hen"), verb("ትተኛለች", "sleeps (f.)")],
        },
        {
          am: "ላሟ ትበላለች።",
          en: "The cow eats.",
          parts: [subj("ላሟ", "the cow"), verb("ትበላለች", "eats (f.)")],
        },
      ],
    },
    {
      title: "What does the animal act on?",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ባለቤት + ተሳቢ + ግስ",
      explanation:
        "ድርጊቱ የሚደረግበትን ነገር — ተሳቢውን — በባለቤቱና በግሱ መካከል አስቀምጡ። በአማርኛ ቅደም ተከተሉ ባለቤት፣ ተሳቢ፣ ግስ ነው፤ ማለትም «ውሻው አጥንት ይበላል» እንላለን እንጂ «ውሻው ይበላል አጥንት» አንልም።",
      tip: "ቅደም ተከተሉን አስታውሱ፦ ማን → ምን → ምን ያደርጋል። ግሱ ሁልጊዜ መጨረሻ ላይ ይመጣል!",
      examples: [
        {
          am: "ውሻው አጥንት ይበላል።",
          en: "The dog eats a bone.",
          parts: [subj("ውሻው", "the dog"), obj("አጥንት", "a bone"), verb("ይበላል", "eats")],
        },
        {
          am: "ላሟ ሣር ትበላለች።",
          en: "The cow eats grass.",
          parts: [subj("ላሟ", "the cow"), obj("ሣር", "grass"), verb("ትበላለች", "eats (f.)")],
        },
        {
          am: "ፈረሱ ውሃ ይጠጣል።",
          en: "The horse drinks water.",
          parts: [subj("ፈረሱ", "the horse"), obj("ውሃ", "water"), verb("ይጠጣል", "drinks")],
        },
        {
          am: "ድመቷ ወተት ትጠጣለች።",
          en: "The cat drinks milk.",
          parts: [subj("ድመቷ", "the cat"), obj("ወተት", "milk"), verb("ትጠጣለች", "drinks (f.)")],
        },
        {
          am: "ዶሮዋ እህል ትበላለች።",
          en: "The hen eats grain.",
          parts: [subj("ዶሮዋ", "the hen"), obj("እህል", "grain"), verb("ትበላለች", "eats (f.)")],
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "«ምን» ስለ አንድ ነገር ለመጠየቅ የምንጠቀምበት ቃል ነው። ስለ ተሳቢው ለመጠየቅ መልሱ በሚገባበት ቦታ «ምን»ን እናስቀምጣለን። አንድ ነገር ምን እንደሆነ ለመጠየቅ «ምንድን ነው?» እንላለን። «አዎ» ወይም «አይደለም» የሚል መልስ ለሚፈልጉ ጥያቄዎች ደግሞ ልክ እንደ ዐረፍተ ነገር እንናገራለን፤ ድምፃችንን ከፍ እናደርጋለን፤ መጨረሻ ላይም «?» እንጽፋለን።",
      examples: [
        {
          am: "ይህ ምንድን ነው?",
          en: "What is this?",
          parts: [other("ይህ", "this"), other("ምንድን", "what"), verb("ነው", "is")],
        },
        { am: "ይህ ውሻ ነው።", en: "(Answer) This is a dog." },
        {
          am: "ውሻው ምን ይበላል?",
          en: "What does the dog eat?",
          parts: [subj("ውሻው", "the dog"), other("ምን", "what"), verb("ይበላል", "eats")],
        },
        { am: "አጥንት ይበላል።", en: "(Answer) It eats a bone." },
        { am: "ምን ይዋኛል?", en: "What swims?" },
        { am: "አሳው ይዋኛል።", en: "(Answer) The fish swims." },
        { am: "ዝሆኑ ትልቅ ነው?", en: "Is the elephant big?" },
        { am: "አዎ፣ ትልቅ ነው።", en: "(Answer) Yes, it is big." },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አሉታዊ አረፍተ ነገር",
      explanation:
        "«ነው»ን ለመካድ «አይደለም» እንላለን (ለሴት «አይደለችም»፣ ለብዙዎች «አይደሉም»)። አንድ ድርጊት እንደማይደረግ ለመናገር ደግሞ ግሱን በ«አይ» እንጀምርና በ«ም» እንጨርሰዋለን፦ ይሮጣል → አይሮጥም። ለሴት «አት… ም» ይሆናል፦ ትዋኛለች → አትዋኝም።",
      examples: [
        {
          am: "ይህ ውሻ አይደለም።",
          en: "This is not a dog.",
          parts: [other("ይህ", "this"), noun("ውሻ", "dog"), verb("አይደለም", "is not")],
        },
        {
          am: "ዝሆኑ ትንሽ አይደለም።",
          en: "The elephant is not small.",
          parts: [subj("ዝሆኑ", "the elephant"), adj("ትንሽ", "small"), verb("አይደለም", "is not")],
        },
        {
          am: "አሳው አይሮጥም።",
          en: "The fish does not run.",
          parts: [subj("አሳው", "the fish"), verb("አይሮጥም", "does not run")],
        },
        {
          am: "ዶሮዋ አትዋኝም።",
          en: "The hen does not swim.",
          parts: [subj("ዶሮዋ", "the hen"), verb("አትዋኝም", "does not swim (f.)")],
        },
      ],
    },
    {
      title: "Yesterday",
      titleAm: "ያለፈ ጊዜ",
      explanation:
        "ቀደም ብለው ለተከናወኑ ነገሮች ግሱ ይለወጣል፦ ይበላል → በላ። «ትናንት» የሚለውን የጊዜ ቃል እንጨምራለን። ባለቤቱ ሴት ከሆነች ግሱ በ«ች» ይጨርሳል።",
      tip: "ዛሬ ማለት የአሁኑ ቀን ነው፤ ትናንት ደግሞ ያለፈው ቀን ነው።",
      examples: [
        {
          am: "ውሻው ትናንት አጥንት በላ።",
          en: "The dog ate a bone yesterday.",
          parts: [
            subj("ውሻው", "the dog"),
            other("ትናንት", "yesterday"),
            obj("አጥንት", "a bone"),
            verb("በላ", "ate"),
          ],
        },
        {
          am: "ድመቷ ትናንት ወተት ጠጣች።",
          en: "The cat drank milk yesterday.",
          parts: [
            subj("ድመቷ", "the cat"),
            other("ትናንት", "yesterday"),
            obj("ወተት", "milk"),
            verb("ጠጣች", "drank (f.)"),
          ],
        },
        {
          am: "ፈረሱ ትናንት ሮጠ።",
          en: "The horse ran yesterday.",
          parts: [subj("ፈረሱ", "the horse"), other("ትናንት", "yesterday"), verb("ሮጠ", "ran")],
        },
        {
          am: "አሳው ትናንት ዋኘ።",
          en: "The fish swam yesterday.",
          parts: [subj("አሳው", "the fish"), other("ትናንት", "yesterday"), verb("ዋኘ", "swam")],
        },
      ],
    },
    {
      title: "Joining ideas",
      titleAm: "ማያያዣ ቃላት",
      explanation:
        "«እና» ሁለት ነገሮችን ያገናኛል፤ «ግን» ተቃራኒ ሐሳብን ያሳያል፤ «ወይም» ደግሞ ምርጫን ያሳያል። «ና» ቅጥያም ሁለት ስሞችን ያገናኛል፦ ውሻውና ድመቷ። ነጠላ ሰረዝ «፣» ሲሆን ድርብ ሰረዝ ደግሞ «፤» ነው።",
      examples: [
        {
          am: "ዝሆኑ ትልቅ እና ጠንካራ ነው።",
          en: "The elephant is big and strong.",
          parts: [
            subj("ዝሆኑ", "the elephant"),
            adj("ትልቅ", "big"),
            other("እና", "and"),
            adj("ጠንካራ", "strong"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "ዝሆኑ ትልቅ ነው፣ ግን ቀርፋፋ ነው።",
          en: "The elephant is big, but slow.",
        },
        {
          am: "ውሻውና ድመቷ ይሮጣሉ።",
          en: "The dog and the cat run.",
          parts: [subj("ውሻውና ድመቷ", "the dog and the cat"), verb("ይሮጣሉ", "run")],
        },
        {
          am: "ድመቷ ወተት ትጠጣለች፤ ውሻው ግን አጥንት ይበላል።",
          en: "The cat drinks milk; but the dog eats a bone.",
        },
      ],
    },
    {
      title: "Put it together: a paragraph",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "አንቀጽ ስለ አንድ ሐሳብ የሚናገሩ ዐረፍተ ነገሮች ስብስብ ነው። እነዚህን ሁለት አንቀጾች አንብቡ። እያንዳንዱ ዐረፍተ ነገር ከቀዳሚው ላይ እንዴት እንደሚጨምር ልብ በሉ — መጀመሪያ ምን እንደሆነ፣ ቀጥሎ ምን እንደሚመስል፣ በመጨረሻም ምን እንደሚያደርግ።",
      tip: "ባለቤቱ ግልጽ ሲሆን አማርኛ ብዙ ጊዜ ይተወዋል፦ «ሣር ይበላል።» ማለት «እሱ ሣር ይበላል።» ማለት ነው።",
      examples: [
        { am: "ይህ ዝሆን ነው።", en: "(1) This is an elephant." },
        { am: "ዝሆኑ ትልቅ እና ጠንካራ ነው።", en: "(2) The elephant is big and strong." },
        { am: "ሣር ይበላል።", en: "(3) It eats grass." },
        { am: "ውሃም ይጠጣል።", en: "(4) It also drinks water." },
        { am: "ይህች ላም ናት።", en: "(1) This is a cow." },
        { am: "ላሟ ጥሩ ናት።", en: "(2) The cow is good." },
        { am: "ሣር ትበላለች።", en: "(3) She eats grass." },
        { am: "ወተትም ትሰጣለች።", en: "(4) She also gives milk." },
      ],
    },
  ],
  exercises: [
    fill("This is a dog.", "ይህ ___ ነው።", "ውሻ", ["ውሻ", "ይሮጣል", "እና", "ትናንት"]),
    fill("a big elephant", "___ ዝሆን", "ትልቅ", ["ትልቅ", "ነው", "ይበላል", "እና"]),
    order("a fast horse", "ፈጣን ፈረስ"),
    order("This is a dog.", "ይህ ውሻ ነው።"),
    fill("These are cats.", "እነዚህ ___ ናቸው።", "ድመቶች", ["ድመቶች", "ድመት", "ድመቷ", "ይሮጣል"]),
    fill("The elephant is big.", "ዝሆኑ ትልቅ ___።", "ነው", ["ነው", "ናት", "ናቸው", "አለ"]),
    order("The cat is small.", "ድመቷ ትንሽ ናት።", { extraTiles: ["ነው"] }),
    fill("The cow eats grass.", "ላሟ ሣር ___።", "ትበላለች", ["ትበላለች", "ይበላል", "በላ", "ይጠጣል"]),
    order("The dog eats a bone.", "ውሻው አጥንት ይበላል።"),
    order("The horse drinks water.", "ፈረሱ ውሃ ይጠጣል።"),
    fill("The fish does not run.", "አሳው ___።", "አይሮጥም", ["አይሮጥም", "ይሮጣል", "አይደለም", "ሮጠ"]),
    order("What does the dog eat?", "ውሻው ምን ይበላል?"),
    fill("The cat drank milk yesterday.", "ድመቷ ትናንት ወተት ___።", "ጠጣች", ["ጠጣች", "ትጠጣለች", "ጠጣ", "ጠጡ"]),
    order("The elephant is big and strong.", "ዝሆኑ ትልቅ እና ጠንካራ ነው።", {
      alsoAccept: ["ዝሆኑ ጠንካራ እና ትልቅ ነው።"],
    }),
  ],
};
