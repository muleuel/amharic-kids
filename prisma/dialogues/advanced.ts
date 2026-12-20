import type { DialogueLesson } from "../content";

// Longer, more detailed conversations for children who are ready for them.
// Same two recurring characters as the other conversations.
const SARA = { speaker: "Sara", speakerEmoji: "👧" };
const DAWIT = { speaker: "Dawit", speakerEmoji: "👦" };

export const ADVANCED_DIALOGUES: DialogueLesson[] = [
  // ------------------------------------------------------------ friendship
  {
    slug: "friendship",
    title: "Friendship",
    titleAm: "ጓደኝነት",
    lines: [
      {
        ...DAWIT,
        am: "ሰላም ሳራ! ዛሬ ትንሽ ተበሳጭተሽ ነው የምትታይው፤ ምን ሆነሻል?",
        en: "Hi Sara! You look a bit upset today; what happened?",
      },
      {
        ...SARA,
        am: "ሰላም ዳዊት! ከቅርብ ጓደኛዬ ከሄለን ጋር ትንሽ ተጣልተናል።",
        en: "Hi Dawit! I had a little quarrel with my close friend Helen.",
      },
      { ...DAWIT, am: "ወይኔ! ለምን ተጣላችሁ?", en: "Oh no! Why did you quarrel?" },
      {
        ...SARA,
        am: "ሚስጥሬን ለሌላ ጓደኛችን ነገረች፤ በጣም አዝኛለሁ።",
        en: "She told my secret to another friend of ours; I am very sad.",
      },
      {
        ...DAWIT,
        am: "እውነትም ያሳዝናል። ሚስጥር መጠበቅ የጓደኝነት መሠረት ነው።",
        en: "That really is sad. Keeping secrets is the foundation of friendship.",
      },
      {
        ...SARA,
        am: "በትክክል! እኔ ደግሞ ሁልጊዜ የእሷን ሚስጥር እጠብቃለሁ።",
        en: "Exactly! And I always keep hers.",
      },
      {
        ...DAWIT,
        am: "እሷ ሆን ብላ ነው ያደረገችው ወይስ በስህተት?",
        en: "Did she do it on purpose, or by mistake?",
      },
      {
        ...SARA,
        am: "እርግጠኛ አይደለሁም፤ ገና አልተነጋገርንም።",
        en: "I am not sure; we have not talked yet.",
      },
      {
        ...DAWIT,
        am: "አስቀድመሽ ማዳመጥ አለብሽ፤ ምናልባት ምክንያት ይኖራት ይሆናል።",
        en: "You should listen first; maybe she has a reason.",
      },
      {
        ...SARA,
        am: "ልክ ነህ። ሳናዳምጥ መፍረድ ተገቢ አይደለም።",
        en: "You are right. It is not right to judge without listening.",
      },
      {
        ...DAWIT,
        am: "እኔም ከጓደኛዬ ከሮቤል ጋር ባለፈው ዓመት ተጣልተን ነበር።",
        en: "I also quarrelled with my friend Robel last year.",
      },
      { ...SARA, am: "በእውነት? እንዴት ታረቃችሁ?", en: "Really? How did you make peace?" },
      {
        ...DAWIT,
        am: "እኔ ይቅርታ ጠየቅሁት፤ እሱም ይቅር አለኝ። ከዚያ በኋላ ጓደኝነታችን የበለጠ ጠነከረ።",
        en: "I apologised to him, and he forgave me. After that our friendship grew even stronger.",
      },
      {
        ...SARA,
        am: "ይቅርታ መጠየቅ ድፍረት ይጠይቃል አይደል?",
        en: "Asking forgiveness takes courage, doesn't it?",
      },
      {
        ...DAWIT,
        am: "አዎ፤ ግን ትልቅ ኃይል አለው። የሁለቱንም ልብ ያቀልላል።",
        en: "Yes; but it has great power. It makes both hearts lighter.",
      },
      {
        ...SARA,
        am: "እውነተኛ ጓደኛ ከሐሰተኛ ጓደኛ እንዴት ይለያል?",
        en: "How is a true friend different from a false one?",
      },
      {
        ...DAWIT,
        am: "እውነተኛ ጓደኛ በደስታም በችግርም አብሮህ ይሆናል።",
        en: "A true friend is with you in joy and in trouble.",
      },
      {
        ...SARA,
        am: "ሐሰተኛው ደግሞ ጥቅም ሲፈልግ ብቻ ይመጣል።",
        en: "And the false one comes only when he wants some benefit.",
      },
      {
        ...DAWIT,
        am: "በትክክል። ደግሞም እውነተኛ ጓደኛ እውነቱን ይነግርሃል፤ ምንም እንኳን ቢያሳዝንህ።",
        en: "Right. And a true friend tells you the truth, even if it upsets you.",
      },
      {
        ...SARA,
        am: "ያኔ እኔም ለሄለን ስሜቴን በሐቀኝነት መንገር አለብኝ።",
        en: "Then I too must tell Helen my feelings honestly.",
      },
      {
        ...DAWIT,
        am: "አዎ፤ በእርጋታ ተናገሪ፤ አትጮሂ፤ እሷም ታዳምጣለች።",
        en: "Yes; speak calmly; do not shout; and she will listen.",
      },
      {
        ...SARA,
        am: "ጥሩ ምክር ነው። ከትምህርት በኋላ ወደ እሷ እሄዳለሁ።",
        en: "That is good advice. After school I will go to her.",
      },
      {
        ...DAWIT,
        am: "አብሬሽ ልሂድ? ብቻሽን መሆን ላትፈልጊ ትችያለሽ።",
        en: "Shall I go with you? You may not want to be alone.",
      },
      {
        ...SARA,
        am: "አይ፣ ብቻዬን ባነጋግራት ይሻላል። ግን በኋላ ብትደውልልኝ ደስ ይለኛል።",
        en: "No, I had better talk to her alone. But I would be glad if you called me later.",
      },
      {
        ...DAWIT,
        am: "እሺ፣ ማታ እደውልልሻለሁ። ጓደኞች ለዚህ ነው የሚያስፈልጉት።",
        en: "OK, I will call you in the evening. This is what friends are for.",
      },
      {
        ...SARA,
        am: "አመሰግናለሁ ዳዊት። አንተ ጥሩ ጓደኛ ነህ።",
        en: "Thank you, Dawit. You are a good friend.",
      },
      {
        ...DAWIT,
        am: "አንቺም ደግ ጓደኛ ነሽ። ጓደኝነት በመስጠትና በመቀበል ይጠነክራል።",
        en: "You are a kind friend too. Friendship grows strong through giving and receiving.",
      },
      {
        ...SARA,
        am: "ልክ ነው! በሚቀጥለው ሳምንት ሁላችንም አብረን እንጫወት።",
        en: "That is right! Next week let all of us play together.",
      },
      {
        ...DAWIT,
        am: "ሄለንንም እንጋብዛታለን። ሦስታችንም እንደ ቀድሞው ጓደኛሞች እንሆናለን።",
        en: "We will invite Helen too. All three of us will be friends as before.",
      },
      {
        ...SARA,
        am: "እንደዚያ ከሆነ ዛሬ ጥሩ ቀን ይሆናል!",
        en: "If that happens, today will be a good day!",
      },
    ],
    questions: [
      {
        prompt: "ሳራ ለምን አዘነች?",
        correct: "ጓደኛዋ ሚስጥሯን ለሌላ ሰው ስለነገረች",
        options: [
          "ጓደኛዋ ሚስጥሯን ለሌላ ሰው ስለነገረች",
          "ፈተና ስላለባት",
          "ዳዊት ስለተጣላት",
          "መጽሐፍዋ ስለጠፋ",
        ],
      },
      {
        prompt: "የሳራ የቅርብ ጓደኛ ስም ማን ነው?",
        correct: "ሄለን",
        options: ["ሄለን", "ሮቤል", "ማርታ", "ሰላም"],
      },
      {
        prompt: "ዳዊት የጓደኝነት መሠረት ነው ያለው ምንድን ነው?",
        correct: "ሚስጥር መጠበቅ",
        options: ["ሚስጥር መጠበቅ", "ስጦታ መስጠት", "አብሮ መብላት", "ብዙ ማውራት"],
      },
      {
        prompt: "ዳዊት ባለፈው ዓመት ከማን ጋር ተጣላ?",
        correct: "ከሮቤል",
        options: ["ከሮቤል", "ከሄለን", "ከሳራ", "ከመምህሩ"],
      },
      {
        prompt: "ዳዊትና ሮቤል እንዴት ታረቁ?",
        correct: "ዳዊት ይቅርታ ጠየቀ፤ ሮቤልም ይቅር አለው",
        options: [
          "ዳዊት ይቅርታ ጠየቀ፤ ሮቤልም ይቅር አለው",
          "መምህር አስታረቃቸው",
          "ሁለቱም ዝም አሉ",
          "ስጦታ ተለዋወጡ",
        ],
      },
      {
        prompt: "ዳዊት ለሳራ መጀመሪያ ምን ማድረግ እንዳለባት መከራት?",
        correct: "ሄለንን ማዳመጥ",
        options: ["ሄለንን ማዳመጥ", "ሄለንን መርሳት", "ለሌሎች መናገር", "መቆጣት"],
      },
      {
        prompt: "እውነተኛ ጓደኛ መቼ አብሮህ ይሆናል?",
        correct: "በደስታም በችግርም",
        options: ["በደስታም በችግርም", "ጥቅም ሲኖረው ብቻ", "ሲጠራ ብቻ", "ዕረፍት ላይ ብቻ"],
      },
      {
        prompt: "ሐሰተኛ ጓደኛ መቼ ይመጣል?",
        correct: "ጥቅም ሲፈልግ",
        options: ["ጥቅም ሲፈልግ", "ሁልጊዜ", "ሲታመም", "በበዓል"],
      },
      {
        prompt: "ሳራ ከሄለን ጋር እንዴት መነጋገር አለባት?",
        correct: "በእርጋታና በሐቀኝነት",
        options: ["በእርጋታና በሐቀኝነት", "በመጮህ", "በደብዳቤ ብቻ", "ሳትናገር"],
      },
      {
        prompt: "ዳዊት ማታ ምን ሊያደርግ ቃል ገባ?",
        correct: "ለሳራ ሊደውል",
        options: ["ለሳራ ሊደውል", "ሄለንን ሊጎበኝ", "ሮቤልን ሊጋብዝ", "ደብዳቤ ሊጽፍ"],
      },
      {
        prompt: "ጓደኝነት እንዴት ይጠነክራል?",
        correct: "በመስጠትና በመቀበል",
        options: ["በመስጠትና በመቀበል", "በመጣላት", "በመራቅ", "በመወዳደር"],
      },
      {
        prompt: "በሚቀጥለው ሳምንት ምን ለማድረግ ወሰኑ?",
        correct: "ሄለንን ጋብዘው አብረው መጫወት",
        options: [
          "ሄለንን ጋብዘው አብረው መጫወት",
          "ወደ ገበያ መሄድ",
          "ፈተና መዘጋጀት",
          "ቤት መቆየት",
        ],
      },
    ],
  },

  // --------------------------------------------------------------- hygiene
  {
    slug: "hygiene",
    title: "Cleanliness & Hygiene",
    titleAm: "ፅዳትና ንፅህና",
    lines: [
      {
        ...DAWIT,
        am: "ሳራ፣ ትንሽ የታመምኩ መሰለኝ፤ ሆዴ ያመኛል።",
        en: "Sara, I think I am a little ill; my stomach hurts.",
      },
      { ...SARA, am: "ወይኔ! ዛሬ ምን በላህ?", en: "Oh no! What did you eat today?" },
      {
        ...DAWIT,
        am: "በእረፍት ሰዓት እጄን ሳልታጠብ ፍራፍሬ በላሁ።",
        en: "At break time I ate fruit without washing my hands.",
      },
      {
        ...SARA,
        am: "ምናልባት ለዚያ ሊሆን ይችላል። እጅ ሳይታጠብ መብላት ጀርሞችን ወደ ሆድ ያስገባል።",
        en: "Maybe that is the reason. Eating without washing the hands lets germs into the stomach.",
      },
      {
        ...DAWIT,
        am: "ጀርሞች ግን አይታዩም፤ እንዴት ማወቅ ይቻላል?",
        en: "But germs cannot be seen; how can one know?",
      },
      {
        ...SARA,
        am: "አናያቸውም፤ ስለዚህ እጃችን ንፁህ ቢመስልም መታጠብ አለብን።",
        en: "We cannot see them; so even if our hands look clean we must wash them.",
      },
      {
        ...DAWIT,
        am: "እጅን በትክክል እንዴት ነው የሚታጠበው?",
        en: "How should hands be washed properly?",
      },
      {
        ...SARA,
        am: "መጀመሪያ እጃችንን በውሃ እናረጥባለን፤ ከዚያ ሳሙና እንቀባለን።",
        en: "First we wet our hands with water; then we apply soap.",
      },
      { ...DAWIT, am: "ከዚያስ?", en: "And then?" },
      {
        ...SARA,
        am: "ለሃያ ሰከንድ ያህል እናሸዋለን፤ ጣቶቻችንንና ጥፍሮቻችንን አንረሳም።",
        en: "We rub for about twenty seconds; we do not forget our fingers and nails.",
      },
      {
        ...DAWIT,
        am: "ከዚያ በኋላ በንፁህ ውሃ እናጥባለን።",
        en: "After that we rinse with clean water.",
      },
      {
        ...SARA,
        am: "ከዚያ በንፁህ ፎጣ እናደርቃለን።",
        en: "Then we dry them with a clean towel.",
      },
      {
        ...DAWIT,
        am: "ይገርማል! ጥርስስ በቀን ስንት ጊዜ ነው የሚቦረሸው?",
        en: "Interesting! And teeth, how many times a day are they brushed?",
      },
      {
        ...SARA,
        am: "ቢያንስ ሁለት ጊዜ፤ ጠዋትና ከመተኛት በፊት።",
        en: "At least twice: in the morning and before sleeping.",
      },
      {
        ...DAWIT,
        am: "እኔ ማታ ብዙ ጊዜ እረሳለሁ።",
        en: "I often forget at night.",
      },
      {
        ...SARA,
        am: "ብሩሹን አልጋህ አጠገብ አስቀምጥ፤ ያስታውስሃል።",
        en: "Put the brush beside your bed; it will remind you.",
      },
      {
        ...DAWIT,
        am: "ጥሩ ሐሳብ ነው። ጥፍርስ? እኔ ጥፍሬን ሳላስበው እነክሳለሁ።",
        en: "Good idea. And nails? I bite my nails without thinking.",
      },
      {
        ...SARA,
        am: "ከጥፍር ስር ብዙ ቆሻሻ ይደበቃል፤ ስለዚህ በየሳምንቱ መቁረጥና መንከስን መተው አለብህ።",
        en: "A lot of dirt hides under the nails; so you must cut them every week and stop biting them.",
      },
      {
        ...DAWIT,
        am: "እሺ እሞክራለሁ። ሳስነጥስስ ምን ማድረግ አለብኝ?",
        en: "OK, I will try. And when I sneeze, what must I do?",
      },
      {
        ...SARA,
        am: "አፍንጫህንና አፍህን በክንድህ ወይም በሶፍት መሸፈን አለብህ፤ ከዚያ እጅህን መታጠብ።",
        en: "You must cover your nose and mouth with your elbow or a tissue; then wash your hands.",
      },
      { ...DAWIT, am: "ለምን?", en: "Why?" },
      {
        ...SARA,
        am: "ምክንያቱም ጀርም ከአፍና ከአፍንጫ ወደ ሌሎች ሰዎች በቀላሉ ይተላለፋል።",
        en: "Because germs spread easily from the mouth and nose to other people.",
      },
      {
        ...DAWIT,
        am: "ስለ ትምህርት ቤታችንስ? ቆሻሻ በየቦታው አለ።",
        en: "What about our school? There is rubbish everywhere.",
      },
      {
        ...SARA,
        am: "ትክክል ነህ፤ ተማሪዎች ቆሻሻን በቅርጫት ውስጥ መጣል አለባቸው።",
        en: "You are right; students must throw rubbish in the bin.",
      },
      {
        ...DAWIT,
        am: "አንድ የፅዳት ዘመቻ ማዘጋጀት እንችላለን።",
        en: "We can organise a cleaning campaign.",
      },
      {
        ...SARA,
        am: "በጣም ጥሩ! ክፍሎቹንና አጥሩን እናፀዳለን፤ ዛፍም እንተክላለን።",
        en: "Excellent! We will clean the classrooms and the fence, and plant trees too.",
      },
      {
        ...DAWIT,
        am: "መምህራችንን እንጠይቃለን፤ ለሳምንት መጨረሻ ማቀድ እንችላለን።",
        en: "We will ask our teacher; we can plan it for the weekend.",
      },
      {
        ...SARA,
        am: "ጓደኞቻችንንም እንጋብዛለን፤ ንፅህና የሁላችንም ኃላፊነት ነው።",
        en: "We will invite our friends too; cleanliness is everyone's responsibility.",
      },
      {
        ...DAWIT,
        am: "ዛሬ ብዙ ተማርኩ ሳራ። ከአሁን በኋላ እጄን ሳልታጠብ አልበላም።",
        en: "I learned a lot today, Sara. From now on I will not eat without washing my hands.",
      },
      {
        ...SARA,
        am: "በጣም ጥሩ! ጤናህ ይሻሻላል፤ ሆድህም ይሻልሃል።",
        en: "Very good! Your health will improve, and your stomach will feel better too.",
      },
    ],
    questions: [
      {
        prompt: "ዳዊት ለምን ሆዱ አመመው?",
        correct: "እጁን ሳይታጠብ ፍራፍሬ ስለበላ",
        options: [
          "እጁን ሳይታጠብ ፍራፍሬ ስለበላ",
          "ቁርስ ስላልበላ",
          "ውሃ ስላልጠጣ",
          "በጣም ስለሮጠ",
        ],
      },
      {
        prompt: "ጀርሞች ለምን አደገኞች ናቸው?",
        correct: "አይታዩም፤ በሽታም ያመጣሉ",
        options: [
          "አይታዩም፤ በሽታም ያመጣሉ",
          "በጣም ትልቅ ናቸው",
          "ብርሃን ይሰጣሉ",
          "ምግብን ያጣፍጣሉ",
        ],
      },
      {
        prompt: "እጅ ሲታጠብ መጀመሪያ ምን ይደረጋል?",
        correct: "እጅን በውሃ ማርጠብ",
        options: ["እጅን በውሃ ማርጠብ", "በፎጣ ማድረቅ", "ሳሙናውን ማጠብ", "ጥፍር መቁረጥ"],
      },
      {
        prompt: "እጅ በሳሙና ለምን ያህል ጊዜ ይታሻል?",
        correct: "ለሃያ ሰከንድ ያህል",
        options: ["ለሃያ ሰከንድ ያህል", "ለአንድ ሰከንድ", "ለአንድ ሰዓት", "ለሁለት ቀን"],
      },
      {
        prompt: "እጅ ከታጠበ በኋላ በምን ይደርቃል?",
        correct: "በንፁህ ፎጣ",
        options: ["በንፁህ ፎጣ", "በልብስ ላይ", "በሸሚዝ", "በፀሐይ ብቻ"],
      },
      {
        prompt: "ጥርስ በቀን ቢያንስ ስንት ጊዜ መቦረሽ አለበት?",
        correct: "ሁለት ጊዜ",
        options: ["ሁለት ጊዜ", "አንድ ጊዜ", "በሳምንት አንድ ጊዜ", "በወር አንድ ጊዜ"],
      },
      {
        prompt: "ዳዊት ጥርስ መቦረሽ እንዳይረሳ ሳራ ምን መከረችው?",
        correct: "ብሩሹን አልጋው አጠገብ እንዲያስቀምጥ",
        options: [
          "ብሩሹን አልጋው አጠገብ እንዲያስቀምጥ",
          "ብሩሹን እንዲደብቅ",
          "ሌላ ብሩሽ እንዲገዛ",
          "ጥርስ እንዳይቦርሽ",
        ],
      },
      {
        prompt: "ጥፍር በየሳምንቱ ለምን መቆረጥ አለበት?",
        correct: "ከጥፍር ስር ቆሻሻ ስለሚደበቅ",
        options: [
          "ከጥፍር ስር ቆሻሻ ስለሚደበቅ",
          "ጥፍር ስለሚያምር",
          "ጥፍር ስለሚከብድ",
          "ለመምህር ስለሚያስደስት",
        ],
      },
      {
        prompt: "ስናስነጥስ አፍንጫንና አፍን በምን መሸፈን አለብን?",
        correct: "በክንድ ወይም በሶፍት",
        options: ["በክንድ ወይም በሶፍት", "በባዶ እጅ ብቻ", "በወረቀት ኳስ", "ምንም አናደርግም"],
      },
      {
        prompt: "ጀርም ወደ ሌሎች ሰዎች እንዴት ይተላለፋል?",
        correct: "ከአፍና ከአፍንጫ በቀላሉ",
        options: ["ከአፍና ከአፍንጫ በቀላሉ", "በፎቶ", "በመጽሐፍ ብቻ", "በደብዳቤ"],
      },
      {
        prompt: "ተማሪዎች ቆሻሻን የት መጣል አለባቸው?",
        correct: "በቅርጫት ውስጥ",
        options: ["በቅርጫት ውስጥ", "መሬት ላይ", "በወንዝ ውስጥ", "በክፍል ጥግ"],
      },
      {
        prompt: "ዳዊትና ሳራ ምን ለማዘጋጀት አሰቡ?",
        correct: "የፅዳት ዘመቻ",
        options: ["የፅዳት ዘመቻ", "የስፖርት ውድድር", "የዘፈን ፕሮግራም", "የገበያ ቀን"],
      },
      {
        prompt: "ዳዊት ከዚያ በኋላ ምን ለማድረግ ቃል ገባ?",
        correct: "እጁን ሳይታጠብ ላለመብላት",
        options: [
          "እጁን ሳይታጠብ ላለመብላት",
          "ፍራፍሬ ላለመብላት",
          "ትምህርት ቤት ላለመሄድ",
          "ውሃ ላለመጠጣት",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- habits
  {
    slug: "habits",
    title: "Habits",
    titleAm: "ልማድ",
    lines: [
      {
        ...SARA,
        am: "ዳዊት፣ ዛሬ ክፍል ውስጥ እንቅልፍ ሲወስድህ አየሁ፤ ሌሊት አልተኛህም?",
        en: "Dawit, today I saw sleep take you in class; did you not sleep at night?",
      },
      {
        ...DAWIT,
        am: "እውነት ነው፤ ትናንት እስከ ሌሊት ድረስ በስልኬ ስጫወት ነበር።",
        en: "It is true; yesterday I was playing on my phone until late at night.",
      },
      {
        ...SARA,
        am: "ይህ ልማድ እየሆነብህ ነው?",
        en: "Is this becoming a habit for you?",
      },
      {
        ...DAWIT,
        am: "አዎ፤ በየቀኑ ማለት ይቻላል። ማቆም ግን ከብዶኛል።",
        en: "Yes; almost every day. But stopping has become hard for me.",
      },
      {
        ...SARA,
        am: "ልማድ እንዴት እንደሚፈጠር ታውቃለህ?",
        en: "Do you know how a habit is formed?",
      },
      { ...DAWIT, am: "አላውቅም፤ ንገሪኝ።", en: "I do not know; tell me." },
      {
        ...SARA,
        am: "አንድን ነገር ደጋግመን ስናደርግ አእምሯችን ይለምደዋል፤ ከዚያ ሳናስበው እናደርገዋለን።",
        en: "When we do something again and again, our brain gets used to it; then we do it without thinking.",
      },
      {
        ...DAWIT,
        am: "ስለዚህ ጥሩ ልማድም በዚህ መንገድ ይፈጠራል?",
        en: "So a good habit is formed in the same way?",
      },
      {
        ...SARA,
        am: "በትክክል! እኔ ቀደም ሲል ዘግይቼ እነሳ ነበር፤ ከዚያ ግን ዕቅድ አውጥቼ ጀመርኩ።",
        en: "Exactly! I used to get up late; but then I made a plan and began.",
      },
      { ...DAWIT, am: "ዕቅድሽ ምን ነበር?", en: "What was your plan?" },
      {
        ...SARA,
        am: "በየቀኑ በአንድ ሰዓት ለመተኛትና ለመነሳት ወሰንኩ፤ ሰዓቴንም ከአልጋዬ ራቅ አድርጌ አስቀመጥኩ።",
        en: "I decided to sleep and get up at the same time every day; and I put my clock away from my bed.",
      },
      {
        ...DAWIT,
        am: "ሰዓቱን ራቅ ማድረግ ለምን አስፈለገ?",
        en: "Why was it necessary to put the clock far away?",
      },
      {
        ...SARA,
        am: "ሲደውል ተነስቼ ማጥፋት ስላለብኝ እንደገና አልተኛም።",
        en: "When it rings I have to get up to switch it off, so I do not go back to sleep.",
      },
      {
        ...DAWIT,
        am: "ብልህ ዘዴ ነው! አንድ ልማድ ለመለወጥ ምን ያህል ጊዜ ይወስዳል?",
        en: "A clever trick! How long does it take to change a habit?",
      },
      {
        ...SARA,
        am: "ሰዎች ይለያያሉ፤ ግን ብዙ ጊዜ ጥቂት ሳምንታት ተከታታይ ድግግሞሽ ይፈልጋል።",
        en: "People differ; but it often needs a few weeks of steady repetition.",
      },
      {
        ...DAWIT,
        am: "አንድ ቀን ካመለጠኝ እንደገና ከመጀመሪያ መጀመር አለብኝ?",
        en: "If I miss one day, must I start again from the beginning?",
      },
      {
        ...SARA,
        am: "በፍጹም አይደለም! አንድ ቀን ቢቀር ችግር የለውም፤ በሚቀጥለው ቀን መቀጠል ዋናው ነው።",
        en: "Not at all! Missing one day is no problem; continuing the next day is what matters.",
      },
      {
        ...DAWIT,
        am: "ጥሩ ነው። ሌሎች ምን ጥሩ ልማዶች አሉ?",
        en: "Good. What other good habits are there?",
      },
      {
        ...SARA,
        am: "ውሃ መጠጣት፣ ማንበብ፣ በየቀኑ መራመድና ቤተሰብን መርዳት።",
        en: "Drinking water, reading, walking every day, and helping the family.",
      },
      { ...DAWIT, am: "እኔ ምን ልጀምር?", en: "What should I start?" },
      {
        ...SARA,
        am: "ከመተኛትህ አንድ ሰዓት በፊት ስልክህን አጥፋ፤ በምትኩ ሃያ ደቂቃ አንብብ።",
        en: "An hour before you sleep, switch off your phone; instead, read for twenty minutes.",
      },
      {
        ...DAWIT,
        am: "ስልኬን ከመኝታ ቤቴ ውጭ ማስቀመጥ እችላለሁ?",
        en: "Can I keep my phone outside my bedroom?",
      },
      {
        ...SARA,
        am: "በጣም ጥሩ! አካባቢህን ለጥሩ ልማድ ምቹ አድርግ።",
        en: "Excellent! Make your surroundings suitable for the good habit.",
      },
      {
        ...DAWIT,
        am: "ልማዴን እንዴት መከታተል እችላለሁ?",
        en: "How can I keep track of my habit?",
      },
      {
        ...SARA,
        am: "በግድግዳ ላይ የቀን መቁጠሪያ ሰቅለህ እያንዳንዱን የተሳካ ቀን ምልክት አድርግ።",
        en: "Hang a calendar on the wall and mark every successful day.",
      },
      {
        ...DAWIT,
        am: "የተሳኩ ቀናት ሲበዙ ደስ ይለኛል ማለት ነው።",
        en: "That means I will be happy when the successful days increase.",
      },
      {
        ...SARA,
        am: "አዎ፤ ደግሞም ራስህን በትንሽ ስጦታ መሸለም ትችላለህ።",
        en: "Yes; and you can also reward yourself with a small gift.",
      },
      {
        ...DAWIT,
        am: "ከነገ ጀምሮ እሞክራለሁ። ትረዳኛለሽ?",
        en: "Starting from tomorrow I will try. Will you help me?",
      },
      {
        ...SARA,
        am: "እንዴታ! ማታ ማታ እደውልልሃለሁ፤ ሁለታችንም በአንድ ላይ ልማድ እንገንባ።",
        en: "Of course! Every evening I will call you; let both of us build habits together.",
      },
      {
        ...DAWIT,
        am: "አመሰግናለሁ ሳራ። ትንሽ ትንሽ እየሄድን ትልቅ ለውጥ እናመጣለን።",
        en: "Thank you, Sara. Going little by little, we will bring a big change.",
      },
    ],
    questions: [
      {
        prompt: "ዳዊት ለምን ክፍል ውስጥ እንቅልፍ ወሰደው?",
        correct: "እስከ ሌሊት በስልኩ ሲጫወት ስላደረ",
        options: [
          "እስከ ሌሊት በስልኩ ሲጫወት ስላደረ",
          "ስለታመመ",
          "ቁርስ ስላልበላ",
          "ብዙ ስለሮጠ",
        ],
      },
      {
        prompt: "ሳራ ልማድ እንዴት እንደሚፈጠር ምን አለች?",
        correct: "ደጋግመን ስናደርገው አእምሯችን ይለምደዋል",
        options: [
          "ደጋግመን ስናደርገው አእምሯችን ይለምደዋል",
          "በአንድ ቀን ይፈጠራል",
          "ሲነግሩን ብቻ ይፈጠራል",
          "በእድል ይፈጠራል",
        ],
      },
      {
        prompt: "ሳራ ቀደም ሲል ምን ታደርግ ነበር?",
        correct: "ዘግይታ ትነሳ ነበር",
        options: ["ዘግይታ ትነሳ ነበር", "ማልዳ ትነሳ ነበር", "ሁልጊዜ ትሮጥ ነበር", "ትምህርት ቤት አትሄድም ነበር"],
      },
      {
        prompt: "ሳራ ልማዷን ለመቀየር ምን አደረገች?",
        correct: "ዕቅድ አወጣች",
        options: ["ዕቅድ አወጣች", "ሰዓቷን ጣለች", "ትምህርት ቤት ቀየረች", "መተኛት አቆመች"],
      },
      {
        prompt: "ሳራ ሰዓቷን ከአልጋዋ ራቅ ያደረገችው ለምንድን ነው?",
        correct: "ለማጥፋት ተነስታ እንደገና እንዳትተኛ",
        options: [
          "ለማጥፋት ተነስታ እንደገና እንዳትተኛ",
          "ሰዓቱ እንዳይሰበር",
          "ድምፁ እንዳይሰማ",
          "ቦታ ስላልነበረ",
        ],
      },
      {
        prompt: "ልማድ ለመለወጥ ብዙ ጊዜ ምን ያህል ጊዜ ይፈጃል?",
        correct: "ጥቂት ሳምንታት ተከታታይ ድግግሞሽ",
        options: [
          "ጥቂት ሳምንታት ተከታታይ ድግግሞሽ",
          "አንድ ደቂቃ",
          "አሥር ዓመት",
          "ምንም አይፈጅም",
        ],
      },
      {
        prompt: "አንድ ቀን ቢያመልጥ ምን ማድረግ ይገባል?",
        correct: "በሚቀጥለው ቀን መቀጠል",
        options: ["በሚቀጥለው ቀን መቀጠል", "ሁሉንም መተው", "ከመጀመሪያ መጀመር", "ለሌሎች መናገር"],
      },
      {
        prompt: "ሳራ ከጠቀሰቻቸው ጥሩ ልማዶች ውስጥ የትኛው ነው?",
        correct: "ውሃ መጠጣት",
        options: ["ውሃ መጠጣት", "ዘግይቶ መተኛት", "ጥፍር መንከስ", "ስልክ ማየት"],
      },
      {
        prompt: "ሳራ ከመተኛት አንድ ሰዓት በፊት ምን እንዲያደርግ መከረችው?",
        correct: "ስልኩን አጥፍቶ ማንበብ",
        options: ["ስልኩን አጥፍቶ ማንበብ", "ተጨማሪ ጨዋታ መጫወት", "ምግብ መብላት", "መሮጥ"],
      },
      {
        prompt: "ዳዊት ስልኩን የት ሊያስቀምጥ አሰበ?",
        correct: "ከመኝታ ቤቱ ውጭ",
        options: ["ከመኝታ ቤቱ ውጭ", "ከትራሱ ሥር", "በኪሱ", "በትምህርት ቤት"],
      },
      {
        prompt: "ልማድን ለመከታተል ምን ይረዳል?",
        correct: "የቀን መቁጠሪያ ላይ የተሳኩ ቀናትን ምልክት ማድረግ",
        options: [
          "የቀን መቁጠሪያ ላይ የተሳኩ ቀናትን ምልክት ማድረግ",
          "ሁሉንም መርሳት",
          "ለማንም አለመናገር",
          "ዕቅድን መጣል",
        ],
      },
      {
        prompt: "ዳዊት ራሱን እንዴት መሸለም ይችላል?",
        correct: "በትንሽ ስጦታ",
        options: ["በትንሽ ስጦታ", "ትምህርት በመቅረት", "ዘግይቶ በመተኛት", "በመጣላት"],
      },
      {
        prompt: "ሳራ ዳዊትን ለመርዳት ምን ልታደርግ ቃል ገባች?",
        correct: "ማታ ማታ ልትደውልለት",
        options: ["ማታ ማታ ልትደውልለት", "ስልኩን ልትወስድ", "ቤቱ ልትኖር", "ልትጠላው"],
      },
    ],
  },

  // --------------------------------------------------------- traffic safety
  {
    slug: "traffic-safety",
    title: "Traffic Safety",
    titleAm: "የትራፊክ ደህንነት",
    lines: [
      {
        ...SARA,
        am: "ዳዊት፣ ዛሬ ወደ ትምህርት ቤት ስመጣ አንድ አደጋ ሲደርስ አየሁ።",
        en: "Dawit, today as I was coming to school, I saw an accident happen.",
      },
      {
        ...DAWIT,
        am: "ወይኔ! ምን ሆነ? ሰው ተጎዳ?",
        en: "Oh no! What happened? Was anyone hurt?",
      },
      {
        ...SARA,
        am: "አንድ ብስክሌተኛ ልጅ ቀይ መብራት ሳይጠብቅ መንገድ ሲያቋርጥ መኪና ገጨው።",
        en: "A boy on a bicycle crossed the road without waiting for the red light, and a car hit him.",
      },
      {
        ...DAWIT,
        am: "በጣም ያሳዝናል! ደህና ነው?",
        en: "How sad! Is he all right?",
      },
      {
        ...SARA,
        am: "እንደ እድል ሆኖ የራስ ቁር ለብሶ ነበር፤ ትንሽ ተጎዳ እንጂ አልከፋም።",
        en: "Luckily he was wearing a helmet; he was only slightly hurt, nothing worse.",
      },
      {
        ...DAWIT,
        am: "የራስ ቁር ሕይወት ያድናል አይደል?",
        en: "A helmet saves lives, doesn't it?",
      },
      {
        ...SARA,
        am: "አዎ፤ ጭንቅላትን ከጉዳት ይጠብቃል። ብስክሌት ሲነዱ ሁልጊዜ መልበስ አለብን።",
        en: "Yes; it protects the head from injury. When we ride a bicycle we must always wear it.",
      },
      {
        ...DAWIT,
        am: "ሹፌሩስ ፍጥነቱን ቀንሶ ነበር?",
        en: "And had the driver slowed down?",
      },
      {
        ...SARA,
        am: "ትንሽ ነው የቀነሰው፤ ሰዎች ብዙ ጊዜ ይቸኩላሉ፤ ግን ፍጥነት ከአደጋ ዋና ምክንያቶች አንዱ ነው።",
        en: "Only a little; people often hurry; but speed is one of the main causes of accidents.",
      },
      {
        ...DAWIT,
        am: "እኛስ መንገድ ስናቋርጥ ምን ማድረግ አለብን?",
        en: "And what must we do when we cross the road?",
      },
      {
        ...SARA,
        am: "መጀመሪያ የእግረኛ መሻገሪያ ፈልገን በዳር ቆመን ግራና ቀኝ ማየት አለብን።",
        en: "First we must find a pedestrian crossing, stand at the edge and look left and right.",
      },
      { ...DAWIT, am: "የትራፊክ መብራት ካለስ?", en: "And if there is a traffic light?" },
      {
        ...SARA,
        am: "አረንጓዴ ሲበራ ብቻ እናቋርጣለን፤ ግን መኪኖች መቆማቸውን ማረጋገጥ አለብን።",
        en: "We cross only when the green light is on; but we must make sure the cars have stopped.",
      },
      {
        ...DAWIT,
        am: "ቢጫው መብራት ምን ማለት ነው?",
        en: "What does the yellow light mean?",
      },
      {
        ...SARA,
        am: "«ተዘጋጅ» ማለት ነው፤ ቀዩ ሊበራ ስለሆነ መኪኖች ፍጥነት ይቀንሳሉ፤ እኛም መቆም አለብን።",
        en: "It means 'get ready'; the red is about to come on, so cars slow down; and we too must stop.",
      },
      {
        ...DAWIT,
        am: "ስልክ እያየን መንገድ ማቋረጥስ?",
        en: "And crossing the road while looking at a phone?",
      },
      {
        ...SARA,
        am: "አደገኛ ነው! ትኩረት ይበታተናል፤ ስለዚህ መቆም አለበት ብዬ አምናለሁ።",
        en: "It is dangerous! Attention is scattered; so I believe it should stop.",
      },
      {
        ...DAWIT,
        am: "በአውቶቡስ ወይም በመኪና ስንሄድስ?",
        en: "And when we travel by bus or car?",
      },
      {
        ...SARA,
        am: "የደህንነት ቀበቶ ማሰር አለብን፤ በአውቶቡስ ውስጥ ደግሞ ቆመን ስንሄድ እጃችንን በመያዣ ይዘን እንቆማለን።",
        en: "We must fasten the seat belt; and on a bus, when we stand, we hold on to the handle.",
      },
      {
        ...DAWIT,
        am: "እኔ አንዳንድ ጊዜ አውቶቡሱ ከመቆሙ በፊት እወርዳለሁ።",
        en: "Sometimes I get off before the bus has stopped.",
      },
      {
        ...SARA,
        am: "ይህ በጣም አደገኛ ነው! አውቶቡሱ ሙሉ በሙሉ እስኪቆም መጠበቅ አለብህ።",
        en: "That is very dangerous! You must wait until the bus has stopped completely.",
      },
      {
        ...DAWIT,
        am: "ልክ ነሽ፤ ከአሁን በኋላ እጠብቃለሁ። ማታ ሲጨልምስ?",
        en: "You are right; from now on I will wait. And at night when it gets dark?",
      },
      {
        ...SARA,
        am: "ብርሃን የሚያንጸባርቅ ልብስ መልበስ ጥሩ ነው፤ ሹፌሮች ከሩቅ ያዩናል።",
        en: "It is good to wear reflective clothing; drivers see us from afar.",
      },
      {
        ...DAWIT,
        am: "ትንንሽ ልጆችን በመንገድ ላይ ምን እናደርጋለን?",
        en: "What do we do with small children on the road?",
      },
      {
        ...SARA,
        am: "እጃቸውን ይዘን እናሻግራቸዋለን፤ ብቻቸውን መሻገር የለባቸውም።",
        en: "We hold their hands and take them across; they must not cross alone.",
      },
      {
        ...DAWIT,
        am: "አደጋ ሲከሰትስ?",
        en: "And when an accident happens?",
      },
      {
        ...SARA,
        am: "መጀመሪያ መረጋጋት፤ ከዚያ ለፖሊስና ለአምቡላንስ መደወል፤ የተጎዳውን ሰው ያለ ባለሙያ እርዳታ ማንቀሳቀስ አይገባም።",
        en: "First stay calm; then call the police and an ambulance; one should not move the injured person without a professional's help.",
      },
      {
        ...DAWIT,
        am: "ብዙ ነገር ተማርኩ። ለታናናሽ ተማሪዎች ማስተማር እንችላለን?",
        en: "I learned a lot. Can we teach the younger students?",
      },
      {
        ...SARA,
        am: "በጣም ጥሩ ሐሳብ! በትምህርት ቤት ሰልፍ ላይ ስለ ትራፊክ ደህንነት ልንነግራቸው እንችላለን።",
        en: "A very good idea! At the school assembly we can tell them about traffic safety.",
      },
      {
        ...DAWIT,
        am: "መምህራችን ይፈቅዳሉ ብዬ አስባለሁ። የመንገድ ደህንነት የሁላችንም ኃላፊነት ነው።",
        en: "I think our teacher will allow it. Road safety is everyone's responsibility.",
      },
    ],
    questions: [
      {
        prompt: "ሳራ ዛሬ ጠዋት ምን አየች?",
        correct: "አንድ የመንገድ አደጋ",
        options: ["አንድ የመንገድ አደጋ", "የብስክሌት ውድድር", "የትራፊክ ሰልፍ", "አዲስ መኪና"],
      },
      {
        prompt: "ብስክሌተኛው ልጅ መኪና የገጨው እንዴት ነው?",
        correct: "ቀይ መብራት ሳይጠብቅ መንገድ ሲያቋርጥ",
        options: [
          "ቀይ መብራት ሳይጠብቅ መንገድ ሲያቋርጥ",
          "በእግረኛ መሻገሪያ ሲሄድ",
          "በእግረኛ መንገድ ላይ ሲሄድ",
          "ቆሞ ሲጠብቅ",
        ],
      },
      {
        prompt: "ልጁ ብዙም ያልተጎዳው ለምንድን ነው?",
        correct: "የራስ ቁር ለብሶ ስለነበር",
        options: [
          "የራስ ቁር ለብሶ ስለነበር",
          "መኪናው ስለቆመ",
          "ፈጣን ስለሆነ",
          "ጠንካራ ስለሆነ",
        ],
      },
      {
        prompt: "ከአደጋ ዋና ምክንያቶች አንዱ ምንድን ነው?",
        correct: "ፍጥነት",
        options: ["ፍጥነት", "ዝናብ", "ዛፍ", "ሰዓት"],
      },
      {
        prompt: "መንገድ ከማቋረጥ በፊት ምን ማድረግ አለብን?",
        correct: "ግራና ቀኝ ማየት",
        options: ["ግራና ቀኝ ማየት", "መሮጥ", "ስልክ ማየት", "ዓይንን መጨፈን"],
      },
      {
        prompt: "በትራፊክ መብራት መቼ ነው የምናቋርጠው?",
        correct: "አረንጓዴ ሲበራ መኪኖች መቆማቸውን አረጋግጠን",
        options: [
          "አረንጓዴ ሲበራ መኪኖች መቆማቸውን አረጋግጠን",
          "ቀይ ሲበራ",
          "መብራቱ ሲጠፋ ብቻ",
          "ማንኛውንም ጊዜ",
        ],
      },
      {
        prompt: "ቢጫው መብራት ምን ማለት ነው?",
        correct: "ተዘጋጅ",
        options: ["ተዘጋጅ", "ሂድ", "ሩጥ", "ተኛ"],
      },
      {
        prompt: "ስልክ እያዩ መንገድ ማቋረጥ ለምን አደገኛ ነው?",
        correct: "ትኩረት ስለሚበታተን",
        options: ["ትኩረት ስለሚበታተን", "ስልክ ስለሚከብድ", "ስልክ ስለሚሞቅ", "ድምፅ ስለሚያወጣ"],
      },
      {
        prompt: "በመኪና ሲሄዱ ምን ማሰር አለብን?",
        correct: "የደህንነት ቀበቶ",
        options: ["የደህንነት ቀበቶ", "ጫማ ብቻ", "ቦርሳ", "መሀረብ"],
      },
      {
        prompt: "ዳዊት አንዳንድ ጊዜ የሚያደርገው አደገኛ ነገር ምንድን ነው?",
        correct: "አውቶቡሱ ከመቆሙ በፊት መውረድ",
        options: [
          "አውቶቡሱ ከመቆሙ በፊት መውረድ",
          "ቀበቶ ማሰር",
          "ብስክሌት መንዳት",
          "መንገድ ላይ መተኛት",
        ],
      },
      {
        prompt: "ማታ ሲጨልም ምን መልበስ ጥሩ ነው?",
        correct: "ብርሃን የሚያንጸባርቅ ልብስ",
        options: [
          "ብርሃን የሚያንጸባርቅ ልብስ",
          "ጥቁር ልብስ ብቻ",
          "ወፍራም ኮት",
          "ምንም አይለብሱም",
        ],
      },
      {
        prompt: "ትንንሽ ልጆች መንገድ እንዴት መሻገር አለባቸው?",
        correct: "ትልቅ ሰው እጃቸውን ይዞ",
        options: [
          "ትልቅ ሰው እጃቸውን ይዞ",
          "ብቻቸውን በፍጥነት",
          "በመሮጥ",
          "ዓይናቸውን ጨፍነው",
        ],
      },
      {
        prompt: "አደጋ ሲከሰት መጀመሪያ ምን ማድረግ አለብን?",
        correct: "መረጋጋት፤ ከዚያ ለፖሊስና ለአምቡላንስ መደወል",
        options: [
          "መረጋጋት፤ ከዚያ ለፖሊስና ለአምቡላንስ መደወል",
          "መሸሽ",
          "ፎቶ ማንሳት",
          "ሰውየውን ወዲያው ማንቀሳቀስ",
        ],
      },
      {
        prompt: "ዳዊትና ሳራ ለታናናሽ ተማሪዎች ምን ለማድረግ አሰቡ?",
        correct: "በትምህርት ቤት ሰልፍ ላይ ስለ ትራፊክ ደህንነት መንገር",
        options: [
          "በትምህርት ቤት ሰልፍ ላይ ስለ ትራፊክ ደህንነት መንገር",
          "ፊልም ማሳየት",
          "ብስክሌት መስጠት",
          "ፈተና መስጠት",
        ],
      },
    ],
  },
];
