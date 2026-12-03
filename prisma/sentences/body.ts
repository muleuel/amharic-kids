import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const BODY: SentenceLessonEntry = {
  slug: "body",
  title: "Body",
  titleAm: "የሰውነት ክፍል",
  steps: [
    {
      title: "Meet the body words",
      titleAm: "የሰውነት ክፍሎች",
      explanation:
        "These nouns (ስም) name parts of the body. Tap 🔊 to hear each one. In this lesson we learn to say 'my eye', 'I see with my eyes', 'my head hurts' and how to give simple commands.",
      examples: [
        { am: "ራስ", en: "head 🗣️" },
        { am: "አይን", en: "eye 👁️" },
        { am: "አፍ", en: "mouth 👄" },
        { am: "እጅ", en: "hand ✋" },
        { am: "እግር", en: "foot 🦶" },
        { am: "ጆሮ", en: "ear 👂" },
        { am: "አፍንጫ", en: "nose 👃" },
        { am: "ጸጉር", en: "hair 💇" },
      ],
    },
    {
      title: "My, your, his, her",
      titleAm: "የባለቤትነት ቅጥያዎች",
      explanation:
        "To talk about YOUR body, attach a small ending to the noun: -ዬ / -ኤ = my, -ህ = your (to a boy), -ሽ = your (to a girl), -ው = his, -ዋ = her. So አይን (eye) becomes አይኔ (my eye), አይንህ (your eye), አይንሽ, አይኑ (his eye), አይኗ (her eye).",
      examples: [
        { am: "ራሴ", en: "my head" },
        { am: "አይኔ", en: "my eye" },
        { am: "አፌ", en: "my mouth" },
        { am: "እጄ", en: "my hand" },
        { am: "እግሬ", en: "my foot" },
        { am: "ጆሮዬ", en: "my ear" },
        { am: "አፍንጫዬ", en: "my nose" },
        { am: "ጸጉሬ", en: "my hair" },
        { am: "እጅህ", en: "your hand (to a boy)" },
        { am: "እጅሽ", en: "your hand (to a girl)" },
      ],
    },
    {
      title: "Describing body parts",
      titleAm: "ቅጽል + ስም",
      formula: "ስም + ቅጽል + ነው",
      explanation:
        "Describing words go before the noun in a phrase (ረጅም ጸጉር = long hair). In a sentence, say the noun first, the describing word second and ነው last. For 'many' parts add -ች / -ዎች: አይን → አይኖች (eyes), እጅ → እጆች (hands), ጆሮ → ጆሮዎች (ears).",
      tip: "ረጅም = long / tall · አጭር = short · ጥቁር = black · ንጹህ = clean · ቆሻሻ = dirty.",
      examples: [
        {
          am: "ረጅም ጸጉር",
          en: "long hair",
          parts: [adj("ረጅም", "long"), noun("ጸጉር", "hair")],
        },
        {
          am: "ትልቅ አይን",
          en: "a big eye",
          parts: [adj("ትልቅ", "big"), noun("አይን", "eye")],
        },
        {
          am: "ጸጉሬ ረጅም ነው።",
          en: "My hair is long.",
          parts: [subj("ጸጉሬ", "my hair"), adj("ረጅም", "long"), verb("ነው", "is")],
        },
        {
          am: "ጸጉሬ ጥቁር ነው።",
          en: "My hair is black.",
          parts: [subj("ጸጉሬ", "my hair"), adj("ጥቁር", "black"), verb("ነው", "is")],
        },
        {
          am: "አፍንጫዬ ትንሽ ነው።",
          en: "My nose is small.",
          parts: [subj("አፍንጫዬ", "my nose"), adj("ትንሽ", "small"), verb("ነው", "is")],
        },
        {
          am: "እጆቼ ንጹህ ናቸው።",
          en: "My hands are clean.",
          parts: [subj("እጆቼ", "my hands"), adj("ንጹህ", "clean"), verb("ናቸው", "are")],
        },
      ],
    },
    {
      title: "I have…",
      titleAm: "አለኝ ፣ አሉኝ",
      formula: "ቁጥር + ስም + አሉኝ",
      explanation:
        "To say what you have, use አለኝ for ONE thing and አሉኝ for MORE than one. Put the number first: አንድ (one), ሁለት (two).",
      examples: [
        {
          am: "ሁለት አይኖች አሉኝ።",
          en: "I have two eyes.",
          parts: [obj("ሁለት አይኖች", "two eyes"), verb("አሉኝ", "I have")],
        },
        {
          am: "ሁለት ጆሮዎች አሉኝ።",
          en: "I have two ears.",
          parts: [obj("ሁለት ጆሮዎች", "two ears"), verb("አሉኝ", "I have")],
        },
        {
          am: "አንድ አፍንጫ አለኝ።",
          en: "I have one nose.",
          parts: [obj("አንድ አፍንጫ", "one nose"), verb("አለኝ", "I have")],
        },
        {
          am: "ሁለት እጆች እና ሁለት እግሮች አሉኝ።",
          en: "I have two hands and two feet.",
        },
      ],
    },
    {
      title: "Using the body: በ… (with)",
      titleAm: "በ + የሰውነት ክፍል",
      formula: "በ + የሰውነት ክፍል + ግስ",
      explanation:
        "The little word በ attached to the FRONT of a noun means 'with' or 'by means of'. It tells us which body part does the job: በአይኔ (with my eye), በጆሮዬ (with my ear). The verb is still last.",
      examples: [
        {
          am: "በአይኔ አያለሁ።",
          en: "I see with my eyes.",
          parts: [other("በአይኔ", "with my eye"), verb("አያለሁ", "I see")],
        },
        {
          am: "በጆሮዬ እሰማለሁ።",
          en: "I hear with my ears.",
          parts: [other("በጆሮዬ", "with my ear"), verb("እሰማለሁ", "I hear")],
        },
        {
          am: "በአፌ እናገራለሁ።",
          en: "I speak with my mouth.",
          parts: [other("በአፌ", "with my mouth"), verb("እናገራለሁ", "I speak")],
        },
        {
          am: "በእጄ እጽፋለሁ።",
          en: "I write with my hand.",
          parts: [other("በእጄ", "with my hand"), verb("እጽፋለሁ", "I write")],
        },
        {
          am: "በእግሬ እሄዳለሁ።",
          en: "I walk (go on foot).",
          parts: [other("በእግሬ", "with my foot"), verb("እሄዳለሁ", "I go")],
        },
        {
          am: "በአፍንጫዬ እተነፍሳለሁ።",
          en: "I breathe with my nose.",
          parts: [other("በአፍንጫዬ", "with my nose"), verb("እተነፍሳለሁ", "I breathe")],
        },
      ],
    },
    {
      title: "What does the body part do?",
      titleAm: "ባለቤት + ግስ",
      formula: "ባለቤት + ግስ",
      explanation:
        "A body part can be the subject of a sentence. For 'he / it' the verb starts with ይ- and ends with -ል.",
      examples: [
        {
          am: "አይኔ ያያል።",
          en: "My eye sees.",
          parts: [subj("አይኔ", "my eye"), verb("ያያል", "sees")],
        },
        {
          am: "ጆሮዬ ይሰማል።",
          en: "My ear hears.",
          parts: [subj("ጆሮዬ", "my ear"), verb("ይሰማል", "hears")],
        },
        {
          am: "አፌ ይናገራል።",
          en: "My mouth speaks.",
          parts: [subj("አፌ", "my mouth"), verb("ይናገራል", "speaks")],
        },
        {
          am: "እጄ ይጽፋል።",
          en: "My hand writes.",
          parts: [subj("እጄ", "my hand"), verb("ይጽፋል", "writes")],
        },
      ],
    },
    {
      title: "What I did to my body: the object ending -ን",
      titleAm: "ተሳቢ + ግስ",
      formula: "ባለቤት(ን) + ግስ",
      explanation:
        "When we do something to a body part that belongs to a known person, we add the object ending -ን: እጄን (my hand). The verb says 'I did' with an ending -ሁ or -ኩ: ታጠብኩ (I washed), አነሳሁ (I raised).",
      examples: [
        {
          am: "እጄን ታጠብኩ።",
          en: "I washed my hands.",
          parts: [obj("እጄን", "my hand"), verb("ታጠብኩ", "I washed")],
        },
        {
          am: "ጸጉሬን አበጠርኩ።",
          en: "I combed my hair.",
          parts: [obj("ጸጉሬን", "my hair"), verb("አበጠርኩ", "I combed")],
        },
        {
          am: "አይኔን ጨፈንኩ።",
          en: "I closed my eyes.",
          parts: [obj("አይኔን", "my eye"), verb("ጨፈንኩ", "I closed")],
        },
        {
          am: "አፌን ከፈትኩ።",
          en: "I opened my mouth.",
          parts: [obj("አፌን", "my mouth"), verb("ከፈትኩ", "I opened")],
        },
        {
          am: "እጄን አነሳሁ።",
          en: "I raised my hand.",
          parts: [obj("እጄን", "my hand"), verb("አነሳሁ", "I raised")],
        },
      ],
    },
    {
      title: "Giving commands",
      titleAm: "ትእዛዝ",
      explanation:
        "A command (ትእዛዝ) is a short sentence with the object ending -ን and the verb in its command form. The command changes for who you are talking to: a boy, a girl, or many people.",
      tip: "አንሳ (boy) · አንሺ (girl) · አንሱ (many) — all mean 'raise'. ታጠብ (boy) · ታጠቢ (girl) = 'wash'.",
      examples: [
        {
          am: "እጅህን አንሳ።",
          en: "Raise your hand. (to a boy)",
          parts: [obj("እጅህን", "your hand"), verb("አንሳ", "raise")],
        },
        {
          am: "እጅሽን አንሺ።",
          en: "Raise your hand. (to a girl)",
          parts: [obj("እጅሽን", "your hand"), verb("አንሺ", "raise")],
        },
        {
          am: "እጃችሁን አንሱ።",
          en: "Raise your hands. (to many)",
          parts: [obj("እጃችሁን", "your hands"), verb("አንሱ", "raise")],
        },
        { am: "አይንህን ጨፍን።", en: "Close your eyes. (to a boy)" },
        { am: "አፍህን ክፈት።", en: "Open your mouth. (to a boy)" },
        { am: "እጅህን ታጠብ።", en: "Wash your hands. (to a boy)" },
        { am: "አይንሽን ጨፍኚ።", en: "Close your eyes. (to a girl)" },
      ],
    },
    {
      title: "When something hurts",
      titleAm: "ያመኛል",
      formula: "የሰውነት ክፍል + ያመኛል",
      explanation:
        "Amharic says 'my head hurts me': the body part is the subject, and the verb ያመኛል already contains the word 'me' (-ኝ). To ask a boy what hurts, say ምኑ ያምሃል? ('what hurts you?').",
      examples: [
        {
          am: "ራሴ ያመኛል።",
          en: "My head hurts.",
          parts: [subj("ራሴ", "my head"), verb("ያመኛል", "hurts me")],
        },
        {
          am: "ጆሮዬ ያመኛል።",
          en: "My ear hurts.",
          parts: [subj("ጆሮዬ", "my ear"), verb("ያመኛል", "hurts me")],
        },
        {
          am: "እግሬ ያመኛል።",
          en: "My foot hurts.",
          parts: [subj("እግሬ", "my foot"), verb("ያመኛል", "hurts me")],
        },
        { am: "ምኑ ያምሃል?", en: "What hurts you? (to a boy)" },
        {
          am: "አይኔ አያመኝም።",
          en: "My eye does not hurt.",
          parts: [subj("አይኔ", "my eye"), verb("አያመኝም", "does not hurt me")],
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "ስንት means 'how many' and ምን means 'what'. To ask 'with what?' put በ in front of ምን: በምን. Then answer with the matching body part.",
      examples: [
        { am: "ስንት አይኖች አሉህ?", en: "How many eyes do you have? (to a boy)" },
        { am: "ሁለት አይኖች አሉኝ።", en: "(Answer) I have two eyes." },
        { am: "በምን ታያለህ?", en: "What do you see with? (to a boy)" },
        { am: "በአይኔ አያለሁ።", en: "(Answer) I see with my eyes." },
        { am: "በምን ትሰማለህ?", en: "What do you hear with? (to a boy)" },
        { am: "በጆሮዬ እሰማለሁ።", en: "(Answer) I hear with my ears." },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አሉታዊ አረፍተ ነገር",
      explanation:
        "'I do not …' is made with አል- … -ም at the front and end of the verb: አያለሁ → አላይም (I do not see), እሰማለሁ → አልሰማም (I do not hear). It is fun to say what you do NOT do with a body part — then say what you DO!",
      examples: [
        {
          am: "ጸጉሬ አጭር አይደለም።",
          en: "My hair is not short.",
          parts: [subj("ጸጉሬ", "my hair"), adj("አጭር", "short"), verb("አይደለም", "is not")],
        },
        {
          am: "እጄ ቆሻሻ አይደለም።",
          en: "My hand is not dirty.",
          parts: [subj("እጄ", "my hand"), adj("ቆሻሻ", "dirty"), verb("አይደለም", "is not")],
        },
        {
          am: "በጆሮዬ አላይም።",
          en: "I do not see with my ears.",
          parts: [other("በጆሮዬ", "with my ear"), verb("አላይም", "I do not see")],
        },
        {
          am: "በአፌ አልሰማም።",
          en: "I do not hear with my mouth.",
          parts: [other("በአፌ", "with my mouth"), verb("አልሰማም", "I do not hear")],
        },
        {
          am: "በጆሮዬ አላይም፣ በአይኔ አያለሁ።",
          en: "I do not see with my ear, I see with my eye.",
        },
      ],
    },
    {
      title: "Joining ideas",
      titleAm: "ማያያዣ ቃላት",
      explanation:
        "The ending -ና joins two body parts: አይኔና ጆሮዬ (my eye and my ear). The ending -ም at the end of a word means 'also'. A semicolon ፤ joins two sentences that go together.",
      examples: [
        {
          am: "አይኔና ጆሮዬ ጤናማ ናቸው።",
          en: "My eyes and my ears are healthy.",
          parts: [subj("አይኔና ጆሮዬ", "my eyes and my ears"), adj("ጤናማ", "healthy"), verb("ናቸው", "are")],
        },
        {
          am: "በእጄ እጽፋለሁ፤ በእግሬም እሮጣለሁ።",
          en: "I write with my hand; I also run with my feet.",
        },
      ],
    },
    {
      title: "Put it together: my body",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "Here is a short paragraph about the body. Each pair of sentences says WHAT I have, then what I DO with it. Try writing your own about your hands and feet!",
      examples: [
        { am: "ሁለት አይኖች አሉኝ።", en: "(1) I have two eyes." },
        { am: "በአይኔ አያለሁ።", en: "(2) I see with my eyes." },
        { am: "ሁለት ጆሮዎች አሉኝ።", en: "(3) I have two ears." },
        { am: "በጆሮዬ እሰማለሁ።", en: "(4) I hear with my ears." },
        { am: "አንድ አፍ አለኝ።", en: "(5) I have one mouth." },
        { am: "በአፌ እናገራለሁ።", en: "(6) I speak with my mouth." },
      ],
    },
  ],
  exercises: [
    fill("My hair is black.", "___ ጥቁር ነው።", "ጸጉሬ", ["ጸጉሬ", "ጸጉሩ", "ጸጉርሽ", "ጸጉራቸው"]),
    fill("I hear with my ears.", "በ___ እሰማለሁ።", "ጆሮዬ", ["ጆሮዬ", "አይኔ", "አፌ", "እግሬ"]),
    fill("I see with my eyes.", "በአይኔ ___።", "አያለሁ", ["አያለሁ", "እሰማለሁ", "እናገራለሁ", "እጽፋለሁ"]),
    order("long hair", "ረጅም ጸጉር"),
    order("My hair is long.", "ጸጉሬ ረጅም ነው።"),
    fill("I have two eyes.", "ሁለት አይኖች ___።", "አሉኝ", ["አሉኝ", "አለኝ", "አሉት", "አላት"]),
    order("I speak with my mouth.", "በአፌ እናገራለሁ።"),
    order("I write with my hand.", "በእጄ እጽፋለሁ።"),
    fill("I washed my hands.", "___ ታጠብኩ።", "እጄን", ["እጄን", "እጄ", "እጁ", "እጅህ"]),
    order("My head hurts.", "ራሴ ያመኛል።"),
    fill("Raise your hand. (to a boy)", "እጅህን ___።", "አንሳ", ["አንሳ", "አንሺ", "አነሳሁ", "ያነሳል"]),
    order("Close your eyes. (to a boy)", "አይንህን ጨፍን።"),
    fill("I do not see with my ears.", "በጆሮዬ ___።", "አላይም", ["አላይም", "አያለሁ", "አያይም", "አልሰማም"]),
    order("How many eyes do you have? (to a boy)", "ስንት አይኖች አሉህ?"),
    order("My ear hears.", "ጆሮዬ ይሰማል።"),
  ],
};
