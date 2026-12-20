import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const HABITS: SentenceLessonEntry = {
  slug: "habits",
  title: "Habits",
  titleAm: "ልማድ",
  steps: [
    {
      title: "Meet the habit words",
      titleAm: "የልማድ ቃላት",
      explanation:
        "እነዚህ ቃላት ስለ ልማድ ለመናገር ያስፈልጉናል። እያንዳንዱን ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት የዕለት ተዕለት ተግባሮቻችንን፣ ጥሩና መጥፎ ልማዶችን እንዲሁም ልማድ እንዴት እንደሚለወጥ በአማርኛ መናገር እንማራለን።",
      examples: [
        { am: "ልማድ", en: "habit" },
        { am: "ጥሩ ልማድ", en: "good habit 👍" },
        { am: "መጥፎ ልማድ", en: "bad habit 👎" },
        { am: "ዕቅድ", en: "plan 📝" },
        { am: "የጊዜ ሰሌዳ", en: "timetable 🗓️" },
        { am: "ሰዓት", en: "clock / hour ⏰" },
        { am: "ጽናት", en: "perseverance" },
        { am: "ትዕግስት", en: "patience" },
        { am: "ጥረት", en: "effort" },
        { am: "እድገት", en: "progress / growth" },
        { am: "የቤት ሥራ", en: "homework" },
        { am: "እንቅልፍ", en: "sleep 😴" },
      ],
    },
    {
      title: "Describing habits",
      titleAm: "ቅጽሎች",
      formula: "ቅጽል + ልማድ",
      explanation:
        "ቅጽል ልማዱ ምን ዓይነት እንደሆነ ይነግረናል። ጠቃሚ ልማድ ይጠቅመናል፤ ጎጂ ልማድ ይጎዳናል። «ቋሚ» ማለት የማይቋረጥ፣ በየጊዜው የሚደገም ማለት ነው።",
      tip: "ጠቃሚ (useful) ↔ ጎጂ (harmful) · ቀላል (easy) ↔ ከባድ (difficult)።",
      examples: [
        { am: "ጠቃሚ ልማድ", en: "a useful habit" },
        { am: "ጎጂ ልማድ", en: "a harmful habit" },
        { am: "ቋሚ ልማድ", en: "a regular habit" },
        { am: "አዲስ ልማድ", en: "a new habit" },
        { am: "ጤናማ ልማድ", en: "a healthy habit" },
        { am: "ቀላል ሥራ", en: "an easy task" },
        { am: "ከባድ ልማድ", en: "a hard habit" },
      ],
    },
    {
      title: "What kind of habit is it?",
      titleAm: "ነው ፣ ናት ፣ ናቸው",
      formula: "ድርጊት + ቅጽል + ልማድ + ነው",
      explanation:
        "አንድን ድርጊት ልማድ መሆኑን ለመናገር ድርጊቱን በ«መ…» ቅርጽ እንጽፋለን፤ ቀጥሎ «ልማድ ነው» እንላለን። ሙሉ ድርጊቱ እንደ ስም ሆኖ ባለቤት ይሆናል፦ «ማንበብ ጥሩ ልማድ ነው።» ግሱ («ነው») ሁልጊዜ መጨረሻ ላይ ነው።",
      examples: [
        {
          am: "ማንበብ ጥሩ ልማድ ነው።",
          en: "Reading is a good habit.",
          parts: [
            subj("ማንበብ", "reading"),
            adj("ጥሩ", "good"),
            noun("ልማድ", "habit"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "በጊዜ መነሳት ጠቃሚ ልማድ ነው።",
          en: "Getting up on time is a useful habit.",
        },
        {
          am: "ጥፍር መንከስ መጥፎ ልማድ ነው።",
          en: "Biting nails is a bad habit.",
        },
        {
          am: "ዘግይቶ መተኛት ጎጂ ልማድ ነው።",
          en: "Sleeping late is a harmful habit.",
        },
        {
          am: "ይህ የእኔ ልማድ ነው።",
          en: "This is my habit.",
          parts: [
            other("ይህ", "this"),
            noun("የእኔ ልማድ", "my habit"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "ውሃ መጠጣት ጤናማ ልማድ ነው።",
          en: "Drinking water is a healthy habit.",
        },
      ],
    },
    {
      title: "How often?",
      titleAm: "ምን ያህል ጊዜ?",
      explanation:
        "ልማድን ለመናገር ድርጊቱ ምን ያህል ጊዜ እንደሚደገም እንገልጻለን። «ሁልጊዜ» (always)፣ «ብዙ ጊዜ» (often)፣ «አንዳንድ ጊዜ» (sometimes)፣ «አልፎ አልፎ» (rarely)፣ «በፍጹም» (never) የሚሉ ቃላት ከግሱ በፊት ይቀመጣሉ።",
      tip: "ሁልጊዜ ▸ ብዙ ጊዜ ▸ አንዳንድ ጊዜ ▸ አልፎ አልፎ ▸ በፍጹም (ከብዙ ወደ ጥቂት)።",
      examples: [
        {
          am: "ሁልጊዜ ማልጄ እነሳለሁ።",
          en: "I always get up early.",
          parts: [
            other("ሁልጊዜ", "always"),
            other("ማልጄ", "early"),
            verb("እነሳለሁ", "I get up"),
          ],
        },
        {
          am: "ብዙ ጊዜ እንጀራ እበላለሁ።",
          en: "I often eat injera.",
        },
        {
          am: "አንዳንድ ጊዜ እሮጣለሁ።",
          en: "Sometimes I run.",
        },
        {
          am: "አልፎ አልፎ ብስክሌት እነዳለሁ።",
          en: "Rarely I ride a bicycle.",
        },
        {
          am: "በየቀኑ እለማመዳለሁ።",
          en: "I practise every day.",
        },
        {
          am: "በፍጹም አልዋሽም።",
          en: "I never lie.",
        },
      ],
    },
    {
      title: "Morning, evening and every day",
      titleAm: "ጠዋት ጠዋት ፣ በየ…",
      explanation:
        "አንድን ቃል ደግመን ስንናገር «በየጊዜው» ማለት ይሆናል፦ ጠዋት ጠዋት (every morning)፣ ማታ ማታ (every evening)። «በየ…» የሚለው ቅድመ ቅጥያም «በእያንዳንዱ» ማለት ነው፦ በየቀኑ (every day)፣ በየሳምንቱ (every week)፣ በየጠዋቱ (every morning)።",
      tip: "ጠዋት ጠዋት = every morning · በየጠዋቱ = every morning (ሁለቱም ትክክል ናቸው)።",
      examples: [
        {
          am: "ጠዋት ጠዋት ወተት እጠጣለሁ።",
          en: "Every morning I drink milk.",
        },
        {
          am: "ማታ ማታ መጽሐፍ አነባለሁ።",
          en: "Every evening I read a book.",
        },
        {
          am: "በየእሁዱ አያቴን እጎበኛለሁ።",
          en: "Every Sunday I visit my grandparent.",
        },
        {
          am: "አባቴ በየጠዋቱ ሻይ ይጠጣል።",
          en: "My father drinks tea every morning.",
        },
        {
          am: "ከትምህርት ቤት በኋላ የቤት ሥራዬን እሠራለሁ።",
          en: "After school I do my homework.",
        },
      ],
    },
    {
      title: "Who does what, how often",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ባለቤት + የጊዜ ቃል + ተሳቢ + ግስ",
      explanation:
        "ሙሉ ዐረፍተ ነገር ለመሥራት ባለቤቱን፣ የጊዜ ቃሉን፣ ተሳቢውንና ግሱን በቅደም ተከተል እናስቀምጣለን፤ ግሱ ሁልጊዜ መጨረሻ ላይ ነው። ባለቤቱ ሴት ሲሆን ግሱ በ«ት… ች» ይሆናል።",
      examples: [
        {
          am: "እኔ በየቀኑ ውሃ እጠጣለሁ።",
          en: "I drink water every day.",
          parts: [
            subj("እኔ", "I"),
            other("በየቀኑ", "every day"),
            obj("ውሃ", "water"),
            verb("እጠጣለሁ", "drink"),
          ],
        },
        {
          am: "ወንድሜ ማታ ማታ ጥርሱን ይቦርሻል።",
          en: "My brother brushes his teeth every evening.",
        },
        {
          am: "እህቴ ዘወትር ዕቅድ ታዘጋጃለች።",
          en: "My sister always prepares a plan.",
        },
        {
          am: "እናቴ ማልዳ ምግብ ትሠራለች።",
          en: "My mother cooks early in the morning.",
        },
        {
          am: "አባቴ በየቀኑ ጋዜጣ ያነባል።",
          en: "My father reads the newspaper every day.",
        },
      ],
    },
    {
      title: "Habits in the past",
      titleAm: "ያለፈ ልማድ",
      formula: "ግስ + ነበር",
      explanation:
        "ቀደም ሲል ይደረግ የነበረን ልማድ ለመናገር ከግሱ በኋላ «ነበር» እንጨምራለን፦ እጫወት ነበር (I used to play)። «በልጅነቴ» (in my childhood) እና «ቀደም ሲል» (formerly) የሚሉ ቃላት ከዚህ ጋር ይመጣሉ። «አሁን ግን» ደግሞ ለውጡን ያሳያል።",
      tip: "እጫወታለሁ (I play) → እጫወት ነበር (I used to play)።",
      examples: [
        {
          am: "በልጅነቴ ሁልጊዜ እጫወት ነበር።",
          en: "In my childhood I always used to play.",
        },
        {
          am: "አያቴ በየምሽቱ ታሪክ ይነግሩን ነበር።",
          en: "My grandparent used to tell us a story every evening. (respectful)",
        },
        {
          am: "ቀደም ሲል ዘግይቼ እተኛ ነበር።",
          en: "Formerly I used to sleep late.",
        },
        {
          am: "አሁን ግን ቀድሜ እተኛለሁ።",
          en: "But now I sleep early.",
        },
        {
          am: "ጥፍሬን እነክስ ነበር።",
          en: "I used to bite my nails.",
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "ስለ ልማድ ለመጠየቅ «ምን»፣ «መቼ»፣ «ስንት»፣ «ለምን»፣ «እንዴት» እንጠቀማለን። ለወንድ «-ህ»፣ ለሴት «-ሽ» ቅጥያ በግሱ ላይ እንጨምራለን። «አዎ» ወይም «አይደለም» የሚያስመልሱ ጥያቄዎች ደግሞ ድምፅን ከፍ በማድረግ ይነገራሉ።",
      examples: [
        {
          am: "በየቀኑ ስንት ሰዓት ትነሳለህ?",
          en: "What time do you get up every day? (to a boy)",
        },
        {
          am: "ምን ልማድ አለህ?",
          en: "What habit do you have? (to a boy)",
        },
        {
          am: "ብዙ ጊዜ ምን ታደርጋለህ?",
          en: "What do you often do? (to a boy)",
        },
        {
          am: "ለምን ዘግይተህ ትተኛለህ?",
          en: "Why do you sleep late? (to a boy)",
        },
        {
          am: "ጥሩ ልማድ እንዴት ይጀመራል?",
          en: "How does a good habit begin?",
        },
        {
          am: "ማታ ማታ ታነቢያለሽ?",
          en: "Do you read every evening? (to a girl)",
        },
      ],
    },
    {
      title: "Saying 'not' and quitting",
      titleAm: "አለማድረግና መተው",
      explanation:
        "አንድን ልማድ እንደማናደርግ ለመናገር ግሱን በ«አል… ም» ወይም በ«አይ… ም» እንከብበዋለን፦ አልነክስም (I do not bite)፣ አይነክስም (he does not bite)። መጥፎ ልማድን «መተው» (to quit) እንላለን፦ ልማዱን ተውኩት።",
      tip: "መተው = to quit / to leave · መጀመር = to begin።",
      examples: [
        {
          am: "ጥፍሬን አልነክስም።",
          en: "I do not bite my nails.",
          parts: [obj("ጥፍሬን", "my nails"), verb("አልነክስም", "I do not bite")],
        },
        {
          am: "ዘግይቼ አልተኛም።",
          en: "I do not sleep late.",
        },
        {
          am: "ብዙ ጊዜ ቲቪ አልመለከትም።",
          en: "I do not often watch television.",
        },
        {
          am: "መጥፎ ልማድ መተው ከባድ ነው።",
          en: "Quitting a bad habit is hard.",
        },
        {
          am: "ልማዱን ተውኩት።",
          en: "I quit the habit.",
        },
      ],
    },
    {
      title: "Plans for tomorrow",
      titleAm: "መጪ ጊዜና ዕቅድ",
      explanation:
        "አዲስ ልማድ ለመጀመር ዕቅድ እናወጣለን። ወደፊት የሚሆነውን ለመናገር «ነገ»፣ «ከነገ ጀምሮ» (starting from tomorrow)፣ «በዚህ ዓመት» (this year) የሚሉ ቃላትን እንጠቀማለን፤ ግሱ አሁን ካለው ቅርጽ አይለይም።",
      examples: [
        {
          am: "ከነገ ጀምሮ በየቀኑ አነባለሁ።",
          en: "Starting from tomorrow I will read every day.",
        },
        {
          am: "ዕቅድ አወጣለሁ።",
          en: "I will make a plan.",
          parts: [obj("ዕቅድ", "a plan"), verb("አወጣለሁ", "I will make")],
        },
        {
          am: "በዚህ ዓመት አዲስ ልማድ እጀምራለሁ።",
          en: "This year I will start a new habit.",
        },
        {
          am: "ለአንድ ወር እደጋግማለሁ።",
          en: "I will repeat it for a month.",
        },
        {
          am: "ማልጄ ለመነሳት ሰዓቴን አስተካክላለሁ።",
          en: "To get up early, I will set my clock.",
        },
      ],
    },
    {
      title: "Reasons and results",
      titleAm: "ምክንያትና ውጤት",
      explanation:
        "«ምክንያቱም» ምክንያቱን፣ «ስለዚህ» ውጤቱን፣ «ግን» ተቃራኒ ሐሳብን ያሳያሉ። ሁለቱን ሐሳቦች በድርብ ሰረዝ «፤» ወይም በነጠላ ሰረዝ «፣» እንለያቸዋለን። «ሲ…» ማለት «በሆነ ጊዜ» ነው።",
      examples: [
        {
          am: "ማልጄ እነሳለሁ፤ ስለዚህ አልዘገይም።",
          en: "I get up early; so I am not late.",
        },
        {
          am: "ጥሩ ልማድ ጊዜ ይወስዳል፤ ግን ዋጋ አለው።",
          en: "A good habit takes time; but it is worth it.",
        },
        {
          am: "ብዙ ጊዜ እረሳለሁ፣ ስለዚህ ዕቅዴን እጽፋለሁ።",
          en: "I often forget, so I write down my plan.",
        },
        {
          am: "እድገት ቀስ ብሎ ይመጣል፤ ምክንያቱም ልማድ ጊዜ ይፈልጋል።",
          en: "Progress comes slowly; because habit needs time.",
        },
        {
          am: "ሰዓቱ ሲደውል እነሳለሁ።",
          en: "When the clock rings, I get up.",
        },
      ],
    },
    {
      title: "If you repeat it",
      titleAm: "ቢ… ፣ ከ…",
      explanation:
        "ሁኔታንና ውጤቱን ለማገናኘት «ከ…» ወይም «ቢ…» እንጠቀማለን። «ብትደጋግም» ማለት «ብትደጋግመው» (if you repeat) ነው። ምክር ለመስጠት «ማድረግ ትችላለህ» (you can do) እና «ያስፈልጋል» (it is necessary) እንላለን።",
      tip: "ብትደጋግም = if you repeat · ከተኛህ = if you sleep · ያስፈልጋል = is needed።",
      examples: [
        {
          am: "በየቀኑ ብትደጋግም ልማድ ይሆናል።",
          en: "If you repeat it every day, it becomes a habit. (to a boy)",
        },
        {
          am: "ቶሎ ከተኛህ ማልደህ መነሳት ትችላለህ።",
          en: "If you sleep early, you can get up early. (to a boy)",
        },
        {
          am: "ልማድ ለመቀየር ትዕግስት ያስፈልጋል።",
          en: "Patience is needed to change a habit.",
        },
        {
          am: "ልማድህን ከቀየርክ ሕይወትህ ይቀየራል።",
          en: "If you change your habit, your life changes. (to a boy)",
        },
        {
          am: "ጥሩ ልማድ ከጀመርን ጤናችን ይሻሻላል።",
          en: "If we start a good habit, our health improves.",
        },
      ],
    },
    {
      title: "Better than…",
      titleAm: "ከ… ይሻላል",
      formula: "ሀ + ከ + ለ + ይሻላል",
      explanation:
        "ሁለት ነገሮችን ለማወዳደር «ከ… ይሻላል» (is better than) እንላለን። የሚሻለው ነገር መጀመሪያ ይመጣል፤ የሚነጻጸረው ከ«ከ» ጋር ይጣበቃል። «ይበልጣል» (is greater) እና «ይሻላል» ተቀራራቢ ናቸው።",
      examples: [
        {
          am: "እውነት መናገር ከመዋሸት ይሻላል።",
          en: "Telling the truth is better than lying.",
        },
        {
          am: "ማንበብ ከቲቪ መመልከት ይሻላል።",
          en: "Reading is better than watching television.",
        },
        {
          am: "ቀድሞ መተኛት ከዘግይቶ መተኛት ይሻላል።",
          en: "Sleeping early is better than sleeping late.",
        },
        {
          am: "ልማድ በጊዜ ሂደት ይጠነክራል።",
          en: "A habit grows stronger over time.",
        },
        {
          am: "አንድ ጥሩ ልማድ ከብዙ ዕቅድ ይሻላል።",
          en: "One good habit is better than many plans.",
        },
      ],
    },
    {
      title: "Put it together: my morning routine",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ የአንድ ልጅ የጠዋት ልማድ የሚገልጽ አንቀጽ ነው። በዚህ ትምህርት የተማርነውን ሁሉ ይጠቀማል፦ ሁልጊዜ፣ ጠዋት ጠዋት፣ ያለፈ ልማድ፣ ዕቅድና ምክንያት። ስለ ራሳችሁ ልማድ የራሳችሁን አንቀጽ ጻፉ!",
      examples: [
        { am: "ሁልጊዜ ማልጄ እነሳለሁ።", en: "(1) I always get up early." },
        { am: "ጥርሴን ቦርሼ ቁርስ እበላለሁ።", en: "(2) I brush my teeth and eat breakfast." },
        { am: "ቀደም ሲል ዘግይቼ እተኛ ነበር።", en: "(3) Formerly I used to sleep late." },
        { am: "አሁን ግን ቀድሜ እተኛለሁ።", en: "(4) But now I sleep early." },
        { am: "ጥሩ ልማድ ጽናት ይጠይቃል።", en: "(5) A good habit demands perseverance." },
      ],
    },
  ],
  exercises: [
    fill("Reading is a good habit.", "ማንበብ ጥሩ ልማድ ___።", "ነው", ["ነው", "ናት", "ነኝ", "ናቸው"]),
    order("Biting nails is a bad habit.", "ጥፍር መንከስ መጥፎ ልማድ ነው።"),
    fill("I always get up early.", "ሁልጊዜ ማልጄ ___።", "እነሳለሁ", ["እነሳለሁ", "ይነሳል", "ትነሳለች", "እንነሳለን"]),
    order("I practise every day.", "በየቀኑ እለማመዳለሁ።"),
    fill("Every morning I drink milk.", "ጠዋት ጠዋት ወተት ___።", "እጠጣለሁ", ["እጠጣለሁ", "ይጠጣል", "ትጠጣለች", "እንጠጣለን"]),
    order("I do my homework after school.", "ከትምህርት ቤት በኋላ የቤት ሥራዬን እሠራለሁ።"),
    fill("My father drinks tea every morning.", "አባቴ ___ ሻይ ይጠጣል።", "በየጠዋቱ", ["በየጠዋቱ", "በየቀኑ ብቻ", "ነገ", "ትናንት"]),
    order("But now I sleep early.", "አሁን ግን ቀድሜ እተኛለሁ።"),
    fill("In my childhood I used to play.", "በልጅነቴ እጫወት ___።", "ነበር", ["ነበር", "ነው", "ናት", "ነኝ"]),
    order("What time do you get up every day? (to a boy)", "በየቀኑ ስንት ሰዓት ትነሳለህ?"),
    fill("I do not bite my nails.", "ጥፍሬን ___።", "አልነክስም", ["አልነክስም", "እነክሳለሁ", "ይነክሳል", "አይደለም"]),
    order("Quitting a bad habit is hard.", "መጥፎ ልማድ መተው ከባድ ነው።"),
    fill("Starting from tomorrow I will read every day.", "ከነገ ___ በየቀኑ አነባለሁ።", "ጀምሮ", ["ጀምሮ", "በፊት", "ጋር", "ድረስ"]),
    fill("I get up early; so I am not late.", "ማልጄ እነሳለሁ፤ ___ አልዘገይም።", "ስለዚህ", ["ስለዚህ", "ግን", "ምክንያቱም", "ወይም"]),
    order("Patience is needed to change a habit.", "ልማድ ለመቀየር ትዕግስት ያስፈልጋል።"),
    fill("If you repeat it every day, it becomes a habit. (to a boy)", "በየቀኑ ___ ልማድ ይሆናል።", "ብትደጋግም", ["ብትደጋግም", "ይደጋግማል", "እደጋግማለሁ", "ተደጋገመ"]),
    order("Telling the truth is better than lying.", "እውነት መናገር ከመዋሸት ይሻላል።"),
    fill("A good habit takes time; but it is worth it.", "ጥሩ ልማድ ጊዜ ይወስዳል፤ ___ ዋጋ አለው።", "ግን", ["ግን", "ስለዚህ", "ምክንያቱም", "እና"]),
  ],
};
