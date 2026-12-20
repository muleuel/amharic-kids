import type { SentenceLessonEntry } from "./types";
import { adj, fill, obj, order, other, subj, verb } from "./helpers";

export const HYGIENE: SentenceLessonEntry = {
  slug: "hygiene",
  title: "Cleanliness & Hygiene",
  titleAm: "ፅዳትና ንፅህና",
  steps: [
    {
      title: "Meet the cleanliness words",
      titleAm: "የንፅህና ቃላት",
      explanation:
        "እነዚህ ቃላት ስለ ፅዳትና ንፅህና ለመናገር ያስፈልጉናል። እያንዳንዱን ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት ራሳችንን፣ ቤታችንንና አካባቢያችንን እንዴት እንደምናፀዳ በአማርኛ መናገር እንማራለን።",
      examples: [
        { am: "ንፅህና", en: "cleanliness (hygiene)" },
        { am: "ፅዳት", en: "cleaning / tidiness" },
        { am: "ሳሙና", en: "soap 🧼" },
        { am: "ውሃ", en: "water 💧" },
        { am: "ፎጣ", en: "towel" },
        { am: "የጥርስ ብሩሽ", en: "toothbrush 🪥" },
        { am: "ጥፍር", en: "nail" },
        { am: "ጀርም", en: "germ 🦠" },
        { am: "በሽታ", en: "disease" },
        { am: "ጤና", en: "health" },
        { am: "ቆሻሻ", en: "dirt / rubbish 🗑️" },
        { am: "መጥረጊያ", en: "broom 🧹" },
      ],
    },
    {
      title: "Describing clean and dirty",
      titleAm: "ቅጽሎች",
      formula: "ቅጽል + ስም",
      explanation:
        "ቅጽል አንድ ነገር ምን እንደሚመስል ይነግረናል፤ ከስሙ በፊት ይመጣል። «ንፁህ» ተቃራኒው «ቆሻሻ» ነው። ጤናማ፣ ትኩስና አደገኛ የሚሉ ቅጽሎችም ስለ ንፅህና ለመናገር ይጠቅማሉ።",
      tip: "«ቆሻሻ» ስምም ቅጽልም ሊሆን ይችላል፦ ቆሻሻ እጅ (dirty hands) · ቆሻሻ መጣል (to throw rubbish)።",
      examples: [
        { am: "ንፁህ ልብስ", en: "clean clothes" },
        { am: "ቆሻሻ እጅ", en: "dirty hands" },
        { am: "ንፁህ ውሃ", en: "clean water" },
        { am: "ጤናማ ምግብ", en: "healthy food" },
        { am: "ትኩስ ፍራፍሬ", en: "fresh fruit" },
        { am: "የበሰበሰ ፍራፍሬ", en: "rotten fruit" },
        { am: "አደገኛ ጀርም", en: "a dangerous germ" },
      ],
    },
    {
      title: "Is it clean?",
      titleAm: "ነው ፣ ናት ፣ ናቸው",
      formula: "ባለቤት + ቅጽል + ነው / ናት / ናቸው",
      explanation:
        "አንድ ነገር ንፁህ ወይም ቆሻሻ መሆኑን ለመናገር ስሙን፣ ቀጥሎ ቅጽሉን፣ በመጨረሻም «ነው» እንላለን። ለሴት «ናት»፣ ለብዙ ነገሮች «ናቸው» ይሆናል። ግሱ ሁልጊዜ መጨረሻ ላይ ነው።",
      tip: "ነው (አንድ ነገር/ወንድ) · ናት (ሴት) · ናቸው (ብዙ)።",
      examples: [
        {
          am: "እጄ ንፁህ ነው።",
          en: "My hands are clean.",
          parts: [subj("እጄ", "my hand"), adj("ንፁህ", "clean"), verb("ነው", "is")],
        },
        {
          am: "ቤታችን ንፁህ ነው።",
          en: "Our house is clean.",
          parts: [subj("ቤታችን", "our house"), adj("ንፁህ", "clean"), verb("ነው", "is")],
        },
        {
          am: "ልብሴ ቆሻሻ ነው።",
          en: "My clothes are dirty.",
          parts: [subj("ልብሴ", "my clothes"), adj("ቆሻሻ", "dirty"), verb("ነው", "are")],
        },
        {
          am: "ጥፍሮቼ ንፁህ ናቸው።",
          en: "My nails are clean.",
          parts: [subj("ጥፍሮቼ", "my nails"), adj("ንፁህ", "clean"), verb("ናቸው", "are")],
        },
        {
          am: "እናቴ ንፁህ ሴት ናት።",
          en: "My mother is a tidy woman.",
        },
        {
          am: "ንፅህና የጤና መሠረት ነው።",
          en: "Cleanliness is the foundation of health.",
        },
      ],
    },
    {
      title: "What does the person do?",
      titleAm: "ባለቤት + ግስ",
      formula: "ባለቤት + ግስ",
      explanation:
        "ግስ አንድ ሰው ወይም ነገር ምን እንደሚሆን ወይም እንደሚያደርግ ይነግረናል። ለ«እሱ» ግሱ በ«ይ»፣ ለ«እሷ» በ«ት»፣ ለ«እኔ» በ«እ» ይጀምራል፤ ብዙ ሲሆኑ በ«ሉ» ይጨርሳል።",
      tip: "ምሳሌ ግሶች፦ እታጠባለሁ ፣ ይታጠባል ፣ ይደርቃል ፣ ይሸታል ፣ ይቆሽሻል።",
      examples: [
        {
          am: "እኔ እታጠባለሁ።",
          en: "I wash myself.",
          parts: [subj("እኔ", "I"), verb("እታጠባለሁ", "wash myself")],
        },
        {
          am: "ወንድሜ ይታጠባል።",
          en: "My brother washes himself.",
          parts: [subj("ወንድሜ", "my brother"), verb("ይታጠባል", "washes himself")],
        },
        {
          am: "እህቴ ትታጠባለች።",
          en: "My sister washes herself.",
          parts: [subj("እህቴ", "my sister"), verb("ትታጠባለች", "washes herself")],
        },
        {
          am: "ልብሱ ይደርቃል።",
          en: "The clothes dry.",
          parts: [subj("ልብሱ", "the clothes"), verb("ይደርቃል", "dry")],
        },
        {
          am: "ቆሻሻው ይሸታል።",
          en: "The rubbish smells.",
          parts: [subj("ቆሻሻው", "the rubbish"), verb("ይሸታል", "smells")],
        },
      ],
    },
    {
      title: "Cleaning something",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ተሳቢ(ን) + ግስ",
      explanation:
        "ድርጊቱ የሚደረግበት የታወቀ ነገር ተሳቢ ነው፤ «ን» ይጨመርበታል፦ እጄን፣ ጥርሴን፣ ልብሴን። ቅደም ተከተሉ ተሳቢ → ግስ ነው፤ ባለቤቱ «እኔ» ሲሆን ብዙ ጊዜ አይነገርም፤ ግሱ ራሱ «እኔ» መሆኑን ያሳያል።",
      tip: "ባለቤቱ ግልጽ ሲሆን አማርኛ ይተወዋል፦ «ጥርሴን እቦርሻለሁ።» ማለት «እኔ ጥርሴን እቦርሻለሁ።» ማለት ነው።",
      examples: [
        {
          am: "እጄን እታጠባለሁ።",
          en: "I wash my hands.",
          parts: [obj("እጄን", "my hands"), verb("እታጠባለሁ", "I wash")],
        },
        {
          am: "ጥርሴን እቦርሻለሁ።",
          en: "I brush my teeth.",
          parts: [obj("ጥርሴን", "my teeth"), verb("እቦርሻለሁ", "I brush")],
        },
        {
          am: "ጥፍሬን እቆርጣለሁ።",
          en: "I cut my nails.",
          parts: [obj("ጥፍሬን", "my nails"), verb("እቆርጣለሁ", "I cut")],
        },
        {
          am: "ልብሴን አጥባለሁ።",
          en: "I wash my clothes.",
          parts: [obj("ልብሴን", "my clothes"), verb("አጥባለሁ", "I wash")],
        },
        {
          am: "ቤቴን አፀዳለሁ።",
          en: "I clean my house.",
          parts: [obj("ቤቴን", "my house"), verb("አፀዳለሁ", "I clean")],
        },
        {
          am: "ጸጉሬን አበጥራለሁ።",
          en: "I comb my hair.",
          parts: [obj("ጸጉሬን", "my hair"), verb("አበጥራለሁ", "I comb")],
        },
        {
          am: "ክፍሌን እጠርጋለሁ።",
          en: "I sweep my room.",
          parts: [obj("ክፍሌን", "my room"), verb("እጠርጋለሁ", "I sweep")],
        },
      ],
    },
    {
      title: "With soap and water",
      titleAm: "በ… (በመጠቀም)",
      explanation:
        "«በ» የሚለው ቅድመ ቅጥያ «በመጠቀም» ማለት ነው፤ ከስሙ ጋር ይጣበቃል። በምን እንደምናፀዳ ይነግረናል፦ በሳሙና፣ በውሃ፣ በመጥረጊያ። ሁለት ነገሮችን ለማገናኘት «ና» ቅጥያ እንጨምራለን፦ በሳሙናና በውሃ።",
      tip: "በሳሙና = with soap · በውሃ = with water · በብሩሽ = with a brush።",
      examples: [
        {
          am: "በሳሙና እታጠባለሁ።",
          en: "I wash with soap.",
          parts: [other("በሳሙና", "with soap"), verb("እታጠባለሁ", "I wash")],
        },
        {
          am: "እጄን በውሃ እታጠባለሁ።",
          en: "I wash my hands with water.",
          parts: [
            obj("እጄን", "my hands"),
            other("በውሃ", "with water"),
            verb("እታጠባለሁ", "I wash"),
          ],
        },
        {
          am: "በመጥረጊያ ቤቱን እጠርጋለሁ።",
          en: "I sweep the house with a broom.",
        },
        {
          am: "በብሩሽ ጥርሴን እቦርሻለሁ።",
          en: "I brush my teeth with a brush.",
        },
        {
          am: "በሳሙናና በውሃ እጃችንን እንታጠባለን።",
          en: "We wash our hands with soap and water.",
        },
      ],
    },
    {
      title: "Before and after",
      titleAm: "ከ… በፊት ፣ ከ… በኋላ",
      formula: "ከ + ግስ + በፊት / በኋላ",
      explanation:
        "አንድ ድርጊት ከሌላው በፊት ወይም በኋላ እንደሚደረግ ለመናገር «ከ… በፊት» ወይም «ከ… በኋላ» እንላለን። ከ«ከ» ጋር ያለው ግስ ባለቤቱን የሚያሳይ ቅጥያ አለው፦ ከመብላቴ በፊት (before I eat)፣ ከበላሁ በኋላ (after I ate)።",
      tip: "ከመብላቴ በፊት = before eating · ከበላሁ በኋላ = after I ate።",
      examples: [
        {
          am: "ከመብላቴ በፊት እጄን እታጠባለሁ።",
          en: "Before I eat, I wash my hands.",
        },
        {
          am: "ከበላሁ በኋላ ጥርሴን እቦርሻለሁ።",
          en: "After I eat, I brush my teeth.",
        },
        {
          am: "ከመተኛቴ በፊት ገላዬን እታጠባለሁ።",
          en: "Before I sleep, I take a bath.",
        },
        {
          am: "ከጨዋታ በኋላ እጄን አጥባለሁ።",
          en: "After play, I wash my hands.",
        },
        {
          am: "ከመፀዳጃ ቤት በኋላ እጃችንን እንታጠባለን።",
          en: "After the toilet, we wash our hands.",
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "«ለምን» ስለ ምክንያት፣ «መቼ» ስለ ጊዜ፣ «የት» ስለ ቦታ፣ «ስንት» ስለ ብዛት፣ «ምን» ስለ ነገር ይጠይቃሉ። ለወንድ «-ህ»፣ ለሴት «-ሽ» ቅጥያ በግሱ ላይ እንጨምራለን።",
      examples: [
        {
          am: "እጅ መታጠብ ለምን ያስፈልጋል?",
          en: "Why is hand washing necessary?",
        },
        {
          am: "እጅህን መቼ ትታጠባለህ?",
          en: "When do you wash your hands? (to a boy)",
        },
        {
          am: "በቀን ስንት ጊዜ ጥርስህን ትቦርሻለህ?",
          en: "How many times a day do you brush your teeth? (to a boy)",
        },
        {
          am: "ምን ዓይነት ሳሙና ትጠቀማለህ?",
          en: "What kind of soap do you use? (to a boy)",
        },
        {
          am: "ቆሻሻ የት ይጣላል?",
          en: "Where is rubbish thrown?",
        },
        {
          am: "ገላሽን በየስንት ቀኑ ትታጠቢያለሽ?",
          en: "How often do you bathe? (to a girl)",
        },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አለመሆንና አለማድረግ",
      explanation:
        "«ነው»ን ለመካድ «አይደለም» እንላለን። ድርጊትን ለመካድ ግሱን በ«አል… ም» ወይም በ«አይ… ም» እንከብበዋለን። «ሳል…» ደግሞ «ሳላደርግ» (without doing) ማለት ነው፦ ከ«አልበላም» ጋር ሲመጣ «ሳልታጠብ አልበላም» (I do not eat without washing) ይሆናል።",
      tip: "ሳልታጠብ አልበላም = I do not eat without washing first።",
      examples: [
        {
          am: "እጄን ሳልታጠብ አልበላም።",
          en: "I do not eat without washing my hands.",
        },
        {
          am: "ጥርሴን ሳልቦርሽ አልተኛም።",
          en: "I do not sleep without brushing my teeth.",
        },
        {
          am: "ቆሻሻ መሬት ላይ አልጥልም።",
          en: "I do not throw rubbish on the ground.",
        },
        {
          am: "ልብሴ ንፁህ አይደለም።",
          en: "My clothes are not clean.",
          parts: [subj("ልብሴ", "my clothes"), adj("ንፁህ", "clean"), verb("አይደለም", "are not")],
        },
        {
          am: "ጥፍሬ ረጅም አይደለም።",
          en: "My nail is not long.",
        },
      ],
    },
    {
      title: "What did I clean? The past",
      titleAm: "ያለፈ ጊዜ",
      explanation:
        "ቀደም ብለው ለተደረጉ ነገሮች ግሱ ይለወጣል፦ አጥባለሁ → አጠብኩ፣ እታጠባለሁ → ታጠብኩ። «ትናንት» እና «ዛሬ ጠዋት» የሚሉ የጊዜ ቃላትን እንጨምራለን። ባለቤቱ ሴት ሲሆን ግሱ በ«ች» ይጨርሳል።",
      examples: [
        {
          am: "ትናንት ልብሴን አጠብኩ።",
          en: "Yesterday I washed my clothes.",
        },
        {
          am: "ዛሬ ጠዋት ጥርሴን ቦረሽኩ።",
          en: "This morning I brushed my teeth.",
        },
        {
          am: "ክፍሌን ጠረግኩ።",
          en: "I swept my room.",
          parts: [obj("ክፍሌን", "my room"), verb("ጠረግኩ", "I swept")],
        },
        {
          am: "እናቴ ቤቱን አፀዳች።",
          en: "My mother cleaned the house.",
          parts: [subj("እናቴ", "my mother"), obj("ቤቱን", "the house"), verb("አፀዳች", "cleaned")],
        },
        {
          am: "ገላዬን ታጠብኩ።",
          en: "I took a bath.",
        },
        {
          am: "ጥፍሬን ቆረጥኩ።",
          en: "I cut my nails.",
        },
      ],
    },
    {
      title: "Reasons and results",
      titleAm: "ምክንያትና ውጤት",
      explanation:
        "«ምክንያቱም» ምክንያቱን ያስተዋውቃል፤ «ስለዚህ» ውጤቱን ያሳያል፤ «ለማ…» ደግሞ ዓላማን ይገልጻል። በሽታ እንዴት እንደሚመጣና እንዴት እንደምንከላከል ለመናገር እነዚህን እንጠቀማለን።",
      tip: "በሽታን ለመከላከል = to prevent disease።",
      examples: [
        {
          am: "እጃችንን በሳሙና እንታጠባለን፤ ምክንያቱም ጀርሞችን ያስወግዳል።",
          en: "We wash our hands with soap; because it removes germs.",
        },
        {
          am: "ቆሻሻ እጅ በሽታ ያመጣል።",
          en: "Dirty hands bring disease.",
        },
        {
          am: "ጀርሞች አይታዩም፤ ግን አደገኛ ናቸው።",
          en: "Germs cannot be seen; but they are dangerous.",
        },
        {
          am: "ስለዚህ ንፁህ መሆን አለብን።",
          en: "So we must be clean.",
        },
        {
          am: "በሽታን ለመከላከል እጃችንን እንታጠባለን።",
          en: "We wash our hands to prevent disease.",
        },
      ],
    },
    {
      title: "Must, if and when",
      titleAm: "አለብኝ ፣ ከ… ፣ ሲ…",
      explanation:
        "ግዴታን ለመግለጽ «መ…» የሚል ግስ ከ«አለብኝ»፣ «አለብን» ወይም «ይገባል» ጋር እናጣምራለን። «ካል…» ማለት «ባላደረግን» (if we do not) ነው፤ «ሲ…» ደግሞ «በሆነ ጊዜ» (when) ማለት ነው። «ይችላል» ማለት «ሊሆን ይችላል» (may) ማለት ነው።",
      tip: "ካልታጠብን = if we do not wash · ሳስነጥስ = when I sneeze።",
      examples: [
        {
          am: "በየቀኑ ገላን መታጠብ ይገባል።",
          en: "One should bathe every day.",
        },
        {
          am: "ሳስነጥስ አፌን እሸፍናለሁ።",
          en: "When I sneeze, I cover my mouth.",
        },
        {
          am: "እጃችንን ካልታጠብን በሽታ ሊይዘን ይችላል።",
          en: "If we do not wash our hands, disease may catch us.",
        },
        {
          am: "ጥርሳችንን ካልቦረሽን ይበላሻል።",
          en: "If we do not brush our teeth, they will decay.",
        },
        {
          am: "ንፁህ ውሃ መጠጣት አለብን።",
          en: "We must drink clean water.",
        },
      ],
    },
    {
      title: "Our school and our environment",
      titleAm: "አካባቢያችን",
      explanation:
        "ንፅህና የግል ብቻ አይደለም፤ የሁሉም ኃላፊነት ነው። ስለ ክፍል፣ ትምህርት ቤትና አካባቢ ስንናገር «እኛ» እንጠቀማለን፤ ግሱም በ«እን» ይጀምራል። «የራሱን» ማለት «የገዛ ራሱን» (his own) ማለት ነው፤ እያንዳንዱ ሰው የራሱን ኃላፊነት ይወጣል።",
      tip: "ኃላፊነት = responsibility · አካባቢ = environment · መበከል = to pollute።",
      examples: [
        {
          am: "በትምህርት ቤት ክፍላችንን አብረን እናፀዳለን።",
          en: "At school we clean our classroom together.",
        },
        {
          am: "ሁሉም ተማሪ የራሱን ቆሻሻ ይጥላል።",
          en: "Every student throws away his own rubbish.",
        },
        {
          am: "ቆሻሻን በቆሻሻ ቅርጫት ውስጥ እንጥላለን።",
          en: "We throw rubbish into the rubbish bin.",
        },
        {
          am: "ወንዞችን አንበክልም።",
          en: "We do not pollute rivers.",
        },
        {
          am: "አካባቢን ንፁህ ማድረግ የሁላችንም ኃላፊነት ነው።",
          en: "Keeping the environment clean is everyone's responsibility.",
        },
      ],
    },
    {
      title: "Put it together: my clean day",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ የአንድ ልጅ የንፅህና ቀንን የሚገልጽ አንቀጽ ነው። በዚህ ትምህርት የተማርናቸውን ሁሉ ይጠቀማል፦ «በፊት/በኋላ»፣ «በ…»፣ ያለፈ ጊዜ፣ ምክንያትና ግዴታ። ስለ ራሳችሁ የንፅህና ቀን የራሳችሁን አንቀጽ ጻፉ!",
      examples: [
        { am: "ጠዋት ተነስቼ ጥርሴን እቦርሻለሁ።", en: "(1) In the morning I get up and brush my teeth." },
        { am: "ከመብላቴ በፊት እጄን በሳሙና እታጠባለሁ።", en: "(2) Before eating I wash my hands with soap." },
        { am: "ከትምህርት ቤት በኋላ ልብሴን እቀይራለሁ።", en: "(3) After school I change my clothes." },
        { am: "ምክንያቱም ንፅህና ጤናን ይጠብቃል።", en: "(4) Because cleanliness protects health." },
        { am: "ስለዚህ በየቀኑ ንፁህ እሆናለሁ።", en: "(5) So I am clean every day." },
      ],
    },
  ],
  exercises: [
    fill("My hands are clean.", "እጄ ንፁህ ___።", "ነው", ["ነው", "ናት", "ናቸው", "ነኝ"]),
    fill("My nails are clean.", "ጥፍሮቼ ንፁህ ___።", "ናቸው", ["ናቸው", "ነው", "ናት", "ነን"]),
    order("My clothes are dirty.", "ልብሴ ቆሻሻ ነው።"),
    fill("I brush my teeth.", "ጥርሴን ___።", "እቦርሻለሁ", ["እቦርሻለሁ", "ይቦርሻል", "ትቦርሻለች", "እንቦርሻለን"]),
    order("I wash my hands with water.", "እጄን በውሃ እታጠባለሁ።"),
    fill("We wash our hands with soap and water.", "በሳሙናና በውሃ እጃችንን ___።", "እንታጠባለን", ["እንታጠባለን", "እታጠባለሁ", "ይታጠባል", "ትታጠባለች"]),
    order("Before I eat, I wash my hands.", "ከመብላቴ በፊት እጄን እታጠባለሁ።"),
    fill("After I eat, I brush my teeth.", "ከበላሁ ___ ጥርሴን እቦርሻለሁ።", "በኋላ", ["በኋላ", "በፊት", "ጋር", "ላይ"]),
    order("Why is hand washing necessary?", "እጅ መታጠብ ለምን ያስፈልጋል?"),
    fill("I do not eat without washing my hands.", "እጄን ሳልታጠብ ___።", "አልበላም", ["አልበላም", "እበላለሁ", "በላሁ", "አይደለም"]),
    order("I do not throw rubbish on the ground.", "ቆሻሻ መሬት ላይ አልጥልም።"),
    fill("Yesterday I washed my clothes.", "ትናንት ልብሴን ___።", "አጠብኩ", ["አጠብኩ", "አጥባለሁ", "ታጥባለች", "እናጥባለን"]),
    fill("Dirty hands bring disease.", "ቆሻሻ እጅ በሽታ ___።", "ያመጣል", ["ያመጣል", "ይታጠባል", "አልተኛም", "ናቸው"]),
    order("We must drink clean water.", "ንፁህ ውሃ መጠጣት አለብን።"),
    fill("We wash our hands to prevent disease.", "በሽታን ___ እጃችንን እንታጠባለን።", "ለመከላከል", ["ለመከላከል", "ከመከላከል", "በመከላከል", "መከላከል"]),
    order("We do not pollute rivers.", "ወንዞችን አንበክልም።"),
    fill("We clean our classroom together.", "ክፍላችንን አብረን ___።", "እናፀዳለን", ["እናፀዳለን", "አፀዳለሁ", "ታፀዳለች", "ያፀዳል"]),
  ],
};
