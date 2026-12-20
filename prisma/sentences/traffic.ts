import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const TRAFFIC: SentenceLessonEntry = {
  slug: "traffic",
  title: "Traffic Safety",
  titleAm: "የትራፊክ ደህንነት",
  steps: [
    {
      title: "Meet the road words",
      titleAm: "የመንገድ ቃላት",
      explanation:
        "እነዚህ ቃላት ስለ መንገድና ትራፊክ ደህንነት ለመናገር ያስፈልጉናል። እያንዳንዱን ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት መንገድን በደህና ማቋረጥ፣ ምልክቶችን መረዳትና የትራፊክ ሕግን በአማርኛ መግለጽ እንማራለን።",
      examples: [
        { am: "መንገድ", en: "road 🛣️" },
        { am: "መኪና", en: "car 🚗" },
        { am: "አውቶቡስ", en: "bus 🚌" },
        { am: "ብስክሌት", en: "bicycle 🚲" },
        { am: "የትራፊክ መብራት", en: "traffic light 🚦" },
        { am: "የእግረኛ መሻገሪያ", en: "pedestrian crossing" },
        { am: "የእግረኛ መንገድ", en: "pavement / sidewalk" },
        { am: "የትራፊክ ፖሊስ", en: "traffic police 👮" },
        { am: "ሹፌር", en: "driver" },
        { am: "እግረኛ", en: "pedestrian 🚶" },
        { am: "አደጋ", en: "accident" },
        { am: "ፍጥነት", en: "speed" },
        { am: "የራስ ቁር", en: "helmet ⛑️" },
        { am: "የደህንነት ቀበቶ", en: "seat belt" },
      ],
    },
    {
      title: "Describing the road",
      titleAm: "ቅጽሎች",
      formula: "ቅጽል + ስም",
      explanation:
        "ቅጽል መንገዱ ወይም መኪናው ምን እንደሚመስል ይነግረናል፤ ከስሙ በፊት ይመጣል። አንዳንድ ቅጽሎች ከ«የ» ወይም «የሚ» ቅጥያ ጋር ይመጣሉ፦ የተጨናነቀ መንገድ (a busy road)፣ ደህንነቱ የተጠበቀ (safe)።",
      tip: "አደገኛ (dangerous) ↔ ደህና (safe) · ፈጣን (fast) ↔ ዝግተኛ (slow)።",
      examples: [
        { am: "አደገኛ መንገድ", en: "a dangerous road" },
        { am: "የተጨናነቀ መንገድ", en: "a busy road" },
        { am: "ጠባብ መንገድ", en: "a narrow road" },
        { am: "ሰፊ መንገድ", en: "a wide road" },
        { am: "ፈጣን መኪና", en: "a fast car" },
        { am: "ደህና መንገድ", en: "a safe road" },
        { am: "ጨለማ መንገድ", en: "a dark road" },
      ],
    },
    {
      title: "What does the signal mean?",
      titleAm: "ነው ፣ ናት ፣ ናቸው",
      formula: "ባለቤት + ስም / ቅጽል + ነው",
      explanation:
        "የትራፊክ መብራት ሦስት ቀለማት አሉት፤ እያንዳንዱ ቀለም የራሱ ትርጉም አለው። ትርጉሙን ለመናገር «ነው» እንጠቀማለን፤ ግሱ ሁልጊዜ በዐረፍተ ነገሩ መጨረሻ ላይ ይቀመጣል።",
      tip: "ቀይ = ቁም · ቢጫ = ተዘጋጅ · አረንጓዴ = ሂድ።",
      examples: [
        {
          am: "ይህ መንገድ አደገኛ ነው።",
          en: "This road is dangerous.",
          parts: [
            other("ይህ", "this"),
            noun("መንገድ", "road"),
            adj("አደገኛ", "dangerous"),
            verb("ነው", "is"),
          ],
        },
        {
          am: "ይህ የትራፊክ መብራት ነው።",
          en: "This is a traffic light.",
        },
        {
          am: "ቀዩ መብራት የ«ቁም» ምልክት ነው።",
          en: "The red light is the sign for stop.",
        },
        {
          am: "አረንጓዴ መብራት የ«ሂድ» ምልክት ነው።",
          en: "The green light is the sign for go.",
        },
        {
          am: "ቢጫ መብራት የ«ተዘጋጅ» ምልክት ነው።",
          en: "The yellow light is the sign for get ready.",
        },
        {
          am: "ጥንቃቄ የሕይወት ጥበቃ ነው።",
          en: "Care is the protection of life.",
        },
      ],
    },
    {
      title: "What does it do?",
      titleAm: "ባለቤት + ግስ",
      formula: "ባለቤት + ግስ",
      explanation:
        "ግስ አንድ ሰው ወይም ነገር ምን እንደሚያደርግ ይነግረናል። ለ«እሱ» ወይም ለአንድ ነገር ግሱ በ«ይ» ይጀምርና በ«ል» ይጨርሳል፤ ከአንድ በላይ ሲሆኑ በ«ሉ» ይጨርሳል።",
      tip: "ምሳሌ ግሶች፦ ይቆማል ፣ ይነዳል ፣ ይደርሳል ፣ ይበራል ፣ ያቋርጣሉ።",
      examples: [
        {
          am: "መኪናው ይቆማል።",
          en: "The car stops.",
          parts: [subj("መኪናው", "the car"), verb("ይቆማል", "stops")],
        },
        {
          am: "አውቶቡሱ ይደርሳል።",
          en: "The bus arrives.",
          parts: [subj("አውቶቡሱ", "the bus"), verb("ይደርሳል", "arrives")],
        },
        {
          am: "ሹፌሩ ይነዳል።",
          en: "The driver drives.",
          parts: [subj("ሹፌሩ", "the driver"), verb("ይነዳል", "drives")],
        },
        {
          am: "መብራቱ ይበራል።",
          en: "The light comes on.",
          parts: [subj("መብራቱ", "the light"), verb("ይበራል", "comes on")],
        },
        {
          am: "እግረኞች ያቋርጣሉ።",
          en: "The pedestrians cross.",
          parts: [subj("እግረኞች", "the pedestrians"), verb("ያቋርጣሉ", "cross")],
        },
      ],
    },
    {
      title: "Safe actions",
      titleAm: "ባለቤት + ተሳቢ + ግስ",
      formula: "ተሳቢ + ግስ",
      explanation:
        "ድርጊቱ የሚደረግበት ነገር ተሳቢ ነው። የታወቀ ነገር ከሆነ «ን» ይጨመርበታል፦ የትራፊክ መብራቱን። ያልታወቀ ተራ ነገር ሲሆን ቅጥያ አያስፈልግም፦ መንገድ አቋርጣለሁ። ቅደም ተከተሉ ተሳቢ → ግስ ነው።",
      examples: [
        {
          am: "መንገድ አቋርጣለሁ።",
          en: "I cross the road.",
          parts: [obj("መንገድ", "the road"), verb("አቋርጣለሁ", "I cross")],
        },
        {
          am: "ግራና ቀኝ አያለሁ።",
          en: "I look left and right.",
          parts: [obj("ግራና ቀኝ", "left and right"), verb("አያለሁ", "I look")],
        },
        {
          am: "የትራፊክ መብራቱን እጠብቃለሁ።",
          en: "I wait for the traffic light.",
          parts: [
            obj("የትራፊክ መብራቱን", "the traffic light"),
            verb("እጠብቃለሁ", "I wait for"),
          ],
        },
        {
          am: "ምልክቱን አከብራለሁ።",
          en: "I obey the sign.",
          parts: [obj("ምልክቱን", "the sign"), verb("አከብራለሁ", "I obey")],
        },
        {
          am: "የደህንነት ቀበቶ አስራለሁ።",
          en: "I fasten the seat belt.",
          parts: [obj("የደህንነት ቀበቶ", "a seat belt"), verb("አስራለሁ", "I fasten")],
        },
        {
          am: "የራስ ቁር እለብሳለሁ።",
          en: "I wear a helmet.",
          parts: [obj("የራስ ቁር", "a helmet"), verb("እለብሳለሁ", "I wear")],
        },
      ],
    },
    {
      title: "Where? On, at and beside",
      titleAm: "በ… ፣ ላይ ፣ ዳር",
      explanation:
        "ቦታን ለመናገር «በ» ቅድመ ቅጥያና እንደ «ላይ»፣ «ዳር»፣ «ውስጥ»፣ «መሃል» ያሉ ቃላትን እንጠቀማለን። እነዚህ ቃላት ከስሙ በኋላ ይቀመጣሉ፦ በመንገድ ዳር (beside the road)፣ በመኪና ውስጥ (inside the car)።",
      tip: "ላይ = on · ዳር = edge/beside · ውስጥ = inside · መሃል = middle።",
      examples: [
        {
          am: "በእግረኛ መሻገሪያ አቋርጣለሁ።",
          en: "I cross at the pedestrian crossing.",
        },
        {
          am: "በእግረኛ መንገድ እሄዳለሁ።",
          en: "I walk on the pavement.",
        },
        {
          am: "በመንገድ ዳር እቆማለሁ።",
          en: "I stand beside the road.",
        },
        {
          am: "በመኪና ውስጥ እቀመጣለሁ።",
          en: "I sit inside the car.",
        },
        {
          am: "በመንገድ መሃል አልጫወትም።",
          en: "I do not play in the middle of the road.",
        },
      ],
    },
    {
      title: "Asking questions",
      titleAm: "ጥያቄ",
      explanation:
        "«የት» ስለ ቦታ፣ «መቼ» ስለ ጊዜ፣ «ምን» ስለ ነገር፣ «ማን» ስለ ሰው፣ «ለምን» ስለ ምክንያት ለመጠየቅ ይጠቅማሉ። የጥያቄ ቃሉ ብዙ ጊዜ በዐረፍተ ነገሩ መጀመሪያ ወይም ከግሱ በፊት ይመጣል። ስለ ብዙ ሰዎች ስንጠይቅ ግሱ በ«እን…» ይጀምራል፦ እናደርጋለን (we do)።",
      examples: [
        {
          am: "መንገዱን የት ነው የምናቋርጠው?",
          en: "Where do we cross the road?",
        },
        {
          am: "መብራቱ ቀይ ሲሆን ምን እናደርጋለን?",
          en: "What do we do when the light is red?",
        },
        {
          am: "ሹፌሩ ለምን ፍጥነት ቀነሰ?",
          en: "Why did the driver slow down?",
        },
        {
          am: "ብስክሌት ስንነዳ ምን መልበስ አለብን?",
          en: "What must we wear when we ride a bicycle?",
        },
        {
          am: "አደጋ ሲከሰት ማንን እንጠራለን?",
          en: "Whom do we call when an accident happens?",
        },
        {
          am: "መንገድ ከማቋረጣችን በፊት ምን እናደርጋለን?",
          en: "What do we do before crossing the road?",
        },
      ],
    },
    {
      title: "Commands and warnings",
      titleAm: "ትእዛዝና ማስጠንቀቂያ",
      explanation:
        "ትእዛዝ አጭር ዐረፍተ ነገር ነው፤ ለወንድ፣ ለሴትና ለብዙ ሰዎች ይለያያል። ክልከላ ለመናገር «አት…» እንጠቀማለን፦ አትሩጥ (ለወንድ)፣ አትሩጪ (ለሴት)፣ አትሩጡ (ለብዙ)። ማስጠንቀቂያ ደግሞ «ተጠንቀቅ!» ይባላል።",
      tip: "ቁም / ቁሚ / ቁሙ = stop (ወንድ / ሴት / ብዙ) · ተጠንቀቅ / ተጠንቀቂ / ተጠንቀቁ = be careful።",
      examples: [
        {
          am: "ቁም!",
          en: "Stop! (to a boy)",
        },
        {
          am: "ተጠንቀቂ!",
          en: "Be careful! (to a girl)",
        },
        {
          am: "ተጠንቀቁ!",
          en: "Be careful! (to several people)",
        },
        {
          am: "አትሩጥ።",
          en: "Do not run. (to a boy)",
        },
        {
          am: "መንገድ ላይ አትጫወት።",
          en: "Do not play on the road. (to a boy)",
        },
        {
          am: "ቀይ መብራት ሲበራ አታቋርጥ።",
          en: "Do not cross when the red light is on. (to a boy)",
        },
        {
          am: "በስልክ እያወራህ መንገድ አታቋርጥ።",
          en: "Do not cross the road while talking on the phone. (to a boy)",
        },
      ],
    },
    {
      title: "Forbidden and not allowed",
      titleAm: "ክልክል ነው",
      explanation:
        "አንድ ነገር እንደማይፈቀድ ለመናገር «ክልክል ነው» ወይም «አይፈቀድም» እንላለን። ድርጊቱ በ«መ…» ቅርጽ ከፊት ይቀመጣል፦ መንገድ ላይ መጫወት ክልክል ነው። ድርጊትን ለመካድ ግሱን በ«አል… ም» እንከብበዋለን።",
      tip: "ክልክል ነው = it is forbidden · አይፈቀድም = it is not allowed።",
      examples: [
        {
          am: "መንገድ ላይ መጫወት ክልክል ነው።",
          en: "Playing on the road is forbidden.",
        },
        {
          am: "በፍጥነት መንዳት ክልክል ነው።",
          en: "Driving fast is forbidden.",
        },
        {
          am: "ያለ ቀበቶ መንዳት አይፈቀድም።",
          en: "Driving without a seat belt is not allowed.",
        },
        {
          am: "ሹፌሩ አይቸኩልም።",
          en: "The driver does not hurry.",
        },
        {
          am: "እኔ ቀይ መብራት አላልፍም።",
          en: "I do not pass a red light.",
        },
      ],
    },
    {
      title: "What happened? The past",
      titleAm: "ያለፈ ጊዜ",
      explanation:
        "ቀደም ብለው የተከናወኑ ነገሮችን ለመናገር ግሱ ይለወጣል፦ ያቋርጣል → አቋረጠ፣ አቋርጣለሁ → አቋረጥኩ። «ትናንት» እና «አንድ ቀን» የሚሉ የጊዜ ቃላት ከዚህ ጋር ይመጣሉ። ባለቤቱ ሴት ሲሆን ግሱ በ«ች» ይጨርሳል።",
      examples: [
        {
          am: "ትናንት መንገድ በጥንቃቄ አቋረጥኩ።",
          en: "Yesterday I crossed the road carefully.",
        },
        {
          am: "አንድ መኪና በፍጥነት አለፈ።",
          en: "A car passed quickly.",
        },
        {
          am: "ሹፌሩ ፍጥነቱን ቀነሰ።",
          en: "The driver reduced his speed.",
          parts: [subj("ሹፌሩ", "the driver"), obj("ፍጥነቱን", "his speed"), verb("ቀነሰ", "reduced")],
        },
        {
          am: "አደጋ ደረሰ።",
          en: "An accident occurred.",
        },
        {
          am: "ፖሊሱ ሰዎቹን ረዳ።",
          en: "The police officer helped the people.",
        },
        {
          am: "አምቡላንስ ቶሎ መጣ።",
          en: "The ambulance came quickly.",
        },
      ],
    },
    {
      title: "Tomorrow and every day",
      titleAm: "መጪና ልማዳዊ ጊዜ",
      explanation:
        "ወደፊት የሚሆነውን ለመናገር «ነገ» እንጠቀማለን፤ ልማድን ለመግለጽ ደግሞ «ሁልጊዜ»፣ «በየቀኑ»፣ «ብዙ ጊዜ» እንላለን። የጊዜ ቃሉ በዐረፍተ ነገሩ መጀመሪያ ይቀመጣል፤ ግሱ መጨረሻ ላይ ነው።",
      examples: [
        {
          am: "ነገ በእግሬ ወደ ትምህርት ቤት እሄዳለሁ።",
          en: "Tomorrow I will walk to school.",
        },
        {
          am: "ሁልጊዜ በእግረኛ መሻገሪያ አቋርጣለሁ።",
          en: "I always cross at the pedestrian crossing.",
        },
        {
          am: "በየቀኑ አውቶቡስ እጠብቃለሁ።",
          en: "Every day I wait for the bus.",
        },
        {
          am: "ብዙ ጊዜ ብስክሌት እነዳለሁ።",
          en: "I often ride a bicycle.",
        },
        {
          am: "ከትምህርት በኋላ ከጓደኞቼ ጋር እመለሳለሁ።",
          en: "After school I go back with my friends.",
        },
      ],
    },
    {
      title: "Reasons and results",
      titleAm: "ምክንያትና ውጤት",
      explanation:
        "ሕጎች ለምን እንዳሉ ለማስረዳት «ምክንያቱም» (because)፣ «ስለዚህ» (so) እና «ለ…» (for / to) እንጠቀማለን። ምክንያቱን ወይም ውጤቱን ከድርብ ሰረዝ «፤» በኋላ እናስቀምጣለን።",
      tip: "ሕይወት ያድናል = saves life · ጭንቅላትን ይጠብቃል = protects the head።",
      examples: [
        {
          am: "ቀዩ መብራት ሲበራ መኪኖች ይቆማሉ፤ ስለዚህ እግረኞች ያቋርጣሉ።",
          en: "When the red light is on, cars stop; so pedestrians cross.",
        },
        {
          am: "ፍጥነት አደጋ ያመጣል።",
          en: "Speed brings accidents.",
        },
        {
          am: "ሹፌሩ ፍጥነቱን ቀነሰ፤ ምክንያቱም ልጆች አሉ።",
          en: "The driver slowed down; because there are children.",
        },
        {
          am: "መንገዱ ጠባብ ነው፣ ስለዚህ ጥንቃቄ ያስፈልጋል።",
          en: "The road is narrow, so care is needed.",
        },
        {
          am: "የራስ ቁር ጭንቅላትን ይጠብቃል።",
          en: "A helmet protects the head.",
        },
        {
          am: "ቀበቶ ሕይወት ያድናል።",
          en: "A seat belt saves lives.",
        },
      ],
    },
    {
      title: "When, if and before",
      titleAm: "ሲ… ፣ ካል… ፣ ከ… በፊት",
      explanation:
        "«ሲ…» ማለት «በሆነ ጊዜ» ነው፦ መንገድ ስናቋርጥ (when we cross)። «ካል…» ማለት «ባላደረግን» ነው፦ ካላሰርን (if we do not fasten)። «ከ… በፊት» ማለት ከአንድ ድርጊት በፊት ማለት ነው፦ ከመሻገራችን በፊት (before we cross)።",
      tip: "ሲ… = when · ካል… = if not · ከ… በፊት = before።",
      examples: [
        {
          am: "መንገድ ስናቋርጥ ግራና ቀኝ እናያለን።",
          en: "When we cross the road, we look left and right.",
        },
        {
          am: "መኪና ሲመጣ እንቆማለን።",
          en: "When a car comes, we stop.",
        },
        {
          am: "ቀበቶ ካላሰርን አደጋ ሲደርስ እንጎዳለን።",
          en: "If we do not fasten the belt, we get hurt when an accident happens.",
        },
        {
          am: "ከመሻገራችን በፊት መኪኖች መቆማቸውን ማረጋገጥ አለብን።",
          en: "Before we cross, we must make sure the cars have stopped.",
        },
        {
          am: "ሲጨልም ብርሃን የሚያንጸባርቅ ልብስ እንለብሳለን።",
          en: "When it gets dark, we wear reflective clothing.",
        },
      ],
    },
    {
      title: "Must and should",
      titleAm: "አለብን ፣ ይገባል",
      explanation:
        "ግዴታን ለመግለጽ ድርጊቱን በ«መ…» ቅርጽ ጽፈን «አለብን» (we must)፣ «አለባቸው» (they must) ወይም «ይገባል» (one should) እንላለን። «የለባቸውም» ማለት «ማድረግ አይገባቸውም» (must not) ማለት ነው።",
      tip: "ማክበር አለብን = we must obey · ማቋረጥ የለባቸውም = they must not cross።",
      examples: [
        {
          am: "ጥንቃቄ ማድረግ አለብን።",
          en: "We must be careful.",
        },
        {
          am: "ሕግ ማክበር ይገባል።",
          en: "One should obey the law.",
        },
        {
          am: "እግረኞችም ሹፌሮችም ሕግ ማክበር አለባቸው።",
          en: "Both pedestrians and drivers must obey the law.",
        },
        {
          am: "ልጆች ብቻቸውን መንገድ ማቋረጥ የለባቸውም።",
          en: "Children must not cross the road alone.",
        },
        {
          am: "የመንገድ ደህንነት የሁላችንም ኃላፊነት ነው።",
          en: "Road safety is everyone's responsibility.",
        },
      ],
    },
    {
      title: "Put it together: crossing the road safely",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ መንገድን በደህና ስለ ማቋረጥ የተጻፈ አንቀጽ ነው። በዚህ ትምህርት የተማርነውን ሁሉ ይጠቀማል፦ «ሲ…»፣ «ከ… በፊት»፣ ምክንያት፣ ግዴታና ክልከላ። ስለ ትምህርት ቤት መንገዳችሁ የራሳችሁን አንቀጽ ጻፉ!",
      examples: [
        { am: "ከመሻገሬ በፊት ግራና ቀኝ አያለሁ።", en: "(1) Before I cross I look left and right." },
        { am: "መብራቱ አረንጓዴ ሲሆን አቋርጣለሁ።", en: "(2) When the light is green I cross." },
        { am: "በእግረኛ መሻገሪያ ብቻ እሄዳለሁ።", en: "(3) I only go by the pedestrian crossing." },
        { am: "ምክንያቱም ጥንቃቄ ሕይወት ያድናል።", en: "(4) Because care saves lives." },
        { am: "ስለዚህ ሁልጊዜ ሕግ አከብራለሁ።", en: "(5) So I always obey the rules." },
      ],
    },
  ],
  exercises: [
    fill("This road is dangerous.", "ይህ መንገድ አደገኛ ___።", "ነው", ["ነው", "ናት", "ነኝ", "ናቸው"]),
    order("The red light is the sign for stop.", "ቀዩ መብራት የ«ቁም» ምልክት ነው።"),
    fill("The car stops.", "መኪናው ___።", "ይቆማል", ["ይቆማል", "እቆማለሁ", "ትቆማለች", "እንቆማለን"]),
    order("I cross the road.", "መንገድ አቋርጣለሁ።"),
    fill("I wait for the traffic light.", "የትራፊክ መብራቱን ___።", "እጠብቃለሁ", ["እጠብቃለሁ", "ይጠብቃል", "ትጠብቃለች", "እንጠብቃለን"]),
    order("I wear a helmet.", "የራስ ቁር እለብሳለሁ።"),
    fill("I walk on the pavement.", "___ እሄዳለሁ።", "በእግረኛ መንገድ", ["በእግረኛ መንገድ", "በመንገድ መሃል", "በመኪና ውስጥ", "በቀይ መብራት"]),
    order("Where do we cross the road?", "መንገዱን የት ነው የምናቋርጠው?"),
    fill("Do not run. (to a boy)", "___።", "አትሩጥ", ["አትሩጥ", "አትሩጪ", "አትሩጡ", "እሮጣለሁ"]),
    fill("Be careful! (to several people)", "___!", "ተጠንቀቁ", ["ተጠንቀቁ", "ተጠንቀቅ", "ተጠንቀቂ", "እጠነቀቃለሁ"]),
    order("Playing on the road is forbidden.", "መንገድ ላይ መጫወት ክልክል ነው።"),
    fill("Driving without a seat belt is not allowed.", "ያለ ቀበቶ መንዳት ___።", "አይፈቀድም", ["አይፈቀድም", "ይፈቀዳል", "ነው", "አለብን"]),
    order("Yesterday I crossed the road carefully.", "ትናንት መንገድ በጥንቃቄ አቋረጥኩ።"),
    fill("The driver reduced his speed.", "ሹፌሩ ፍጥነቱን ___።", "ቀነሰ", ["ቀነሰ", "ይቀንሳል", "እቀንሳለሁ", "ትቀንሳለች"]),
    fill("Speed brings accidents.", "ፍጥነት አደጋ ___።", "ያመጣል", ["ያመጣል", "ይቆማል", "ናቸው", "አይደለም"]),
    order("A seat belt saves lives.", "ቀበቶ ሕይወት ያድናል።"),
    fill("When we cross the road, we look left and right.", "መንገድ ___ ግራና ቀኝ እናያለን።", "ስናቋርጥ", ["ስናቋርጥ", "አቋርጣለሁ", "ያቋርጣል", "ማቋረጥ"]),
    fill("We must be careful.", "ጥንቃቄ ማድረግ ___።", "አለብን", ["አለብን", "አለብኝ", "አይፈቀድም", "ነው"]),
    order("Road safety is everyone's responsibility.", "የመንገድ ደህንነት የሁላችንም ኃላፊነት ነው።"),
  ],
};
