import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const FRIENDSHIP: SentenceLessonEntry = {
  slug: "friendship",
  title: "Friendship",
  titleAm: "ጓደኝነት",
  steps: [
    {
      title: "Meet the friendship words",
      titleAm: "የጓደኝነት ቃላት",
      explanation:
        "እነዚህ ቃላት ስለ ጓደኝነት ለመናገር የሚያስፈልጉን ናቸው። እያንዳንዱን ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት ጓደኛን ማስተዋወቅ፣ መርዳት፣ ይቅርታ መጠየቅና ስለ ጓደኝነት ረጅም ሐሳብ መግለጽ እንማራለን።",
      examples: [
        { am: "ጓደኛ", en: "friend 🤝" },
        { am: "የቅርብ ጓደኛ", en: "close friend" },
        { am: "የክፍል ጓደኛ", en: "classmate" },
        { am: "ጎረቤት", en: "neighbour 🏘️" },
        { am: "እምነት", en: "trust" },
        { am: "ታማኝነት", en: "loyalty" },
        { am: "ሐቀኝነት", en: "honesty" },
        { am: "መከባበር", en: "mutual respect" },
        { am: "ይቅርታ", en: "apology / forgiveness" },
        { am: "ጠብ", en: "quarrel" },
        { am: "ሚስጥር", en: "secret 🤫" },
        { am: "ምክር", en: "advice" },
      ],
    },
    {
      title: "Describing a friend",
      titleAm: "ቅጽሎች",
      formula: "ቅጽል + ጓደኛ",
      explanation:
        "ቅጽል ጓደኛችን ምን ዓይነት እንደሆነ ይነግረናል፤ ሐረግ ለመሥራት ከስሙ በፊት ይመጣል። ሁለት ቅጽሎችን በ«እና» ማገናኘትም እንችላለን፦ ደግ እና ታማኝ ጓደኛ።",
      tip: "ሐረግ ገና ሙሉ ዐረፍተ ነገር አይደለም፤ «ነው» ወይም «ናት» ሲጨመርበት ዐረፍተ ነገር ይሆናል።",
      examples: [
        { am: "ታማኝ ጓደኛ", en: "a loyal friend" },
        { am: "ሐቀኛ ጓደኛ", en: "an honest friend" },
        { am: "ደግ ጎረቤት", en: "a kind neighbour" },
        { am: "ቀልደኛ ልጅ", en: "a funny child" },
        { am: "አዛኝ ጓደኛ", en: "a compassionate friend" },
        { am: "ትሁት ተማሪ", en: "a polite student" },
        { am: "ደግ እና ታማኝ ጓደኛ", en: "a kind and loyal friend" },
      ],
    },
    {
      title: "Who is my friend?",
      titleAm: "ጓደኛዬ ማን ነው?",
      formula: "ባለቤት + ስም / ቅጽል + ነው / ናት",
      explanation:
        "ጓደኛችንን ለማስተዋወቅ «ነው» ወይም «ናት» እንጠቀማለን፤ ግሱ ሁልጊዜ መጨረሻ ላይ ይመጣል። ብዙ ሰዎች ሲሆኑ «ናቸው»፣ እኛ ስንሆን «ነን» እንላለን። «ጓደኛሞች» ማለት እርስ በርስ ጓደኛ የሆኑ ሰዎች ማለት ነው።",
      tip: "ነኝ (እኔ) · ነህ (አንተ) · ነሽ (አንቺ) · ነው (እሱ) · ናት (እሷ) · ነን (እኛ) · ናቸው (እነሱ)።",
      examples: [
        {
          am: "ሳራ የቅርብ ጓደኛዬ ናት።",
          en: "Sara is my close friend.",
          parts: [
            subj("ሳራ", "Sara"),
            noun("የቅርብ ጓደኛዬ", "my close friend"),
            verb("ናት", "is"),
          ],
        },
        {
          am: "ዳዊት ታማኝ ጓደኛዬ ነው።",
          en: "Dawit is my loyal friend.",
          parts: [
            subj("ዳዊት", "Dawit"),
            noun("ታማኝ ጓደኛዬ", "my loyal friend"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "ጓደኛዬ ደግ ነው።",
          en: "My friend is kind.",
          parts: [subj("ጓደኛዬ", "my friend"), adj("ደግ", "kind"), verb("ነው", "is")],
        },
        {
          am: "እኛ ጓደኛሞች ነን።",
          en: "We are friends.",
          parts: [subj("እኛ", "we"), noun("ጓደኛሞች", "friends"), verb("ነን", "are")],
        },
        {
          am: "እነሱ የክፍል ጓደኛሞች ናቸው።",
          en: "They are classmates.",
          parts: [
            subj("እነሱ", "they"),
            noun("የክፍል ጓደኛሞች", "classmates"),
            verb("ናቸው", "are"),
          ],
        },
        {
          am: "ጎረቤታችን ደግ ሰው ነው።",
          en: "Our neighbour is a kind person.",
        },
      ],
    },
    {
      title: "What does my friend do?",
      titleAm: "ባለቤት + ግስ",
      formula: "ባለቤት + ግስ",
      explanation:
        "ግስ አንድ ሰው ምን እንደሚያደርግ ይነግረናል። ለ«እሱ» ግሱ በ«ይ» ይጀምራል፤ ለ«እሷ» በ«ት»፤ ለ«እኛ» በ«እን»፤ ለ«እኔ» በ«እ» ይጀምራል። ከአንድ በላይ ሰዎች ሲሆኑ ግሱ በ«ሉ» ይጨርሳል።",
      tip: "ምሳሌ ግሶች፦ ይጫወታል ፣ ይስቃል ፣ ይረዳል ፣ ታዳምጣለች ፣ እንጫወታለን።",
      examples: [
        {
          am: "ጓደኛዬ ይስቃል።",
          en: "My friend laughs.",
          parts: [subj("ጓደኛዬ", "my friend"), verb("ይስቃል", "laughs")],
        },
        {
          am: "ጓደኞቼ ይጫወታሉ።",
          en: "My friends play.",
          parts: [subj("ጓደኞቼ", "my friends"), verb("ይጫወታሉ", "play")],
        },
        {
          am: "ሳራ ታዳምጣለች።",
          en: "Sara listens.",
          parts: [subj("ሳራ", "Sara"), verb("ታዳምጣለች", "listens")],
        },
        {
          am: "ዳዊት ይረዳል።",
          en: "Dawit helps.",
          parts: [subj("ዳዊት", "Dawit"), verb("ይረዳል", "helps")],
        },
        {
          am: "እኔና ጓደኛዬ እንጫወታለን።",
          en: "My friend and I play.",
          parts: [
            subj("እኔና ጓደኛዬ", "my friend and I"),
            verb("እንጫወታለን", "play"),
          ],
        },
        {
          am: "ጓደኛዬ ይመጣል።",
          en: "My friend is coming.",
          parts: [subj("ጓደኛዬ", "my friend"), verb("ይመጣል", "comes")],
        },
      ],
    },
    {
      title: "Who or what is the action about?",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ባለቤት + ተሳቢ(ን) + ግስ",
      explanation:
        "ድርጊቱ የሚደረግበትን ሰው ወይም ነገር ተሳቢ እንለዋለን። ተሳቢው የታወቀ ሰው ሲሆን «ን» እንጨምርበታለን፦ ጓደኛዬን። ያልታወቀ ተራ ነገር ሲሆን ደግሞ ቅጥያ አያስፈልግም፦ ምክር እሰጣለሁ።",
      tip: "ቅደም ተከተሉ ሁልጊዜ ባለቤት → ተሳቢ → ግስ ነው።",
      examples: [
        {
          am: "ጓደኛዬን እወዳለሁ።",
          en: "I love my friend.",
          parts: [obj("ጓደኛዬን", "my friend"), verb("እወዳለሁ", "I love")],
        },
        {
          am: "ጓደኛዬን እረዳለሁ።",
          en: "I help my friend.",
          parts: [obj("ጓደኛዬን", "my friend"), verb("እረዳለሁ", "I help")],
        },
        {
          am: "ሚስጥር እጠብቃለሁ።",
          en: "I keep secrets.",
          parts: [obj("ሚስጥር", "secrets"), verb("እጠብቃለሁ", "I keep")],
        },
        {
          am: "ጓደኛዬ ምክሬን ይሰማል።",
          en: "My friend listens to my advice.",
          parts: [
            subj("ጓደኛዬ", "my friend"),
            obj("ምክሬን", "my advice"),
            verb("ይሰማል", "listens to"),
          ],
        },
        {
          am: "ሳራ ዳዊትን ትረዳዋለች።",
          en: "Sara helps Dawit.",
          parts: [
            subj("ሳራ", "Sara"),
            obj("ዳዊትን", "Dawit"),
            verb("ትረዳዋለች", "helps him"),
          ],
        },
        {
          am: "ጓደኛዬን አመሰግናለሁ።",
          en: "I thank my friend.",
          parts: [obj("ጓደኛዬን", "my friend"), verb("አመሰግናለሁ", "I thank")],
        },
      ],
    },
    {
      title: "With, for and to",
      titleAm: "ጋር ፣ ለ",
      explanation:
        "«ከ… ጋር» ማለት «አብሮ» ማለት ነው፦ ከጓደኛዬ ጋር። «ለ» ደግሞ ድርጊቱ ለማን እንደሆነ ይናገራል፦ ለጓደኛዬ። ሁለቱም ቅድመ ቅጥያዎች ከስሙ ጋር ይጣበቃሉ፤ «ጋር» ግን ከስሙ በኋላ ተለይቶ ይቀመጣል።",
      tip: "ከጓደኛዬ ጋር = with my friend · ለጓደኛዬ = for my friend።",
      examples: [
        {
          am: "ከጓደኛዬ ጋር እጫወታለሁ።",
          en: "I play with my friend.",
          parts: [
            other("ከጓደኛዬ ጋር", "with my friend"),
            verb("እጫወታለሁ", "I play"),
          ],
        },
        {
          am: "ከሳራ ጋር እማራለሁ።",
          en: "I study with Sara.",
          parts: [other("ከሳራ ጋር", "with Sara"), verb("እማራለሁ", "I study")],
        },
        {
          am: "ለጓደኛዬ ስጦታ እሰጣለሁ።",
          en: "I give a gift to my friend.",
          parts: [
            other("ለጓደኛዬ", "to my friend"),
            obj("ስጦታ", "a gift"),
            verb("እሰጣለሁ", "I give"),
          ],
        },
        {
          am: "ለዳዊት መጽሐፍ አበድራለሁ።",
          en: "I lend a book to Dawit.",
          parts: [
            other("ለዳዊት", "to Dawit"),
            obj("መጽሐፍ", "a book"),
            verb("አበድራለሁ", "I lend"),
          ],
        },
        {
          am: "ምግቤን ለጓደኛዬ አካፍላለሁ።",
          en: "I share my food with my friend.",
          parts: [
            obj("ምግቤን", "my food"),
            other("ለጓደኛዬ", "with my friend"),
            verb("አካፍላለሁ", "I share"),
          ],
        },
        {
          am: "ከጓደኞቼ ጋር እግር ኳስ እጫወታለሁ።",
          en: "I play football with my friends.",
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "«ማን» ስለ ሰው፣ «ስንት» ስለ ብዛት፣ «መቼ» ስለ ጊዜ፣ «ለምን» ስለ ምክንያት፣ «እንዴት» ስለ ሁኔታ ለመጠየቅ ይጠቅማሉ። የጥያቄ ቃሉ ብዙ ጊዜ በዐረፍተ ነገሩ መጀመሪያ ወይም ከግሱ በፊት ይመጣል። ድምፅን ከፍ በማድረግ «?» እንጽፋለን።",
      tip: "ለወንድ «-ህ»፣ ለሴት «-ሽ»፣ ለብዙ ሰዎች «-ችሁ» ቅጥያ እንጠቀማለን።",
      examples: [
        {
          am: "ጓደኝነት ምንድን ነው?",
          en: "What is friendship?",
        },
        {
          am: "ስንት ጓደኞች አሉህ?",
          en: "How many friends do you have? (to a boy)",
        },
        {
          am: "ከማን ጋር ትጫወታለህ?",
          en: "Who do you play with? (to a boy)",
        },
        {
          am: "ጓደኛህን እንዴት ትረዳዋለህ?",
          en: "How do you help your friend? (to a boy)",
        },
        {
          am: "ለምን ይቅርታ ጠየቅህ?",
          en: "Why did you apologise? (to a boy)",
        },
        {
          am: "መቼ ትገናኛላችሁ?",
          en: "When do you meet? (to several people)",
        },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አለመሆንና አለማድረግ",
      explanation:
        "«ነው»ን ለመካድ «አይደለም» እንላለን። ድርጊትን ለመካድ ደግሞ ግሱን በ«አይ… ም» (ለእሱ) ወይም በ«አል… ም» (ለእኔ) እንከብበዋለን፦ ይዋሻል → አይዋሽም፤ እዋሻለሁ → አልዋሽም። ለእሷ «አት… ም» ይሆናል።",
      tip: "«ሳል…» ማለት «ሳላደርግ» ማለት ነው፦ ሳልጠይቅ = without asking።",
      examples: [
        {
          am: "ጓደኛዬ አይዋሽም።",
          en: "My friend does not lie.",
          parts: [subj("ጓደኛዬ", "my friend"), verb("አይዋሽም", "does not lie")],
        },
        {
          am: "እኔ አልዋሽም።",
          en: "I do not lie.",
          parts: [subj("እኔ", "I"), verb("አልዋሽም", "do not lie")],
        },
        {
          am: "ጓደኛዬን አልተውም።",
          en: "I will not abandon my friend.",
          parts: [obj("ጓደኛዬን", "my friend"), verb("አልተውም", "I will not abandon")],
        },
        {
          am: "ሚስጥር አልናገርም።",
          en: "I do not tell secrets.",
          parts: [obj("ሚስጥር", "secrets"), verb("አልናገርም", "I do not tell")],
        },
        {
          am: "ዳዊት ጓደኛውን አይጎዳም።",
          en: "Dawit does not hurt his friend.",
        },
        {
          am: "ቅናት ጥሩ ባሕርይ አይደለም።",
          en: "Jealousy is not a good trait.",
        },
      ],
    },
    {
      title: "What happened? The past",
      titleAm: "ያለፈ ጊዜ",
      explanation:
        "ቀደም ብለው ለተከናወኑ ነገሮች ግሱ ይለወጣል፦ ይረዳል → ረዳ፤ ይጫወታል → ተጫወተ። ለእኔ በ«ሁ» ወይም በ«ኩ» ይጨርሳል፦ ተጫወትኩ። «ትናንት»፣ «ዛሬ ጠዋት» የሚሉ የጊዜ ቃላትን መጨመር እንችላለን።",
      examples: [
        {
          am: "ትናንት ከጓደኛዬ ጋር ተጫወትኩ።",
          en: "Yesterday I played with my friend.",
        },
        {
          am: "ጓደኛዬ ረዳኝ።",
          en: "My friend helped me.",
          parts: [subj("ጓደኛዬ", "my friend"), verb("ረዳኝ", "helped me")],
        },
        {
          am: "ዳዊት ሚስጥሬን ጠበቀ።",
          en: "Dawit kept my secret.",
          parts: [
            subj("ዳዊት", "Dawit"),
            obj("ሚስጥሬን", "my secret"),
            verb("ጠበቀ", "kept"),
          ],
        },
        {
          am: "ሳራ ይቅርታ ጠየቀች።",
          en: "Sara apologised.",
          parts: [subj("ሳራ", "Sara"), obj("ይቅርታ", "an apology"), verb("ጠየቀች", "asked")],
        },
        {
          am: "ተጣላን፣ ከዚያም ታረቅን።",
          en: "We quarrelled, and then we made peace.",
        },
      ],
    },
    {
      title: "Tomorrow, always and every day",
      titleAm: "መጪና ልማዳዊ ጊዜ",
      explanation:
        "ወደፊት የሚሆነውን ለመናገር «ነገ» የሚለውን ቃል እንጠቀማለን፤ ግሱም አሁን ካለው አይለይም። ልማድን ለመግለጽ «ሁልጊዜ» (always)፣ «በየቀኑ» (every day)፣ «አንዳንድ ጊዜ» (sometimes) እንላለን። የጊዜ ቃሉ ብዙ ጊዜ በዐረፍተ ነገሩ መጀመሪያ ይቀመጣል።",
      tip: "ትናንት = yesterday · ዛሬ = today · ነገ = tomorrow።",
      examples: [
        {
          am: "ነገ ጓደኛዬን እጎበኛለሁ።",
          en: "Tomorrow I will visit my friend.",
          parts: [
            other("ነገ", "tomorrow"),
            obj("ጓደኛዬን", "my friend"),
            verb("እጎበኛለሁ", "I will visit"),
          ],
        },
        {
          am: "ሁልጊዜ አብረን እንማራለን።",
          en: "We always study together.",
        },
        {
          am: "በየቀኑ እንገናኛለን።",
          en: "We meet every day.",
        },
        {
          am: "በበዓል ጓደኞቼን እጋብዛለሁ።",
          en: "At the holiday I invite my friends.",
        },
        {
          am: "አንዳንድ ጊዜ ጓደኛዬ ይቀልዳል።",
          en: "Sometimes my friend jokes.",
        },
      ],
    },
    {
      title: "Joining ideas and giving reasons",
      titleAm: "ማያያዣና ምክንያት",
      explanation:
        "«እና» ሁለት ሐሳቦችን ያገናኛል፤ «ግን» ተቃራኒ ሐሳብን ያሳያል፤ «ምክንያቱም» ምክንያት ይሰጣል፤ «ስለዚህ» ውጤትን ያሳያል። ምክንያቱን ወይም ውጤቱን ከድርብ ሰረዝ «፤» በኋላ እናስቀምጣለን።",
      tip: "ምክንያት = reason (because) · ውጤት = result (so)።",
      examples: [
        {
          am: "ሳራ ደግ ናት፤ ስለዚህ ብዙ ጓደኞች አሏት።",
          en: "Sara is kind; so she has many friends.",
        },
        {
          am: "ጓደኛዬን እወደዋለሁ፤ ምክንያቱም ታማኝ ነው።",
          en: "I love my friend; because he is loyal.",
        },
        {
          am: "ተጣላን፣ ግን ተስማማን።",
          en: "We quarrelled, but we agreed.",
        },
        {
          am: "ዳዊት ቀልደኛ ነው፣ ደግሞም ደግ ነው።",
          en: "Dawit is funny, and also kind.",
        },
        {
          am: "ሚስጥሬን ነገርኩት፤ ምክንያቱም አምነዋለሁ።",
          en: "I told him my secret; because I trust him.",
        },
      ],
    },
    {
      title: "When, if and until",
      titleAm: "ሲ… ፣ ከ… ፣ እስከ…",
      explanation:
        "ሁለት ድርጊቶችን በጊዜ ወይም በሁኔታ ለማያያዝ ግሱ ላይ ቅጥያ እንጨምራለን። «ሲ…» ማለት «በሆነ ጊዜ» ነው፦ ሲያዝን። «ከ…» ደግሞ «ቢሆን» (if) ማለት ነው፦ ከፈለግህ። «እስኪ… ድረስ» ማለት «እስከዚያ ጊዜ» (until) ነው፦ እስኪመጣ ድረስ።",
      tip: "ሲ… = when · ከ… = if · እስኪ… ድረስ = until።",
      examples: [
        {
          am: "ጓደኛዬ ሲያዝን አዳምጠዋለሁ።",
          en: "When my friend is sad, I listen to him.",
        },
        {
          am: "ጓደኛ ከፈለግህ ጓደኛ ሁን።",
          en: "If you want a friend, be a friend. (to a boy)",
        },
        {
          am: "ጓደኛዬ እስኪመጣ ድረስ እጠብቃለሁ።",
          en: "I wait until my friend comes.",
        },
        {
          am: "ሲጣሉ ሽማግሌዎች ያስታርቋቸዋል።",
          en: "When they quarrel, elders reconcile them.",
        },
        {
          am: "ጓደኛዬ ከደከመው እረዳዋለሁ።",
          en: "If my friend is tired, I help him.",
        },
      ],
    },
    {
      title: "Must, should and in order to",
      titleAm: "አለብኝ ፣ ይገባል ፣ ለ…",
      explanation:
        "ግዴታን ለመግለጽ «መ…» ቅርጽ ያለውን ግስ ከ«አለብኝ» (እኔ)፣ «አለብን» (እኛ) ወይም «ይገባል» (ተገቢ ነው) ጋር እናጣምራለን፦ መርዳት አለብኝ። ዓላማን ለመግለጽ «ለማ…» እንላለን፦ ለመርዳት። ክልክል ሲሆን «አይገባም» እንላለን።",
      tip: "መርዳት አለብኝ = I must help · መርዳት ይገባል = one should help · መርዳት አይገባም = one should not help።",
      examples: [
        {
          am: "ጓደኛን ማክበር አለብን።",
          en: "We must respect a friend.",
        },
        {
          am: "እውነት መናገር አለብኝ።",
          en: "I must tell the truth.",
        },
        {
          am: "ሚስጥር መጠበቅ ይገባል።",
          en: "One should keep secrets.",
        },
        {
          am: "ጓደኛን መተው አይገባም።",
          en: "One should not abandon a friend.",
        },
        {
          am: "ጓደኛዬን ለመርዳት ወደ ቤቱ ሄድኩ።",
          en: "I went to his house to help my friend.",
        },
        {
          am: "ከመጣላት መታረቅ ይሻላል።",
          en: "Making peace is better than quarrelling.",
        },
      ],
    },
    {
      title: "Each other",
      titleAm: "እርስ በርስ",
      explanation:
        "ሁለት ወይም ከዚያ በላይ ሰዎች አንዳቸው ለሌላቸው አንድ ነገር ሲያደርጉ «እርስ በርስ» እንላለን። ግሱ ብዙ ጊዜ በ«ተ…» ወይም በ«እን…» ይጀምራል፦ እንከባበራለን፣ እንረዳዳለን፣ እንተባበራለን።",
      tip: "እንከባበራለን = we respect each other · እንረዳዳለን = we help each other · እንተባበራለን = we cooperate።",
      examples: [
        {
          am: "ጓደኛሞች እርስ በርሳቸው ይከባበራሉ።",
          en: "Friends respect each other.",
        },
        {
          am: "እኔና ዳዊት እንረዳዳለን።",
          en: "Dawit and I help each other.",
        },
        {
          am: "በክፍል ውስጥ እንተባበራለን።",
          en: "We cooperate in the classroom.",
        },
        {
          am: "ጓደኛሞች ሐሳባቸውን ይካፈላሉ።",
          en: "Friends share their thoughts.",
        },
        {
          am: "እርስ በርስ መተማመን ጓደኝነትን ያጠነክራል።",
          en: "Trusting each other makes friendship stronger.",
        },
      ],
    },
    {
      title: "Put it together: true friendship",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ ስለ እውነተኛ ጓደኝነት የተጻፈ አንቀጽ ነው። በዚህ ትምህርት የተማርናቸውን ሁሉ ይጠቀማል፦ ማስተዋወቅ፣ ባለቤት + ተሳቢ + ግስ፣ ያለፈ ጊዜ፣ ምክንያት፣ ግዴታና እርስ በርስ። ስለ የቅርብ ጓደኛችሁ የራሳችሁን አንቀጽ ጻፉ!",
      examples: [
        { am: "ዳዊት የቅርብ ጓደኛዬ ነው።", en: "(1) Dawit is my close friend." },
        { am: "ከልጅነታችን ጀምሮ አብረን እንጫወታለን።", en: "(2) Since childhood we have played together." },
        { am: "ትናንት የቤት ሥራዬን ረዳኝ።", en: "(3) Yesterday he helped me with my homework." },
        { am: "እኔም ሚስጥሩን እጠብቃለሁ።", en: "(4) And I keep his secrets." },
        { am: "ጓደኝነት እምነትና መከባበር ይፈልጋል።", en: "(5) Friendship needs trust and respect." },
      ],
    },
  ],
  exercises: [
    fill("Dawit is my loyal friend.", "ዳዊት ታማኝ ጓደኛዬ ___።", "ነው", ["ነው", "ናት", "ነኝ", "ናቸው"]),
    fill("Sara is my close friend.", "ሳራ የቅርብ ጓደኛዬ ___።", "ናት", ["ናት", "ነው", "ነን", "ነህ"]),
    order("We are friends.", "እኛ ጓደኛሞች ነን።"),
    order("I help my friend.", "ጓደኛዬን እረዳለሁ።"),
    fill("I keep secrets.", "ሚስጥር ___።", "እጠብቃለሁ", ["እጠብቃለሁ", "ይጠብቃል", "ትጠብቃለች", "እንጠብቃለን"]),
    order("I play with my friend.", "ከጓደኛዬ ጋር እጫወታለሁ።"),
    fill("I give a gift to my friend.", "___ ስጦታ እሰጣለሁ።", "ለጓደኛዬ", ["ለጓደኛዬ", "ከጓደኛዬ", "ጓደኛዬን", "በጓደኛዬ"]),
    order("How many friends do you have? (to a boy)", "ስንት ጓደኞች አሉህ?"),
    fill("My friend does not lie.", "ጓደኛዬ ___።", "አይዋሽም", ["አይዋሽም", "አልዋሽም", "ይዋሻል", "አይደለም"]),
    order("Yesterday I played with my friend.", "ትናንት ከጓደኛዬ ጋር ተጫወትኩ።"),
    fill("My friend helped me.", "ጓደኛዬ ___።", "ረዳኝ", ["ረዳኝ", "ይረዳል", "እረዳለሁ", "ትረዳለች"]),
    order("Sara apologised.", "ሳራ ይቅርታ ጠየቀች።"),
    fill("Sara is kind; so she has many friends.", "ሳራ ደግ ናት፤ ___ ብዙ ጓደኞች አሏት።", "ስለዚህ", ["ስለዚህ", "ግን", "ምክንያቱም", "ወይም"]),
    fill("I love my friend; because he is loyal.", "ጓደኛዬን እወደዋለሁ፤ ___ ታማኝ ነው።", "ምክንያቱም", ["ምክንያቱም", "ስለዚህ", "ግን", "እና"]),
    order("Making peace is better than quarrelling.", "ከመጣላት መታረቅ ይሻላል።"),
    fill("We must respect a friend.", "ጓደኛን ማክበር ___።", "አለብን", ["አለብን", "አለብኝ", "አይገባም", "ነው"]),
    order("One should not abandon a friend.", "ጓደኛን መተው አይገባም።"),
    fill("Friends respect each other.", "ጓደኛሞች እርስ በርሳቸው ___።", "ይከባበራሉ", ["ይከባበራሉ", "ይተኛል", "እንጫወታለን", "አይዋሽም"]),
  ],
};
