// Advanced vocabulary lessons. Unlike WORD_CATEGORIES (prisma/content.ts),
// each word carries an explanation and an example sentence, which the lesson
// shows on study cards before the quiz. They are kept separate so the long
// phrases don't spill into Spelling and the Fidel puzzles.

export type AdvancedWord = {
  am: string;
  en: string;
  emoji: string;
  group: string;
  note: string;
  example: { am: string; en: string };
};

export type AdvancedWordCategory = {
  slug: string;
  title: string;
  titleAm: string;
  intro: string;
  words: AdvancedWord[];
};

const STORY = "የልደት ታሪክ · The Nativity story";
const CHURCH = "በቤተ ክርስቲያን · At church";
const HOME = "በዓሉ በቤት · The feast at home";
const CUSTOMS = "ጨዋታና ወግ · Games and customs";

const w = (
  group: string,
  am: string,
  en: string,
  emoji: string,
  note: string,
  exAm: string,
  exEn: string,
): AdvancedWord => ({
  group,
  am,
  en,
  emoji,
  note,
  example: { am: exAm, en: exEn },
});

export const ADVANCED_WORD_CATEGORIES: AdvancedWordCategory[] = [
  {
    slug: "christmas",
    title: "Christmas",
    titleAm: "ገና",
    intro:
      "ገና (ልደት) ጌታችን ኢየሱስ ክርስቶስ የተወለደበትን ቀን የምናከብርበት በዓል ነው። በመጀመሪያ ቃላቱን አንብቡ፣ በ🔊 አዳምጡ፣ ምሳሌዎቹን ተናገሩ፤ ከዚያ ጥያቄውን ጀምሩ።",
    words: [
      // ------------------------------------------------------------ story
      w(STORY, "ገና", "Genna (Ethiopian Christmas)", "🎄", "የጌታ ልደት በዓል፤ ብዙ ጊዜ ታኅሣሥ 29 ይከበራል።", "ገና በታኅሣሥ ወር ይከበራል።", "Genna is celebrated in the month of Tahsas."),
      w(STORY, "ልደት", "birth / Nativity", "🎂", "መወለድ፤ ቤተ ክርስቲያን ገናን «ልደት» ትለዋለች።", "ዛሬ የጌታችን ልደት ነው።", "Today is the birth of our Lord."),
      w(STORY, "ቤተልሔም", "Bethlehem", "🏘️", "ኢየሱስ የተወለደባት ከተማ።", "ኢየሱስ በቤተልሔም ተወለደ።", "Jesus was born in Bethlehem."),
      w(STORY, "በረት", "stable / cattle shed", "🐄", "ከብቶች የሚያድሩበት ቤት።", "ኢየሱስ በበረት ውስጥ ተወለደ።", "Jesus was born in a stable."),
      w(STORY, "ግርግም", "manger", "🌾", "የከብቶች መብያ፤ ሕፃኑ የተኛበት።", "ሕፃኑ በግርግም ተኛ።", "The baby lay in a manger."),
      w(STORY, "ድንግል ማርያም", "the Virgin Mary", "👩‍🍼", "የጌታ እናት።", "ድንግል ማርያም ልጇን አቀፈች።", "The Virgin Mary held her son."),
      w(STORY, "ዮሴፍ", "Joseph", "🧔", "ማርያምን ይጠብቅ የነበረ ጻድቅ ሰው።", "ዮሴፍ ከማርያም ጋር ወደ ቤተልሔም ሄደ።", "Joseph went to Bethlehem with Mary."),
      w(STORY, "መልአክ", "angel", "👼", "የእግዚአብሔር መልእክተኛ።", "መልአኩ የምሥራች ነገራቸው።", "The angel told them the good news."),
      w(STORY, "እረኞች", "shepherds", "🐑", "በጎችን የሚጠብቁ ሰዎች።", "እረኞች በሌሊት በጎቻቸውን ይጠብቁ ነበር።", "The shepherds were guarding their sheep at night."),
      w(STORY, "ኮከብ", "star", "⭐", "ሰብአ ሰገልን የመራቸው ብርሃን።", "ኮከቡ መንገድ መራቸው።", "The star showed them the way."),
      w(STORY, "ሰብአ ሰገል", "the Magi (wise men)", "🐫", "ከምሥራቅ የመጡ ጥበበኞች።", "ሰብአ ሰገል ከምሥራቅ መጡ።", "The Magi came from the East."),
      w(STORY, "ወርቅ", "gold", "👑", "የንጉሥነት ምልክት የሆነ ስጦታ።", "ወርቅ የንጉሥነት ምልክት ነው።", "Gold is a sign of kingship."),
      w(STORY, "ዕጣን", "frankincense", "💨", "የክህነትና የአምልኮ ምልክት።", "በቤተ ክርስቲያን ዕጣን ይታጠናል።", "Incense is burned in church."),
      w(STORY, "ከርቤ", "myrrh", "🏺", "መራራ ሽቶ፤ የመከራው ምልክት።", "ከርቤ የመከራ ምልክት ነው።", "Myrrh is a sign of suffering."),
      // ----------------------------------------------------------- church
      w(CHURCH, "ጾም", "fast", "🚫", "ከገና በፊት ከሥጋና ከወተት ምግብ መራቅ።", "አባቴ የገናን ጾም ይጾማል።", "My father keeps the Christmas fast."),
      w(CHURCH, "ዋዜማ", "eve (of a feast)", "🌆", "በዓል ከመድረሱ በፊት ያለው ቀን።", "የገና ዋዜማ በጣም ደስ ይላል።", "Christmas Eve is very joyful."),
      w(CHURCH, "ማኅሌት", "night-long hymn service", "🎶", "ሌሊቱን በዝማሬ የሚከናወን አገልግሎት።", "ካህናት ማኅሌት ይቆማሉ።", "The priests stand for the night hymns."),
      w(CHURCH, "ቅዳሴ", "the Divine Liturgy", "⛪", "የቤተ ክርስቲያን የጸሎት ሥርዓት።", "ከቅዳሴ በኋላ ወደ ቤት እንሄዳለን።", "After the liturgy we go home."),
      w(CHURCH, "ነጠላ", "white cotton shawl", "🧣", "በበዓል የሚለበስ ነጭ የጥጥ ልብስ።", "እናቴ ነጭ ነጠላ ለበሰች።", "My mother put on a white netela."),
      w(CHURCH, "ጧፍ", "wax taper (candle)", "🕯️", "በእጅ ተይዞ የሚበራ ቀጭን ሻማ።", "ምእመናን ጧፍ ያበራሉ።", "The worshippers light tapers."),
      w(CHURCH, "ከበሮ", "church drum", "🥁", "በዝማሬ ጊዜ የሚመታ የሙዚቃ መሣሪያ።", "ዲያቆኑ ከበሮ ይመታል።", "The deacon beats the drum."),
      w(CHURCH, "ጸናጽል", "sistrum", "🔔", "በእጅ እየተወዘወዘ ድምፅ የሚሰጥ መሣሪያ።", "ጸናጽል በዝማሬ ጊዜ ይወዛወዛል።", "The sistrum is shaken during the hymns."),
      w(CHURCH, "መቋሚያ", "prayer staff", "🦯", "ካህናት የሚደገፉበትና በዝማሬ የሚጠቀሙበት በትር።", "ካህኑ መቋሚያ ይይዛል።", "The priest holds a prayer staff."),
      // ------------------------------------------------------------- home
      w(HOME, "በዓል", "holiday / feast day", "🎉", "በደስታ የሚከበር ልዩ ቀን።", "ገና ትልቅ በዓል ነው።", "Genna is a great holiday."),
      w(HOME, "ዶሮ ወጥ", "spicy chicken stew", "🍲", "ለበዓል የሚሠራ ተወዳጅ ወጥ።", "እናቴ ዶሮ ወጥ ትሠራለች።", "My mother cooks doro wat."),
      w(HOME, "እንጀራ", "injera", "🥞", "ከጤፍ የሚጋገር ምግብ።", "እንጀራ በወጥ እንበላለን።", "We eat injera with stew."),
      w(HOME, "ዳቦ", "holiday bread", "🍞", "ለበዓል የሚጋገር ትልቅ ዳቦ።", "አያቴ ትልቅ ዳቦ ጋገረች።", "My grandmother baked a big loaf."),
      w(HOME, "ቡና", "coffee", "☕", "በቤተሰብ ዙሪያ የሚፈላ መጠጥ።", "ከምግብ በኋላ ቡና ይፈላል።", "After the meal coffee is brewed."),
      w(HOME, "ፍስክ", "breaking the fast", "🍗", "ጾም ካለቀ በኋላ መብላት መጀመር።", "በገና ሌሊት እንፈስካለን።", "On Christmas night we break the fast."),
      // ---------------------------------------------------------- customs
      w(CUSTOMS, "የገና ጨዋታ", "the Genna game", "🏑", "በዱላና በኳስ የሚጫወቱት ባህላዊ ጨዋታ።", "ወጣቶች የገና ጨዋታ ይጫወታሉ።", "The young people play the Genna game."),
      w(CUSTOMS, "ሩር", "the ball of the Genna game", "🥎", "ተጫዋቾች በዱላ የሚመቱት ትንሽ ኳስ።", "ሩሯን በዱላ መታት።", "He hit the ball with his stick."),
      w(CUSTOMS, "ላሊበላ", "Lalibela", "🏔️", "ከዐለት የተፈለፈሉ አብያተ ክርስቲያናት ያሉባት ከተማ።", "ብዙ ሰዎች ለገና ወደ ላሊበላ ይጓዛሉ።", "Many people travel to Lalibela for Genna."),
      w(CUSTOMS, "ምእመናን", "worshippers / the faithful", "🙏", "በእምነት የሚሰበሰቡ ሰዎች።", "ምእመናን ነጭ ለብሰው ይመጣሉ።", "The faithful come dressed in white."),
      w(CUSTOMS, "ምጽዋት", "alms / charity", "🤲", "ለተቸገሩ ሰዎች መስጠት።", "በበዓል ምጽዋት እንሰጣለን።", "At the holiday we give to those in need."),
      w(CUSTOMS, "እንኳን አደረሳችሁ", "holiday greeting", "💐", "«በሰላም ለበዓሉ አደረሳችሁ» የሚል የበዓል ሰላምታ።", "እንኳን ለገና በዓል አደረሳችሁ።", "Happy Christmas to you all."),
    ],
  },
];
