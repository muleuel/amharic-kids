import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const CHRISTMAS: SentenceLessonEntry = {
  slug: "christmas",
  title: "Ethiopian Christmas",
  titleAm: "ገና",
  steps: [
    {
      title: "Meet the Christmas words",
      titleAm: "የገና ቃላት",
      explanation:
        "ገና ጌታችን ኢየሱስ ክርስቶስ የተወለደበትን ቀን የምናከብርበት በዓል ነው፤ «ልደት» ተብሎም ይጠራል። እያንዳንዱን ቃል ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት የልደትን ታሪክ፣ የቤተ ክርስቲያን ሥርዓትንና የበዓሉን ወግ በአማርኛ መግለጽ እንማራለን።",
      examples: [
        { am: "ገና", en: "Genna (Christmas) 🎄" },
        { am: "ልደት", en: "birth / Nativity" },
        { am: "ቤተልሔም", en: "Bethlehem" },
        { am: "በረት", en: "stable" },
        { am: "ግርግም", en: "manger" },
        { am: "መልአክ", en: "angel 👼" },
        { am: "እረኞች", en: "shepherds 🐑" },
        { am: "ኮከብ", en: "star ⭐" },
        { am: "ሰብአ ሰገል", en: "the Magi (wise men)" },
        { am: "ጾም", en: "fast" },
        { am: "ዋዜማ", en: "eve of the feast" },
        { am: "ቅዳሴ", en: "the Divine Liturgy ⛪" },
        { am: "የገና ጨዋታ", en: "the Genna game 🏑" },
      ],
    },
    {
      title: "Describing the feast",
      titleAm: "ቅጽሎች",
      formula: "ቅጽል + ስም",
      explanation:
        "ቅጽል ስሙ ምን ዓይነት እንደሆነ ይነግረናል፤ ከስሙ በፊት ይመጣል። ሁለት ቅጽሎችን በ«እና» ማገናኘት እንችላለን። «ትሑት» (humble) የሚለው ቃል ጌታ በበረት መወለዱን ለመግለጽ ይጠቅማል።",
      tip: "ቅጽል + ስም ሐረግ ነው፤ «ነው» ሲጨመርበት ዐረፍተ ነገር ይሆናል።",
      examples: [
        { am: "ታላቅ በዓል", en: "a great feast" },
        { am: "ነጭ ልብስ", en: "white clothing" },
        { am: "ብሩህ ኮከብ", en: "a bright star" },
        { am: "ቅዱስ መልአክ", en: "a holy angel" },
        { am: "ትሑት በረት", en: "a humble stable" },
        { am: "ጣፋጭ ዳቦ", en: "sweet bread" },
        { am: "ደስ የሚል ዝማሬ", en: "a joyful hymn" },
        { am: "ረጅም እና ነጭ ጧፍ", en: "a long white taper" },
      ],
    },
    {
      title: "What is Genna?",
      titleAm: "ነው ፣ ናት ፣ ናቸው",
      formula: "ባለቤት + ስም / ቅጽል + ነው / ናት / ናቸው",
      explanation:
        "ስለ በዓሉ ምንነት ለመናገር «ነው»፣ ስለ ሴት «ናት»፣ ስለ ብዙ ሰዎች ወይም ነገሮች «ናቸው» እንጠቀማለን። ግሱ ሁልጊዜ በመጨረሻ ይመጣል።",
      tip: "ነው (አንድ) · ናት (ሴት / ከተማ) · ናቸው (ብዙ)።",
      examples: [
        {
          am: "ገና ታላቅ በዓል ነው።",
          en: "Genna is a great feast.",
          parts: [subj("ገና", "Genna"), adj("ታላቅ", "great"), noun("በዓል", "feast"), verb("ነው", "is")],
        },
        {
          am: "ማርያም የጌታ እናት ናት።",
          en: "Mary is the mother of the Lord.",
          parts: [subj("ማርያም", "Mary"), noun("የጌታ እናት", "mother of the Lord"), verb("ናት", "is")],
        },
        {
          am: "ቤተልሔም ትንሽ ከተማ ናት።",
          en: "Bethlehem is a small town.",
          parts: [subj("ቤተልሔም", "Bethlehem"), adj("ትንሽ", "small"), noun("ከተማ", "town"), verb("ናት", "is")],
        },
        {
          am: "እረኞቹ ደስተኞች ናቸው።",
          en: "The shepherds are happy.",
          parts: [subj("እረኞቹ", "the shepherds"), adj("ደስተኞች", "happy"), verb("ናቸው", "are")],
        },
        { am: "ኮከቡ በጣም ብሩህ ነው።", en: "The star is very bright." },
        { am: "ገና የደስታ ቀን ነው።", en: "Genna is a day of joy." },
      ],
    },
    {
      title: "When is it? Dates and time",
      titleAm: "ቀንና ጊዜ",
      formula: "በ + ወር + ቀን + ግስ",
      explanation:
        "ጊዜን ለመናገር «በ» ቅድመ ቅጥያ እንጠቀማለን፦ በታኅሣሥ (in Tahsas)፣ በሌሊት (at night)። ገና ብዙ ጊዜ ታኅሣሥ 29 ይከበራል፤ ከሠግር ዓመት (leap year) በኋላ ባለው ዓመት ግን ታኅሣሥ 28 ይከበራል። ሁለቱም በፈረንጆች አቆጣጠር January 7 ናቸው።",
      tip: "ሃያ ዘጠኝ = 29 · ሃያ ስምንት = 28 · ሠግር ዓመት = ጳጉሜ 6 ቀን ያለበት ዓመት።",
      examples: [
        { am: "ገና በታኅሣሥ ወር ይከበራል።", en: "Genna is celebrated in the month of Tahsas." },
        { am: "ገና ታኅሣሥ ሃያ ዘጠኝ ይከበራል።", en: "Genna is celebrated on Tahsas twenty-nine." },
        { am: "ገና በክረምት ሳይሆን በበጋ ይከበራል።", en: "Genna is celebrated not in the rainy season but in the dry season." },
        { am: "ጌታ በሌሊት ተወለደ።", en: "The Lord was born at night." },
        { am: "ከገና በኋላ ጥምቀት ይመጣል።", en: "After Genna comes Timkat." },
      ],
    },
    {
      title: "The story: what happened",
      titleAm: "ያለፈ ጊዜ",
      formula: "ባለቤት + ቦታ + ግስ (ያለፈ)",
      explanation:
        "የልደት ታሪክ የተፈጸመ ስለሆነ ያለፈ ጊዜ ግስ እንጠቀማለን፦ ተወለደ (was born)፣ መጣ (came)፣ ሄዱ (went)። ለ«እሷ» ግሱ በ«ች» ይጨርሳል፦ ወለደች፤ ለብዙዎች በ«ኡ» ድምፅ ይጨርሳል፦ መጡ፣ ሰሙ።",
      tip: "ወለደች = she gave birth · ተወለደ = he was born።",
      examples: [
        {
          am: "ኢየሱስ በቤተልሔም ተወለደ።",
          en: "Jesus was born in Bethlehem.",
          parts: [subj("ኢየሱስ", "Jesus"), other("በቤተልሔም", "in Bethlehem"), verb("ተወለደ", "was born")],
        },
        {
          am: "ማርያም ወንድ ልጅ ወለደች።",
          en: "Mary gave birth to a son.",
          parts: [subj("ማርያም", "Mary"), obj("ወንድ ልጅ", "a son"), verb("ወለደች", "gave birth to")],
        },
        {
          am: "መልአኩ ለእረኞች ተገለጠ።",
          en: "The angel appeared to the shepherds.",
          parts: [subj("መልአኩ", "the angel"), other("ለእረኞች", "to the shepherds"), verb("ተገለጠ", "appeared")],
        },
        { am: "እረኞች ወደ ቤተልሔም ሄዱ።", en: "The shepherds went to Bethlehem." },
        { am: "ሰብአ ሰገል ከምሥራቅ መጡ።", en: "The Magi came from the East." },
        { am: "ኮከቡ መንገዱን አሳያቸው።", en: "The star showed them the way." },
      ],
    },
    {
      title: "From, to, in and with",
      titleAm: "ከ ፣ ወደ ፣ በ ፣ ጋር",
      explanation:
        "«ከ» ማለት from፣ «ወደ» ማለት to፣ «በ… ውስጥ» ማለት inside፣ «ከ… ጋር» ማለት with ነው። እነዚህ ትንንሽ ቃላት ታሪኩ የት እንደተፈጸመና ማን ከማን ጋር እንደነበረ ያሳያሉ።",
      tip: "ከ = from · ወደ = to · ውስጥ = inside · ጋር = with።",
      examples: [
        { am: "ዮሴፍ ከማርያም ጋር ተጓዘ።", en: "Joseph travelled with Mary." },
        { am: "ከናዝሬት ወደ ቤተልሔም ሄዱ።", en: "They went from Nazareth to Bethlehem." },
        { am: "ሕፃኑ በግርግም ውስጥ ተኛ።", en: "The baby slept inside the manger." },
        { am: "ከቤተሰቤ ጋር ወደ ቤተ ክርስቲያን እሄዳለሁ።", en: "I go to church with my family." },
        { am: "በበረት ውስጥ ላሞችና በጎች ነበሩ።", en: "In the stable there were cows and sheep." },
      ],
    },
    {
      title: "Gifts and what they mean",
      titleAm: "ተሳቢና ምሳሌ",
      formula: "ባለቤት + ተሳቢ(ን) + ግስ",
      explanation:
        "ሰብአ ሰገል ወርቅ፣ ዕጣንና ከርቤ አቀረቡ። ወርቅ የንጉሥነት፣ ዕጣን የክህነት፣ ከርቤ የመከራው ምልክት ነው። የታወቀ ተሳቢ «ን» ይወስዳል፦ ሕፃኑን፤ ያልታወቀ ነገር ቅጥያ አያስፈልገውም፦ ወርቅ አቀረቡ።",
      tip: "የ… ምልክት = a sign of…",
      examples: [
        {
          am: "ሰብአ ሰገል ወርቅ አቀረቡ።",
          en: "The Magi offered gold.",
          parts: [subj("ሰብአ ሰገል", "the Magi"), obj("ወርቅ", "gold"), verb("አቀረቡ", "offered")],
        },
        {
          am: "እረኞች ሕፃኑን አዩ።",
          en: "The shepherds saw the baby.",
          parts: [subj("እረኞች", "the shepherds"), obj("ሕፃኑን", "the baby"), verb("አዩ", "saw")],
        },
        { am: "ወርቅ የንጉሥነት ምልክት ነው።", en: "Gold is a sign of kingship." },
        { am: "ዕጣን የክህነት ምልክት ነው።", en: "Frankincense is a sign of priesthood." },
        { am: "ከርቤ የመከራ ምልክት ነው።", en: "Myrrh is a sign of suffering." },
      ],
    },
    {
      title: "The fast before Genna",
      titleAm: "ለ… ያህል ፣ እስከ",
      formula: "ከ + መጀመሪያ + እስከ + መጨረሻ",
      explanation:
        "ከገና በፊት «የነቢያት ጾም» (የገና ጾም) አለ፤ ከኅዳር 15 ጀምሮ እስከ በዓሉ ለ43 ቀናት ይጾማል። ቆይታን ለመናገር «ለ… ቀናት»፣ መጀመሪያና መጨረሻን ለመናገር «ከ… እስከ…» እንላለን። በጾም ወቅት ሥጋ፣ ወተትና እንቁላል አይበላም።",
      tip: "ከ… ጀምሮ = starting from · እስከ = until · አይበላም = is not eaten።",
      examples: [
        { am: "ምእመናን ከገና በፊት ይጾማሉ።", en: "The faithful fast before Genna." },
        { am: "ጾሙ ለአርባ ሦስት ቀናት ይቆያል።", en: "The fast lasts for forty-three days." },
        { am: "በጾም ጊዜ ሥጋ አንበላም።", en: "During the fast we do not eat meat." },
        { am: "ሕፃናት እንዲጾሙ አይገደዱም።", en: "Small children are not obliged to fast." },
        { am: "ጾሙ በዋዜማው ሌሊት ይፈታል።", en: "The fast is broken on the night of the eve." },
      ],
    },
    {
      title: "What we do every Genna",
      titleAm: "ልማዳዊ ድርጊት",
      formula: "በየዓመቱ + ተሳቢ + ግስ",
      explanation:
        "በየዓመቱ የምናደርገውን ለመናገር «በየዓመቱ»፣ «ሁልጊዜ» የሚሉ ቃላትን እንጠቀማለን። ለ«እኛ» ግሱ በ«እን» ይጀምራል፤ ለ«እነሱ» በ«ይ… ሉ» ይሆናል።",
      examples: [
        { am: "በየዓመቱ ገናን እናከብራለን።", en: "Every year we celebrate Genna." },
        { am: "በዋዜማው ቤታችንን እናፀዳለን።", en: "On the eve we clean our house." },
        { am: "እናቴ ዶሮ ወጥ ትሠራለች።", en: "My mother cooks doro wat." },
        { am: "አባቴ በግ ይገዛል።", en: "My father buys a sheep." },
        { am: "ነጭ ልብስ እንለብሳለን።", en: "We wear white clothes." },
        { am: "ጎረቤቶች እርስ በርስ ይጠያየቃሉ።", en: "Neighbours visit each other." },
      ],
    },
    {
      title: "Passive: how it is done",
      titleAm: "ተደራጊ ግስ",
      formula: "ነገር + ይ… ል / ይ… ሉ",
      explanation:
        "ማን እንደሚያደርገው ሳይሆን ምን እንደሚደረግ ለመናገር ተደራጊ ግስ እንጠቀማለን፦ ያከብራል → ይከበራል (is celebrated)፣ ይዘምራል → ይዘመራል (is sung)፣ ያበራል → ይበራል (is lit)። ይህ ዓይነት ዐረፍተ ነገር ስለ ወግና ሥርዓት ለማስረዳት ይጠቅማል።",
      tip: "እናከብራለን (we celebrate) ↔ ይከበራል (it is celebrated)።",
      examples: [
        { am: "ገና በመላ ኢትዮጵያ ይከበራል።", en: "Genna is celebrated all over Ethiopia." },
        { am: "ሌሊቱን ሙሉ ዝማሬ ይዘመራል።", en: "Hymns are sung all night long." },
        { am: "በቤተ ክርስቲያን ጧፍ ይበራል።", en: "Tapers are lit in church." },
        { am: "ትልቅ ዳቦ ይጋገራል።", en: "A big loaf is baked." },
        { am: "ከምግብ በኋላ ቡና ይፈላል።", en: "After the meal coffee is brewed." },
      ],
    },
    {
      title: "Asking about Genna",
      titleAm: "ጥያቄ",
      explanation:
        "«ማን» ስለ ሰው፣ «የት» ስለ ቦታ፣ «መቼ» ስለ ጊዜ፣ «ምን» ስለ ነገር፣ «ለምን» ስለ ምክንያት፣ «እንዴት» ስለ ሁኔታ ይጠይቃሉ። የጥያቄ ቃሉ ብዙ ጊዜ ከግሱ ቀጥሎ ወይም በፊት ይመጣል።",
      tip: "የት ተወለደ? = where was he born? · ለምን = why · እንዴት = how።",
      examples: [
        { am: "ኢየሱስ የት ተወለደ?", en: "Where was Jesus born?" },
        { am: "ገና መቼ ይከበራል?", en: "When is Genna celebrated?" },
        { am: "እረኞቹን ማን አበሰራቸው?", en: "Who gave the shepherds the good news?" },
        { am: "ሰብአ ሰገል ምን አመጡ?", en: "What did the Magi bring?" },
        { am: "በዓሉን እንዴት ታከብራላችሁ?", en: "How do you celebrate the feast? (to several people)" },
        { am: "ለምን ነጭ ልብስ እንለብሳለን?", en: "Why do we wear white clothes?" },
      ],
    },
    {
      title: "Holiday greetings and wishes",
      titleAm: "የበዓል ሰላምታ",
      explanation:
        "በበዓል «እንኳን አደረሰህ» (ለወንድ)፣ «እንኳን አደረሰሽ» (ለሴት)፣ «እንኳን አደረሳችሁ» (ለብዙ ወይም በአክብሮት) እንላለን። መልሱ «እንኳን አብሮ አደረሰን» ነው። ምኞትን ለመግለጽ «ይሁን…» ወይም «ያድርግልን» እንላለን።",
      tip: "ይሁንልህ / ይሁንልሽ / ይሁንላችሁ = may it be… for you።",
      examples: [
        { am: "እንኳን ለገና በዓል አደረሰህ!", en: "Happy Genna! (to a boy)" },
        { am: "እንኳን ለገና በዓል አደረሰሽ!", en: "Happy Genna! (to a girl)" },
        { am: "እንኳን ለገና በዓል አደረሳችሁ!", en: "Happy Genna! (to several people)" },
        { am: "እንኳን አብሮ አደረሰን!", en: "Happy holiday to us all! (the reply)" },
        { am: "በዓሉ የሰላም ይሁንልህ።", en: "May the feast be a peaceful one for you. (to a boy)" },
        { am: "መልካም የገና በዓል ይሁንላችሁ።", en: "Have a good Christmas. (to several people)" },
      ],
    },
    {
      title: "Invitations and polite requests",
      titleAm: "ግብዣና ትሕትና",
      explanation:
        "ለመጋበዝ «ና» (ለወንድ)፣ «ነይ» (ለሴት)፣ «ኑ» (ለብዙ) እንላለን። «እባክህ / እባክሽ / እባካችሁ» ጥያቄውን ትሑት ያደርገዋል። ለታላቅ ሰው «ይግቡ፣ ይቀመጡ» እንላለን።",
      tip: "ና / ነይ / ኑ = come · ብላ / ብዪ / ብሉ = eat።",
      examples: [
        { am: "ነገ ወደ ቤታችን ና።", en: "Come to our house tomorrow. (to a boy)" },
        { am: "እባክሽ ከእኛ ጋር ብዪ።", en: "Please eat with us. (to a girl)" },
        { am: "እባካችሁ ቡና ጠጡ።", en: "Please drink coffee. (to several people)" },
        { am: "አያቴ፣ እባክዎ ይቀመጡ።", en: "Grandparent, please sit down. (respectful)" },
        { am: "አብረን በዓሉን እናክብር።", en: "Let us celebrate the feast together." },
      ],
    },
    {
      title: "Reasons, results and contrast",
      titleAm: "ምክንያትና ውጤት",
      explanation:
        "«ስለ… » እና «ምክንያቱም» ምክንያትን፣ «ስለዚህ» ውጤትን፣ «ግን» ተቃራኒን ያሳያሉ። ሁለቱን ሐሳቦች በድርብ ሰረዝ «፤» እንለያቸዋለን። «…ም ቢሆን» ማለት even though ነው።",
      examples: [
        { am: "ገናን እናከብራለን፤ ምክንያቱም ጌታ ተወልዷል።", en: "We celebrate Genna; because the Lord has been born." },
        { am: "በእንግዶች ማረፊያ ቦታ አልነበረም፤ ስለዚህ በበረት አደሩ።", en: "There was no room at the inn; so they stayed in a stable." },
        { am: "ጌታ ንጉሥ ነው፤ ግን በበረት ተወለደ።", en: "The Lord is a king; yet he was born in a stable." },
        { am: "ጾሙ ረጅም ነው፤ ግን ደስታው ትልቅ ነው።", en: "The fast is long; but the joy is great." },
        { am: "ስለ ደስታችን እግዚአብሔርን እናመሰግናለን።", en: "We thank God for our joy." },
      ],
    },
    {
      title: "When, while and after",
      titleAm: "ሲ… ፣ እያ… ፣ ከ… በኋላ",
      explanation:
        "«ሲ…» ማለት when፣ «እያ…» ማለት while (…ing)፣ «ከ… በኋላ» ማለት after፣ «ከ… በፊት» ማለት before ነው። እነዚህ ሁለት ድርጊቶችን በአንድ ዐረፍተ ነገር ያገናኛሉ።",
      tip: "ሲወለድ = when he was born · እያዜሙ = while singing።",
      examples: [
        { am: "ጌታ ሲወለድ መላእክት ዘመሩ።", en: "When the Lord was born, the angels sang." },
        { am: "ካህናት እያዜሙ ቤተ ክርስቲያኑን ይዞራሉ።", en: "The priests go around the church while singing." },
        { am: "ከቅዳሴ በኋላ ጾም እንፈታለን።", en: "After the liturgy we break the fast." },
        { am: "ከመብላታችን በፊት እንጸልያለን።", en: "Before we eat, we pray." },
        { am: "ኮከቡን ሲያዩ በጣም ተደሰቱ።", en: "When they saw the star, they rejoiced greatly." },
      ],
    },
    {
      title: "Reporting what was said",
      titleAm: "የሰው ንግግር መናገር",
      formula: "እንዲህ አለ: «…» / … እንደ… ተናገረ",
      explanation:
        "ሌላ ሰው የተናገረውን ለማስተላለፍ ሁለት መንገድ አለ፦ (1) ቃሉን በትምህርተ ጥቅስ «…» ውስጥ አስገብተን «አለ» ማለት፤ (2) «እንደ…» በመጠቀም፦ እንደተወለደ ነገራቸው። የመላእክቱ ዝማሬ በግእዝ «ስብሐት ለእግዚአብሔር በአርያም ወሰላም በምድር» ይላል።",
      tip: "በአርያም = in the highest · በምድር = on earth።",
      examples: [
        { am: "መልአኩ «አትፍሩ» አላቸው።", en: "The angel said to them, \"Do not be afraid.\"" },
        { am: "መልአኩ መድኃኒት እንደተወለደ ነገራቸው።", en: "The angel told them that a Saviour had been born." },
        { am: "መላእክት «ሰላም በምድር» ብለው ዘመሩ።", en: "The angels sang, \"Peace on earth.\"" },
        { am: "አያቴ ገና ደስታ እንደሆነ ነገረችኝ።", en: "My grandmother told me that Genna is joy." },
        { am: "እናቴ «ምግቡ ደርሷል» አለች።", en: "Mother said, \"The food is ready.\"" },
      ],
    },
    {
      title: "The Genna game",
      titleAm: "የገና ጨዋታ",
      explanation:
        "የገና ጨዋታ በሁለት ቡድኖች የሚካሄድ ባህላዊ ጨዋታ ነው። ተጫዋቾች ጫፉ የተጠማዘዘ ዱላ ይዘው «ሩር» የምትባለውን ትንሽ ኳስ ይመታሉ። በትውፊት እረኞች የጌታን ልደት ሰምተው በደስታ እንደተጫወቱ ይነገራል። «በገና ጨዋታ ጌታ አይቆጣም» የሚል አባባልም አለ፤ በጨዋታ ጊዜ ትልቁም ትንሹም እኩል ነው ማለት ነው።",
      tip: "ቡድን = team · ዱላ = stick · ግብ = goal · አባባል = saying።",
      examples: [
        { am: "ሁለት ቡድኖች የገና ጨዋታ ይጫወታሉ።", en: "Two teams play the Genna game." },
        { am: "ተጫዋቹ ሩሯን በዱላ ይመታል።", en: "The player hits the ball with a stick." },
        { am: "የእኛ ቡድን ጨዋታውን አሸነፈ።", en: "Our team won the game." },
        { am: "በገና ጨዋታ ጌታ አይቆጣም።", en: "In the Genna game even the master does not get angry. (a saying)" },
        { am: "ስንጫወት ጥንቃቄ ማድረግ አለብን።", en: "When we play we must be careful." },
      ],
    },
    {
      title: "Comparing and emphasising",
      titleAm: "ማነጻጸር",
      formula: "ከ… ይበልጥ / ከ… ይልቅ / … ያህል",
      explanation:
        "ለማነጻጸር «ከ… ይበልጥ» (more than)፣ «ከ… ይልቅ» (rather than) እና «እንደ…» (like) እንጠቀማለን። ትኩረት ለመስጠት «በጣም»፣ «ከሁሉ በላይ» (above all) እንላለን።",
      examples: [
        { am: "መስጠት ከመቀበል ይበልጣል።", en: "Giving is greater than receiving." },
        { am: "ይህ ኮከብ ከሁሉም ይበልጥ ያበራል።", en: "This star shines more brightly than all." },
        { am: "ገና እንደ ፋሲካ ታላቅ በዓል ነው።", en: "Like Easter, Genna is a great feast." },
        { am: "ከሁሉ በላይ ፍቅር ያስፈልጋል።", en: "Above all, love is needed." },
        { am: "ለተቸገሩ ማካፈል አለብን።", en: "We must share with those in need." },
      ],
    },
    {
      title: "Put it together: our Genna",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ የአንድ ልጅ የገና በዓል አከባበርን የሚገልጽ አንቀጽ ነው። ያለፈ ጊዜ፣ «ከ… በኋላ»፣ ምክንያት፣ ተደራጊ ግስና ሰላምታ ሁሉ ይገኙበታል። እናንተም ገናን እንዴት እንደምታከብሩ የራሳችሁን አንቀጽ ጻፉ!",
      examples: [
        { am: "በገና ዋዜማ ከቤተሰቤ ጋር ወደ ቤተ ክርስቲያን ሄድኩ።", en: "(1) On Christmas Eve I went to church with my family." },
        { am: "ሌሊቱን ሙሉ ዝማሬና ጸሎት ነበር።", en: "(2) All night there were hymns and prayer." },
        { am: "ከቅዳሴ በኋላ ወደ ቤት ተመልሰን ዶሮ ወጥ በላን።", en: "(3) After the liturgy we went home and ate doro wat." },
        { am: "ጠዋት ለጎረቤቶቻችን «እንኳን አደረሳችሁ» አልን።", en: "(4) In the morning we wished our neighbours a happy holiday." },
        { am: "ከሰዓት በኋላ የገና ጨዋታ ተጫወትን።", en: "(5) In the afternoon we played the Genna game." },
      ],
    },
  ],
  exercises: [
    fill("Genna is a great feast.", "ገና ታላቅ በዓል ___።", "ነው", ["ነው", "ናት", "ናቸው", "ነን"]),
    fill("Mary is the mother of the Lord.", "ማርያም የጌታ እናት ___።", "ናት", ["ናት", "ነው", "ናቸው", "ነኝ"]),
    order("The shepherds are happy.", "እረኞቹ ደስተኞች ናቸው።"),
    order("Genna is celebrated in the month of Tahsas.", "ገና በታኅሣሥ ወር ይከበራል።"),
    fill("Jesus was born in Bethlehem.", "ኢየሱስ በቤተልሔም ___።", "ተወለደ", ["ተወለደ", "ወለደች", "ይወለዳል", "ተወለዱ"]),
    order("Mary gave birth to a son.", "ማርያም ወንድ ልጅ ወለደች።"),
    order("The Magi came from the East.", "ሰብአ ሰገል ከምሥራቅ መጡ።"),
    fill("They went from Nazareth to Bethlehem.", "ከናዝሬት ___ ቤተልሔም ሄዱ።", "ወደ", ["ወደ", "ስለ", "እስከ", "ያለ"]),
    fill("Gold is a sign of kingship.", "ወርቅ የንጉሥነት ___ ነው።", "ምልክት", ["ምልክት", "ምግብ", "ጨዋታ", "ልብስ"]),
    order("The shepherds saw the baby.", "እረኞች ሕፃኑን አዩ።"),
    fill("The fast lasts for forty-three days.", "ጾሙ ለአርባ ሦስት ቀናት ___።", "ይቆያል", ["ይቆያል", "ይበላል", "ይዘመራል", "ይወለዳል"]),
    fill("During the fast we do not eat meat.", "በጾም ጊዜ ሥጋ ___።", "አንበላም", ["አንበላም", "እንበላለን", "አይፈላም", "በላን"]),
    order("Every year we celebrate Genna.", "በየዓመቱ ገናን እናከብራለን።"),
    fill("Hymns are sung all night long.", "ሌሊቱን ሙሉ ዝማሬ ___።", "ይዘመራል", ["ይዘመራል", "ይዘምራሉ", "ዘመርኩ", "ይጋገራል"]),
    order("Where was Jesus born?", "ኢየሱስ የት ተወለደ?"),
    fill("Who gave the shepherds the good news?", "እረኞቹን ___ አበሰራቸው?", "ማን", ["ማን", "የት", "መቼ", "ስንት"]),
    fill("Happy Genna! (to a girl)", "እንኳን ለገና በዓል ___!", "አደረሰሽ", ["አደረሰሽ", "አደረሰህ", "አደረሳችሁ", "አደረሰን"]),
    order("Let us celebrate the feast together.", "አብረን በዓሉን እናክብር።"),
    fill("The Lord is a king; yet he was born in a stable.", "ጌታ ንጉሥ ነው፤ ___ በበረት ተወለደ።", "ግን", ["ግን", "ስለዚህ", "ምክንያቱም", "ወይም"]),
    order("When the Lord was born, the angels sang.", "ጌታ ሲወለድ መላእክት ዘመሩ።"),
    fill("After the liturgy we break the fast.", "ከቅዳሴ ___ ጾም እንፈታለን።", "በኋላ", ["በኋላ", "በፊት", "ጋር", "ውስጥ"]),
    order("The angel told them that a Saviour had been born.", "መልአኩ መድኃኒት እንደተወለደ ነገራቸው።"),
    fill("The player hits the ball with a stick.", "ተጫዋቹ ሩሯን በዱላ ___።", "ይመታል", ["ይመታል", "ትመታለች", "ይመታሉ", "እመታለሁ"]),
    order("Our team won the game.", "የእኛ ቡድን ጨዋታውን አሸነፈ።"),
    order("Giving is greater than receiving.", "መስጠት ከመቀበል ይበልጣል።"),
    fill("We must share with those in need.", "ለተቸገሩ ማካፈል ___።", "አለብን", ["አለብን", "አለብኝ", "አይፈቀድም", "ነበር"]),
  ],
};
