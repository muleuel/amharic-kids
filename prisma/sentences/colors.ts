import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const COLORS: SentenceLessonEntry = {
  slug: "colors",
  title: "Colors",
  titleAm: "ቀለማት",
  steps: [
    {
      title: "Meet the color words",
      titleAm: "የቀለም ስሞች",
      explanation:
        "የቀለም ቃላት ቅጽሎች ናቸው፤ አንድ ነገር ምን እንደሚመስል ይነግሩናል። በዚህ ትምህርት ሐረጎችን፣ ዐረፍተ ነገሮችን፣ ጥያቄዎችንና አንድ አንቀጽ ለመሥራት እንጠቀምባቸዋለን።",
      tip: "ብርቱካናማ የሚለው የቀለም ስም ከብርቱካን ፍሬ የተወሰደ ነው — ለዚህ ነው ድምፃቸው ተመሳሳይ የሆነው!",
      examples: [
        { am: "ቀይ", en: "red 🔴" },
        { am: "ሰማያዊ", en: "blue 🔵" },
        { am: "ቢጫ", en: "yellow 🟡" },
        { am: "አረንጓዴ", en: "green 🟢" },
        { am: "ጥቁር", en: "black ⚫" },
        { am: "ነጭ", en: "white ⚪" },
        { am: "ብርቱካናማ", en: "orange 🟠" },
        { am: "ሮዝ", en: "pink 💗" },
      ],
    },
    {
      title: "Color + thing",
      titleAm: "ቀለም + ስም",
      formula: "ቀለም + ስም",
      explanation:
        "ቀለም ከስሙ በፊት ይመጣል። ሁለት ቃላት አብረው ሲመጡ ሐረግ ይሆናሉ።",
      examples: [
        {
          am: "ቀይ ፖም",
          en: "a red apple",
          parts: [adj("ቀይ", "red"), noun("ፖም", "apple")],
        },
        {
          am: "ቢጫ ሙዝ",
          en: "a yellow banana",
          parts: [adj("ቢጫ", "yellow"), noun("ሙዝ", "banana")],
        },
        {
          am: "ጥቁር ድመት",
          en: "a black cat",
          parts: [adj("ጥቁር", "black"), noun("ድመት", "cat")],
        },
        {
          am: "አረንጓዴ ቅጠል",
          en: "a green leaf",
          parts: [adj("አረንጓዴ", "green"), noun("ቅጠል", "leaf")],
        },
        {
          am: "ነጭ ደመና",
          en: "a white cloud",
          parts: [adj("ነጭ", "white"), noun("ደመና", "cloud")],
        },
        {
          am: "ሰማያዊ ሰማይ",
          en: "a blue sky",
          parts: [adj("ሰማያዊ", "blue"), noun("ሰማይ", "sky")],
        },
      ],
    },
    {
      title: "This … is …",
      titleAm: "ይህ … ነው",
      formula: "ይህ + ስም + ቀለም + ነው",
      explanation:
        "አሁን ሐረጉን ወደ ዐረፍተ ነገር እንቀይረዋለን፦ ነገሩን እንጠራለን፣ ቀለሙን እንናገራለን፣ በ«ነው» እንጨርሳለን። ለሴት ደግሞ በ«ናት» እንጨርሳለን።",
      examples: [
        {
          am: "ይህ ፖም ቀይ ነው።",
          en: "This apple is red.",
          parts: [other("ይህ", "this"), subj("ፖም", "apple"), adj("ቀይ", "red"), verb("ነው", "is")],
        },
        {
          am: "ይህ ሙዝ ቢጫ ነው።",
          en: "This banana is yellow.",
          parts: [other("ይህ", "this"), subj("ሙዝ", "banana"), adj("ቢጫ", "yellow"), verb("ነው", "is")],
        },
        {
          am: "ይህ ወተት ነጭ ነው።",
          en: "This milk is white.",
          parts: [other("ይህ", "this"), subj("ወተት", "milk"), adj("ነጭ", "white"), verb("ነው", "is")],
        },
        {
          am: "ይህች ድመት ጥቁር ናት።",
          en: "This cat is black.",
          parts: [
            other("ይህች", "this (f.)"),
            subj("ድመት", "cat"),
            adj("ጥቁር", "black"),
            verb("ናት", "is (f.)"),
          ],
        },
      ],
    },
    {
      title: "One or many? ነው, ናት, ናቸው",
      titleAm: "ነው ፣ ናት ፣ ናቸው",
      explanation:
        "በመጨረሻ ላይ የምናስቀምጠው ትንሽ ቃል ከምናወራው ነገር ጋር መስማማት አለበት፦ ለአንድ ወንድ ነገር «ነው»፣ ለአንዲት ሴት «ናት»፣ ለብዙ ነገሮች ደግሞ «ናቸው»። «ኡ» ወይም «ው» ቅጥያ የታወቀን ነገር ያሳያል፤ «ዎች» ወይም «ኦች» ደግሞ ብዙ ቁጥርን።",
      examples: [
        {
          am: "ፖሙ ቀይ ነው።",
          en: "The apple is red.",
          parts: [subj("ፖሙ", "the apple"), adj("ቀይ", "red"), verb("ነው", "is")],
        },
        {
          am: "ድመቷ ጥቁር ናት።",
          en: "The cat is black.",
          parts: [subj("ድመቷ", "the cat"), adj("ጥቁር", "black"), verb("ናት", "is (f.)")],
        },
        {
          am: "ፖሞቹ ቀይ ናቸው።",
          en: "The apples are red.",
          parts: [subj("ፖሞቹ", "the apples"), adj("ቀይ", "red"), verb("ናቸው", "are")],
        },
        {
          am: "ወፎቹ ሰማያዊ ናቸው።",
          en: "The birds are blue.",
          parts: [subj("ወፎቹ", "the birds"), adj("ሰማያዊ", "blue"), verb("ናቸው", "are")],
        },
      ],
    },
    {
      title: "The color of…",
      titleAm: "የ … ቀለም",
      formula: "የ + ስም + ቀለም + ቀለም + ነው",
      explanation:
        "«የ» የሚለው ቅድመ ቅጥያ ባለቤትነትን ወይም ግንኙነትን ያሳያል፤ ከስሙ ፊት ይጣበቃል፦ የሰማይ ቀለም ማለት የሰማይ የሆነ ቀለም ማለት ነው። አንድ ነገር በተለምዶ ምን ዓይነት ቀለም እንዳለው የምንናገረው በዚህ መንገድ ነው።",
      examples: [
        {
          am: "የሰማይ ቀለም ሰማያዊ ነው።",
          en: "The color of the sky is blue.",
          parts: [
            other("የሰማይ", "of the sky"),
            subj("ቀለም", "color"),
            adj("ሰማያዊ", "blue"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "የሣር ቀለም አረንጓዴ ነው።",
          en: "The color of grass is green.",
          parts: [
            other("የሣር", "of grass"),
            subj("ቀለም", "color"),
            adj("አረንጓዴ", "green"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "የሙዝ ቀለም ቢጫ ነው።",
          en: "The color of a banana is yellow.",
          parts: [
            other("የሙዝ", "of a banana"),
            subj("ቀለም", "color"),
            adj("ቢጫ", "yellow"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "የወተት ቀለም ነጭ ነው።",
          en: "The color of milk is white.",
          parts: [
            other("የወተት", "of milk"),
            subj("ቀለም", "color"),
            adj("ነጭ", "white"),
            verb("ነው", "is"),
          ],
        },
      ],
    },
    {
      title: "Asking about color",
      titleAm: "ጥያቄ",
      explanation:
        "ለመጠየቅ «ምንድን ነው» ወይም «ምን ቀለም» እንላለን። «አዎ» ወይም «አይደለም» ለሚያስመልሱ ጥያቄዎች ቃላቱ እንደ ዐረፍተ ነገር ናቸው፤ ድምፃችንን ከፍ እናደርጋለን፤ «?» እንጽፋለን። መልሱ «አዎ» (እውነት ነው) ወይም «አይደለም» ይሆናል።",
      examples: [
        {
          am: "የፖም ቀለም ምንድን ነው?",
          en: "What is the color of an apple?",
          parts: [
            other("የፖም", "of an apple"),
            subj("ቀለም", "color"),
            other("ምንድን", "what"),
            verb("ነው", "is"),
          ],
        },
        { am: "የፖም ቀለም ቀይ ነው።", en: "(Answer) The color of an apple is red." },
        { am: "ሙዝ ምን ቀለም አለው?", en: "What color does a banana have?" },
        { am: "ሙዝ ቢጫ ቀለም አለው።", en: "(Answer) A banana has a yellow color." },
        { am: "ፖሙ ቀይ ነው?", en: "Is the apple red?" },
        { am: "አዎ፣ ቀይ ነው።", en: "(Answer) Yes, it is red." },
        { am: "አይደለም፣ አረንጓዴ ነው።", en: "(Answer) No, it is green." },
      ],
    },
    {
      title: "Two or three colors",
      titleAm: "ማያያዣ ቃላት",
      explanation:
        "ቀለሞችን በ«እና» ወይም በነጠላ ሰረዝ «፣» እናገናኛለን። «ግን» ሁለት ሐሳቦችን ለማነጻጸር፣ «ምክንያቱም» ደግሞ ምክንያት ለመስጠት ያገለግላሉ፤ ምክንያቱን ከድርብ ሰረዝ «፤» በኋላ እናስቀምጠዋለን።",
      examples: [
        {
          am: "የኢትዮጵያ ባንዲራ አረንጓዴ፣ ቢጫ እና ቀይ ነው።",
          en: "The Ethiopian flag is green, yellow and red.",
          parts: [
            subj("የኢትዮጵያ ባንዲራ", "the Ethiopian flag"),
            adj("አረንጓዴ፣", "green,"),
            adj("ቢጫ", "yellow"),
            other("እና", "and"),
            adj("ቀይ", "red"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "ድመቷ ጥቁር እና ነጭ ናት።",
          en: "The cat is black and white.",
          parts: [
            subj("ድመቷ", "the cat"),
            adj("ጥቁር", "black"),
            other("እና", "and"),
            adj("ነጭ", "white"),
            verb("ናት", "is (f.)"),
          ],
        },
        {
          am: "ሸሚዙ ነጭ ነው፣ ሱሪው ግን ጥቁር ነው።",
          en: "The shirt is white, but the trousers are black.",
        },
        {
          am: "ቀይ ቀለም እወዳለሁ፤ ምክንያቱም ደማቅ ነው።",
          en: "I like the color red; because it is bright.",
        },
      ],
    },
    {
      title: "Liking colors",
      titleAm: "እወዳለሁ",
      formula: "ቀለም + እወዳለሁ",
      explanation:
        "«እወዳለሁ» መውደድን ያሳያል፤ አለመውደድን ደግሞ «አልወድም» እንላለን። ወንድ ልጅን «የትኛውን ቀለም ትወዳለህ?» ብለን እንጠይቃለን፤ «ን» ቅጥያው የሚወደውን ነገር ያመለክታል።",
      examples: [
        {
          am: "ቀይ ቀለም እወዳለሁ።",
          en: "I like the color red.",
          parts: [adj("ቀይ", "red"), obj("ቀለም", "color"), verb("እወዳለሁ", "I like")],
        },
        {
          am: "ሰማያዊ ቀለም እወዳለሁ።",
          en: "I like the color blue.",
          parts: [adj("ሰማያዊ", "blue"), obj("ቀለም", "color"), verb("እወዳለሁ", "I like")],
        },
        { am: "የትኛውን ቀለም ትወዳለህ?", en: "Which color do you like? (to a boy)" },
        {
          am: "ሮዝ ቀለም እወዳለሁ፣ ጥቁር ግን አልወድም።",
          en: "I like pink, but I do not like black.",
        },
      ],
    },
    {
      title: "Wearing and holding colors",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ባለቤት + ቀለም + ስም + ግስ",
      explanation:
        "አሁን የቀለም ሐረጉን እንደ ተሳቢ እንጠቀማለን። ቅደም ተከተሉ አሁንም ባለቤት፣ ተሳቢ፣ ግስ ነው፤ የቀለሙ ሐረግ (ቀለም + ስም) ከግሱ በፊት በአንድ ላይ ይቆያል።",
      examples: [
        {
          am: "እናቴ ነጭ ልብስ ትለብሳለች።",
          en: "My mother wears white clothes.",
          parts: [
            subj("እናቴ", "my mother"),
            obj("ነጭ ልብስ", "white clothes"),
            verb("ትለብሳለች", "wears (f.)"),
          ],
        },
        {
          am: "ወንድሜ ሰማያዊ ሸሚዝ ይለብሳል።",
          en: "My brother wears a blue shirt.",
          parts: [
            subj("ወንድሜ", "my brother"),
            obj("ሰማያዊ ሸሚዝ", "a blue shirt"),
            verb("ይለብሳል", "wears"),
          ],
        },
        {
          am: "ልጁ ቀይ ኳስ ይጫወታል።",
          en: "The boy plays with a red ball.",
          parts: [
            subj("ልጁ", "the boy"),
            obj("ቀይ ኳስ", "a red ball"),
            verb("ይጫወታል", "plays"),
          ],
        },
        {
          am: "እኔ ቢጫ አበባ እወዳለሁ።",
          en: "I like yellow flowers.",
          parts: [
            subj("እኔ", "I"),
            obj("ቢጫ አበባ", "yellow flowers"),
            verb("እወዳለሁ", "I like"),
          ],
        },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አሉታዊ አረፍተ ነገር",
      explanation:
        "ከ«ነው» ይልቅ በመጨረሻ ላይ «አይደለም» እናስቀምጣለን። ለሴት «አይደለችም»፣ ለብዙ «አይደሉም» ይሆናል። ብዙ ጊዜ መጀመሪያ ምን እንዳልሆነ፣ ቀጥሎ ምን እንደሆነ እንናገራለን።",
      examples: [
        {
          am: "ሣሩ ቀይ አይደለም።",
          en: "The grass is not red.",
          parts: [subj("ሣሩ", "the grass"), adj("ቀይ", "red"), verb("አይደለም", "is not")],
        },
        {
          am: "ደመናው ጥቁር አይደለም፣ ነጭ ነው።",
          en: "The cloud is not black, it is white.",
        },
        {
          am: "ድመቷ ነጭ አይደለችም።",
          en: "The cat is not white.",
          parts: [subj("ድመቷ", "the cat"), adj("ነጭ", "white"), verb("አይደለችም", "is not (f.)")],
        },
        {
          am: "ፖሞቹ አረንጓዴ አይደሉም።",
          en: "The apples are not green.",
          parts: [subj("ፖሞቹ", "the apples"), adj("አረንጓዴ", "green"), verb("አይደሉም", "are not")],
        },
      ],
    },
    {
      title: "Put it together: a paragraph",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ስለ ቀለም የተጻፉትን እነዚህን ሁለት አጫጭር አንቀጾች አንብቡ። እያንዳንዱ ዐረፍተ ነገር አንድ አዲስ መረጃ ይጨምራል። ከዚያ ስለምትወዱት ቀለም የራሳችሁን አንቀጽ ጻፉ!",
      tip: "የአንቀጽ የመጀመሪያው ዐረፍተ ነገር ርዕሱን ያስተዋውቃል፤ ቀጣዮቹ ደግሞ ዝርዝር ይሰጣሉ።",
      examples: [
        { am: "ይህ የኢትዮጵያ ባንዲራ ነው።", en: "(1) This is the Ethiopian flag." },
        { am: "ባንዲራው አረንጓዴ፣ ቢጫ እና ቀይ ቀለሞች አሉት።", en: "(2) The flag has green, yellow and red colors." },
        { am: "ባንዲራውን እወዳለሁ።", en: "(3) I love the flag." },
        { am: "ሰማዩ ሰማያዊ ነው።", en: "(1) The sky is blue." },
        { am: "ደመናው ነጭ ነው።", en: "(2) The cloud is white." },
        { am: "ሣሩ አረንጓዴ ነው።", en: "(3) The grass is green." },
        { am: "ፀሐይዋ ቢጫ ናት።", en: "(4) The sun is yellow." },
      ],
    },
  ],
  exercises: [
    fill("a red apple", "___ ፖም", "ቀይ", ["ቀይ", "ነው", "ይበላል", "እና"]),
    fill("The color of the sky is blue.", "የሰማይ ቀለም ___ ነው።", "ሰማያዊ", ["ሰማያዊ", "ቢጫ", "ጥቁር", "ነጭ"]),
    order("a yellow banana", "ቢጫ ሙዝ"),
    order("This apple is red.", "ይህ ፖም ቀይ ነው።"),
    fill("The cat is black.", "ድመቷ ጥቁር ___።", "ናት", ["ናት", "ነው", "ናቸው", "አለ"]),
    fill("The apples are red.", "ፖሞቹ ቀይ ___።", "ናቸው", ["ናቸው", "ነው", "ናት", "አለ"]),
    order("The color of grass is green.", "የሣር ቀለም አረንጓዴ ነው።"),
    order("The milk is white.", "ወተቱ ነጭ ነው።"),
    fill("I like the color red.", "ቀይ ቀለም ___።", "እወዳለሁ", ["እወዳለሁ", "ትወዳለህ", "ይወዳል", "ወደድኩ"]),
    order("I like the color blue.", "ሰማያዊ ቀለም እወዳለሁ።"),
    fill("The grass is not red.", "ሣሩ ቀይ ___።", "አይደለም", ["አይደለም", "ነው", "አይደለችም", "ናት"]),
    order("My mother wears white clothes.", "እናቴ ነጭ ልብስ ትለብሳለች።"),
    order("What is the color of an apple?", "የፖም ቀለም ምንድን ነው?"),
    fill(
      "The Ethiopian flag is green, yellow and red.",
      "የኢትዮጵያ ባንዲራ አረንጓዴ፣ ___ እና ቀይ ነው።",
      "ቢጫ",
      ["ቢጫ", "ጥቁር", "ነጭ", "ሰማያዊ"],
    ),
    order("The shirt is white, but the trousers are black.", "ሸሚዙ ነጭ ነው፣ ሱሪው ግን ጥቁር ነው።"),
  ],
};
