import type { SentenceLessonEntry } from "./types";
import { fill, noun, obj, order, other, subj, verb } from "./helpers";

export const FAMILY: SentenceLessonEntry = {
  slug: "family",
  title: "Family",
  titleAm: "ቤተሰብ",
  steps: [
    {
      title: "Meet the family words",
      titleAm: "የቤተሰብ ስሞች",
      explanation:
        "እነዚህ ስሞች የቤተሰብ አባላትን ይጠራሉ። እያንዳንዱን ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት «እናቴ»፣ «ወንድምህ»፣ «እህት አለኝ» እንዴት እንደምንል እንማራለን፤ ስለ ቤተሰብም ሙሉ ዐረፍተ ነገሮችን እንሠራለን።",
      examples: [
        { am: "እናት", en: "mother 👩" },
        { am: "አባት", en: "father 👨" },
        { am: "እህት", en: "sister 👧" },
        { am: "ወንድም", en: "brother 👦" },
        { am: "አያት", en: "grandparent 👴" },
        { am: "ልጅ", en: "child 🧒" },
        { am: "ቤተሰብ", en: "family 👪" },
        { am: "ሕፃን", en: "baby 👶" },
      ],
    },
    {
      title: "My, your, his, her",
      titleAm: "የባለቤትነት ቅጥያዎች",
      explanation:
        "ስለ ራሳችን፣ ስለ ሌላ ሰውና ስለ እሱ ወይም እሷ ለመናገር ከስሙ ጋር ትንሽ ቅጥያ እንጨምራለን፦ እናት → እናቴ (የእኔ)፣ እናትህ (የአንተ — ለወንድ)፣ እናትሽ (የአንቺ — ለሴት)፣ እናቱ (የእሱ)፣ እናቷ (የእሷ)፣ እናታችን (የእኛ)።",
      tip: "ቅጥያዎቹ፦ «ዬ/ኤ» = የእኔ · «ህ» = የአንተ · «ሽ» = የአንቺ · «ው» = የእሱ · «ዋ» = የእሷ · «ችን» = የእኛ።",
      examples: [
        { am: "እናቴ", en: "my mother" },
        { am: "አባትህ", en: "your father (to a boy)" },
        { am: "እህትሽ", en: "your sister (to a girl)" },
        { am: "ወንድሙ", en: "his brother" },
        { am: "ወንድሟ", en: "her brother" },
        { am: "ቤተሰባችን", en: "our family" },
      ],
    },
    {
      title: "Who is who? Pronouns and 'to be'",
      titleAm: "እኔ ፣ አንተ ፣ እሱ…",
      explanation:
        "ተውላጠ ስም በስም ምትክ ይገባል፦ እኔ፣ አንተ (ለወንድ)፣ አንቺ (ለሴት)፣ እሱ፣ እሷ፣ እኛ፣ እነሱ። «መሆን»ን የሚያሳየው ቃልም ከእያንዳንዳቸው ጋር ይለወጣል፤ ሁልጊዜም በዐረፍተ ነገሩ መጨረሻ ላይ ይቀመጣል።",
      tip: "ነኝ (እኔ) · ነህ (አንተ) · ነሽ (አንቺ) · ነው (እሱ) · ናት (እሷ) · ነን (እኛ) · ናቸው (እነሱ)።",
      examples: [
        {
          am: "እኔ ተማሪ ነኝ።",
          en: "I am a student.",
          parts: [subj("እኔ", "I"), noun("ተማሪ", "student"), verb("ነኝ", "am")],
        },
        {
          am: "አንተ ተማሪ ነህ።",
          en: "You are a student. (to a boy)",
          parts: [subj("አንተ", "you (boy)"), noun("ተማሪ", "student"), verb("ነህ", "are")],
        },
        {
          am: "አንቺ ተማሪ ነሽ።",
          en: "You are a student. (to a girl)",
          parts: [subj("አንቺ", "you (girl)"), noun("ተማሪ", "student"), verb("ነሽ", "are")],
        },
        {
          am: "እሱ ተማሪ ነው።",
          en: "He is a student.",
          parts: [subj("እሱ", "he"), noun("ተማሪ", "student"), verb("ነው", "is")],
        },
        {
          am: "እሷ ተማሪ ናት።",
          en: "She is a student.",
          parts: [subj("እሷ", "she"), noun("ተማሪ", "student"), verb("ናት", "is")],
        },
        {
          am: "እኛ ተማሪዎች ነን።",
          en: "We are students.",
          parts: [subj("እኛ", "we"), noun("ተማሪዎች", "students"), verb("ነን", "are")],
        },
        {
          am: "እነሱ ተማሪዎች ናቸው።",
          en: "They are students.",
          parts: [subj("እነሱ", "they"), noun("ተማሪዎች", "students"), verb("ናቸው", "are")],
        },
      ],
    },
    {
      title: "Introducing people",
      titleAm: "ማስተዋወቅ",
      formula: "ይህ + የባለቤትነት ስም + ነው",
      explanation:
        "አሁን ቅጥያዎቹን ከ«ነው» / «ናት» ጋር በማጣመር ሰዎችን እናስተዋውቃለን። ለወንድ «ይህ … ነው»፣ ለሴት ደግሞ «ይህች … ናት» እንላለን። ስማችንን ለመናገር «ስሜ … ነው» እንላለን።",
      examples: [
        {
          am: "ስሜ ሳራ ነው።",
          en: "My name is Sara.",
          parts: [subj("ስሜ", "my name"), noun("ሳራ", "Sara"), verb("ነው", "is")],
        },
        {
          am: "ይህ አባቴ ነው።",
          en: "This is my father.",
          parts: [other("ይህ", "this"), noun("አባቴ", "my father"), verb("ነው", "is")],
        },
        {
          am: "ይህች እናቴ ናት።",
          en: "This is my mother.",
          parts: [other("ይህች", "this (f.)"), noun("እናቴ", "my mother"), verb("ናት", "is")],
        },
        {
          am: "እሱ ወንድሜ ነው።",
          en: "He is my brother.",
          parts: [subj("እሱ", "he"), noun("ወንድሜ", "my brother"), verb("ነው", "is")],
        },
        {
          am: "እሷ እህቴ ናት።",
          en: "She is my sister.",
          parts: [subj("እሷ", "she"), noun("እህቴ", "my sister"), verb("ናት", "is")],
        },
      ],
    },
    {
      title: "I have…",
      titleAm: "አለኝ",
      formula: "ስም + አለኝ",
      explanation:
        "«አለ» የሚለው ቃል ከቅጥያ ጋር ሲጣመር ማን እንዳለው ያሳያል፦ አለኝ (እኔ)፣ አለህ (ለወንድ)፣ አለሽ (ለሴት)፣ አለው (እሱ)፣ አላት (እሷ)፣ አለን (እኛ)፣ አላቸው (እነሱ)። ነገሮቹ ብዙ ሲሆኑ «አሉ…» እንላለን፦ አሉኝ።",
      tip: "የሌለንን ነገር ለመናገር «የለኝም» እንላለን፦ ወንድም የለኝም።",
      examples: [
        {
          am: "ወንድም አለኝ።",
          en: "I have a brother.",
          parts: [obj("ወንድም", "a brother"), verb("አለኝ", "I have")],
        },
        {
          am: "እህት አለህ?",
          en: "Do you have a sister? (to a boy)",
          parts: [obj("እህት", "a sister"), verb("አለህ", "you have")],
        },
        {
          am: "አንድ ወንድም እና ሁለት እህቶች አሉኝ።",
          en: "I have one brother and two sisters.",
        },
        {
          am: "ዳዊት ወንድም አለው።",
          en: "Dawit has a brother.",
          parts: [subj("ዳዊት", "Dawit"), obj("ወንድም", "a brother"), verb("አለው", "he has")],
        },
        {
          am: "ሳራ እህት አላት።",
          en: "Sara has a sister.",
          parts: [subj("ሳራ", "Sara"), obj("እህት", "a sister"), verb("አላት", "she has")],
        },
        { am: "ወንድም የለኝም።", en: "I do not have a brother." },
      ],
    },
    {
      title: "What does the family member do?",
      titleAm: "ባለቤት + ግስ",
      formula: "ባለቤት + ግስ",
      explanation:
        "ግስ አንድ ሰው ምን እንደሚያደርግ ይነግረናል፤ በዐረፍተ ነገሩ መጨረሻ ላይ ይመጣል። ለ«እሱ» ግሱ በ«ይ» ይጀምርና በ«ል» ይጨርሳል፤ ለ«እሷ» ደግሞ በ«ት» ይጀምርና በ«ች» ይጨርሳል።",
      tip: "ምሳሌ ግሶች፦ ይተኛል ፣ ይስቃል ፣ ያለቅሳል ፣ ትጫወታለች።",
      examples: [
        {
          am: "ወንድሜ ይተኛል።",
          en: "My brother sleeps.",
          parts: [subj("ወንድሜ", "my brother"), verb("ይተኛል", "sleeps")],
        },
        {
          am: "እህቴ ትጫወታለች።",
          en: "My sister plays.",
          parts: [subj("እህቴ", "my sister"), verb("ትጫወታለች", "plays (f.)")],
        },
        {
          am: "ሕፃኑ ያለቅሳል።",
          en: "The baby cries.",
          parts: [subj("ሕፃኑ", "the baby"), verb("ያለቅሳል", "cries")],
        },
        {
          am: "ልጁ ይስቃል።",
          en: "The child laughs.",
          parts: [subj("ልጁ", "the child"), verb("ይስቃል", "laughs")],
        },
        {
          am: "ሕፃኗ ትስቃለች።",
          en: "The baby girl laughs.",
          parts: [subj("ሕፃኗ", "the baby girl"), verb("ትስቃለች", "laughs (f.)")],
        },
      ],
    },
    {
      title: "Marking the object with -ን",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ባለቤት + ተሳቢ(ን) + ግስ",
      explanation:
        "ተሳቢው የታወቀ ሰው ወይም ነገር ሲሆን — ለምሳሌ «ወንድሜ» — የ«ን» ቅጥያ እንጨምርበታለን። ንጽጽሩን እዩ፦ «ውሃ እጠጣለሁ» (ማንኛውም ውሃ፣ ቅጥያ የለውም) እና «ወንድሜን እወዳለሁ» (የተወሰነ ሰው ስለሆነ «ን» አለው)።",
      tip: "መመሪያው፦ ስም፣ «የእኔ…» ወይም የታወቀ ነገር ከሆነ «ን» ይጨመርበታል፤ ያልታወቀ ተራ ነገር ከሆነ ቅጥያ አያስፈልግም።",
      examples: [
        {
          am: "ወንድሜን እወዳለሁ።",
          en: "I love my brother.",
          parts: [obj("ወንድሜን", "my brother"), verb("እወዳለሁ", "I love")],
        },
        {
          am: "እናቴን እወዳለሁ።",
          en: "I love my mother.",
          parts: [obj("እናቴን", "my mother"), verb("እወዳለሁ", "I love")],
        },
        {
          am: "እህቴን እረዳለሁ።",
          en: "I help my sister.",
          parts: [obj("እህቴን", "my sister"), verb("እረዳለሁ", "I help")],
        },
        {
          am: "እናቴ ምግብ ትሠራለች።",
          en: "My mother cooks food.",
          parts: [subj("እናቴ", "my mother"), obj("ምግብ", "food"), verb("ትሠራለች", "cooks (f.)")],
        },
        {
          am: "ወንድሜ መጽሐፍ ያነባል።",
          en: "My brother reads a book.",
          parts: [subj("ወንድሜ", "my brother"), obj("መጽሐፍ", "a book"), verb("ያነባል", "reads")],
        },
        {
          am: "እህቴ ዘፈን ትዘፍናለች።",
          en: "My sister sings a song.",
          parts: [subj("እህቴ", "my sister"), obj("ዘፈን", "a song"), verb("ትዘፍናለች", "sings (f.)")],
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "«ማን» ስለ ሰው ለመጠየቅ፣ «ስንት» ስለ ብዛት ለመጠየቅ፣ «ምን» ደግሞ ስለ ነገር ለመጠየቅ ይጠቅማል። ስም ለመጠየቅ «ስምህ ማን ይባላል?» እንላለን፤ ለሴት ደግሞ «ስምሽ ማን ይባላል?» ይሆናል።",
      examples: [
        {
          am: "ይህ ማን ነው?",
          en: "Who is this?",
          parts: [other("ይህ", "this"), other("ማን", "who"), verb("ነው", "is")],
        },
        { am: "ይህ አባቴ ነው።", en: "(Answer) This is my father." },
        { am: "ስምህ ማን ይባላል?", en: "What is your name? (to a boy)" },
        { am: "ስሜ ሳራ ይባላል።", en: "(Answer) My name is Sara." },
        { am: "ስንት እህቶች አሉህ?", en: "How many sisters do you have? (to a boy)" },
        { am: "ሁለት እህቶች አሉኝ።", en: "(Answer) I have two sisters." },
      ],
    },
    {
      title: "Respect: speaking about elders",
      titleAm: "አክብሮት",
      explanation:
        "በአማርኛ ወላጆችን፣ አያቶችንና አስተማሪዎችን ለማክበር ለአንድ ሰው እንኳ የብዙ ቁጥር ግስ እንጠቀማለን፦ «አባቴ ነው» ሳይሆን «አባቴ ናቸው» እንላለን። «እሱ» ወይም «እሷ» ለማለትም «እሳቸው» እንላለን። አክብሮት ያለው አነጋገር የጨዋ ንግግር አካል ነው።",
      tip: "የአክብሮት ቅርጾች፦ ናቸው (ከ«ነው» ይልቅ) · ሄዱ (ከ«ሄደ» ይልቅ) · ይነግሩኛል (ከ«ይነግረኛል» ይልቅ)።",
      examples: [
        {
          am: "አባቴ አስተማሪ ናቸው።",
          en: "My father is a teacher. (respectful)",
          parts: [subj("አባቴ", "my father"), noun("አስተማሪ", "teacher"), verb("ናቸው", "is (respectful)")],
        },
        {
          am: "አባቴ ወደ ሥራ ሄዱ።",
          en: "My father went to work. (respectful)",
          parts: [subj("አባቴ", "my father"), other("ወደ ሥራ", "to work"), verb("ሄዱ", "went (respectful)")],
        },
        {
          am: "አያቴ ታሪክ ይነግሩኛል።",
          en: "My grandparent tells me a story. (respectful)",
          parts: [
            subj("አያቴ", "my grandparent"),
            obj("ታሪክ", "a story"),
            verb("ይነግሩኛል", "tells me (respectful)"),
          ],
        },
        {
          am: "እሳቸው አያቴ ናቸው።",
          en: "That person is my grandparent. (respectful)",
          parts: [subj("እሳቸው", "he/she (respectful)"), noun("አያቴ", "my grandparent"), verb("ናቸው", "is (respectful)")],
        },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አሉታዊ አረፍተ ነገር",
      explanation:
        "«አይደለሁም» (እኔ)፣ «አይደለም» (ለሴት «አይደለችም»)፣ «አይደሉም» (ለብዙ) ለመካድ ያገለግላሉ። ግስ ደግሞ በ«አይ… ም» (ለእሱ) ወይም በ«አል… ም» (ለእኔ) ይካዳል፦ ያለቅሳል → አያለቅስም። አንድ ሰው እዚህ እንደሌለ ለመናገር «የለም» / «የለችም» እንላለን።",
      examples: [
        {
          am: "እኔ ተማሪ አይደለሁም።",
          en: "I am not a student.",
          parts: [subj("እኔ", "I"), noun("ተማሪ", "student"), verb("አይደለሁም", "am not")],
        },
        {
          am: "እሱ ልጅ አይደለም።",
          en: "He is not a child.",
          parts: [subj("እሱ", "he"), noun("ልጅ", "child"), verb("አይደለም", "is not")],
        },
        {
          am: "ወንድሜ አያለቅስም።",
          en: "My brother does not cry.",
          parts: [subj("ወንድሜ", "my brother"), verb("አያለቅስም", "does not cry")],
        },
        {
          am: "እናቴ ቤት የለችም።",
          en: "My mother is not at home.",
        },
      ],
    },
    {
      title: "Joining ideas",
      titleAm: "ማያያዣ ቃላት",
      explanation:
        "ሐሳቦችን በ«እና» እና በ«ግን» እናገናኛለን። «ና» ቅጥያ ሁለት ስሞችን ያገናኛል፦ እናቴና አባቴ። ሁለት ወይም ከዚያ በላይ ሰዎች አንድ ነገር ሲያደርጉ ግሱ በ«ሉ» ይጨርሳል፦ ይጫወታሉ።",
      examples: [
        {
          am: "እናቴና አባቴ ቤት ናቸው።",
          en: "My mother and my father are at home.",
          parts: [
            subj("እናቴና አባቴ", "my mother and my father"),
            other("ቤት", "at home"),
            verb("ናቸው", "are"),
          ],
        },
        {
          am: "ወንድሜና እህቴ ይጫወታሉ።",
          en: "My brother and my sister play.",
          parts: [subj("ወንድሜና እህቴ", "my brother and my sister"), verb("ይጫወታሉ", "play")],
        },
        {
          am: "ወንድም አለኝ፣ እህት ግን የለኝም።",
          en: "I have a brother, but I do not have a sister.",
        },
      ],
    },
    {
      title: "Put it together: my family",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ ቤተሰብን የሚያስተዋውቅ አጭር አንቀጽ ነው። በዚህ ትምህርት የተማርናቸውን ሁሉ ይጠቀማል፦ ራስን ማስተዋወቅ፣ ሰዎችን መቁጠር፣ «የእኔ…» ቅጥያዎች፣ እና በ«ን» የሚጨርስ ተሳቢ ያለው የመዝጊያ ዐረፍተ ነገር። የራሳችሁን ጻፉ!",
      examples: [
        { am: "ስሜ ሳራ ነው።", en: "(1) My name is Sara." },
        { am: "ቤተሰቤ አራት ሰዎች ናቸው።", en: "(2) My family is four people." },
        { am: "አባቴ፣ እናቴ፣ ወንድሜ እና እኔ።", en: "(3) My father, my mother, my brother and I." },
        { am: "ቤተሰቤን እወዳለሁ።", en: "(4) I love my family." },
      ],
    },
  ],
  exercises: [
    fill("I am a student.", "እኔ ተማሪ ___።", "ነኝ", ["ነኝ", "ነው", "ናት", "ነህ"]),
    fill("You are a student. (to a girl)", "አንቺ ተማሪ ___።", "ነሽ", ["ነሽ", "ነህ", "ነኝ", "ነው"]),
    fill("My mother loves me.", "___ ትወደኛለች።", "እናቴ", ["እናቴ", "እናትሽ", "እናቱ", "እናታችን"]),
    order("This is my father.", "ይህ አባቴ ነው።"),
    order("She is my sister.", "እሷ እህቴ ናት።", { extraTiles: ["ነው"] }),
    fill("I have a brother.", "ወንድም ___።", "አለኝ", ["አለኝ", "አለህ", "አለው", "አላት"]),
    fill("Sara has a sister.", "ሳራ እህት ___።", "አላት", ["አላት", "አለው", "አለኝ", "አለን"]),
    order("I have two sisters.", "ሁለት እህቶች አሉኝ።"),
    order("My brother reads a book.", "ወንድሜ መጽሐፍ ያነባል።"),
    fill("I love my brother.", "___ እወዳለሁ።", "ወንድሜን", ["ወንድሜን", "ወንድሜ", "ወንድሙ", "ወንድሟ"]),
    fill("The baby cries.", "ሕፃኑ ___።", "ያለቅሳል", ["ያለቅሳል", "ትስቃለች", "ነኝ", "አለው"]),
    order("What is your name? (to a boy)", "ስምህ ማን ይባላል?"),
    fill("I am not a student.", "እኔ ተማሪ ___።", "አይደለሁም", ["አይደለሁም", "አይደለም", "አይደለችም", "አይደሉም"]),
    order("My mother and my father are at home.", "እናቴና አባቴ ቤት ናቸው።"),
    fill("My father is a teacher. (respectful)", "አባቴ አስተማሪ ___።", "ናቸው", ["ናቸው", "ነው", "ነኝ", "ናት"]),
  ],
};
