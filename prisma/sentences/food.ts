import type { SentenceLessonEntry } from "./types";
import { adj, fill, noun, obj, order, other, subj, verb } from "./helpers";

export const FOOD: SentenceLessonEntry = {
  slug: "food",
  title: "Food",
  titleAm: "ምግብ",
  steps: [
    {
      title: "Meet the food words",
      titleAm: "የምግብ ስሞች",
      explanation:
        "እነዚህ ስሞች የምንበላቸውንና የምንጠጣቸውን ነገሮች ይጠራሉ። እያንዳንዱን ለመስማት 🔊 ን ንኩ። በዚህ ትምህርት የምንበላውን፣ የምንጠጣውን፣ የምንወደውንና የምንፈልገውን መናገር እንዲሁም ምግብ በትህትና መጠየቅ እንማራለን።",
      examples: [
        { am: "ዳቦ", en: "bread 🍞" },
        { am: "ውሃ", en: "water 💧" },
        { am: "ወተት", en: "milk 🥛" },
        { am: "ሙዝ", en: "banana 🍌" },
        { am: "ፖም", en: "apple 🍎" },
        { am: "እንቁላል", en: "egg 🥚" },
        { am: "ማር", en: "honey 🍯" },
        { am: "ብርቱካን", en: "orange 🍊" },
      ],
    },
    {
      title: "Describing food",
      titleAm: "ቅጽል + ስም",
      formula: "ቅጽል + ስም",
      explanation:
        "ቅጽሎች ስለ ጣዕምና ስለ ሙቀት ይነግሩናል። ከስሙ በፊት ይመጣሉ፦ ጣፋጭ፣ ትኩስ፣ ቀዝቃዛ፣ ጎምዛዛ።",
      examples: [
        {
          am: "ጣፋጭ ማር",
          en: "sweet honey",
          parts: [adj("ጣፋጭ", "sweet"), noun("ማር", "honey")],
        },
        {
          am: "ትኩስ ዳቦ",
          en: "fresh bread",
          parts: [adj("ትኩስ", "fresh"), noun("ዳቦ", "bread")],
        },
        {
          am: "ቀዝቃዛ ወተት",
          en: "cold milk",
          parts: [adj("ቀዝቃዛ", "cold"), noun("ወተት", "milk")],
        },
        {
          am: "ጎምዛዛ ብርቱካን",
          en: "a sour orange",
          parts: [adj("ጎምዛዛ", "sour"), noun("ብርቱካን", "orange")],
        },
      ],
    },
    {
      title: "This is… / It is…",
      titleAm: "ይህ … ነው",
      formula: "ስም + ቅጽል + ነው",
      explanation:
        "ምግብን ለመጥራት «ይህ + ስም + ነው» እንላለን። ለመግለጽ ደግሞ መጀመሪያ ስሙን፣ ቀጥሎ ቅጽሉን፣ በመጨረሻ «ነው»ን እንናገራለን። «ነው» ሁልጊዜ መጨረሻ ላይ ይመጣል።",
      examples: [
        {
          am: "ይህ ዳቦ ነው።",
          en: "This is bread.",
          parts: [other("ይህ", "this"), noun("ዳቦ", "bread"), verb("ነው", "is")],
        },
        {
          am: "ይህ ሙዝ ነው።",
          en: "This is a banana.",
          parts: [other("ይህ", "this"), noun("ሙዝ", "banana"), verb("ነው", "is")],
        },
        {
          am: "ማር ጣፋጭ ነው።",
          en: "Honey is sweet.",
          parts: [subj("ማር", "honey"), adj("ጣፋጭ", "sweet"), verb("ነው", "is")],
        },
        {
          am: "ውሃው ቀዝቃዛ ነው።",
          en: "The water is cold.",
          parts: [subj("ውሃው", "the water"), adj("ቀዝቃዛ", "cold"), verb("ነው", "is")],
        },
        {
          am: "ዳቦው ትኩስ ነው።",
          en: "The bread is fresh.",
          parts: [subj("ዳቦው", "the bread"), adj("ትኩስ", "fresh"), verb("ነው", "is")],
        },
      ],
    },
    {
      title: "I eat, I drink",
      titleAm: "እበላለሁ ፣ እጠጣለሁ",
      formula: "ተሳቢ + ግስ",
      explanation:
        "ግሶች ድርጊቱን በሚፈጽመው ሰው መሠረት ይለወጣሉ። «መብላት» ሲለወጥ ተመልከቱ — ጅማሬውም መጨረሻውም ይቀየራል። ግሱ ሁልጊዜ መጨረሻ ላይ ነው፤ የሚበላው ነገር ደግሞ ከግሱ በፊት ይቀመጣል።",
      tip: "«እ…ለሁ» = እኔ · «ት…ለህ» = አንተ · «ት…ለሽ» = አንቺ · «ይ…ል» = እሱ · «ት…ለች» = እሷ · «እን…ለን» = እኛ · «ይ…ሉ» = እነሱ።",
      examples: [
        {
          am: "እኔ ዳቦ እበላለሁ።",
          en: "I eat bread.",
          parts: [subj("እኔ", "I"), obj("ዳቦ", "bread"), verb("እበላለሁ", "eat")],
        },
        {
          am: "አንተ ዳቦ ትበላለህ።",
          en: "You eat bread. (to a boy)",
          parts: [subj("አንተ", "you (boy)"), obj("ዳቦ", "bread"), verb("ትበላለህ", "eat")],
        },
        {
          am: "አንቺ ዳቦ ትበያለሽ።",
          en: "You eat bread. (to a girl)",
          parts: [subj("አንቺ", "you (girl)"), obj("ዳቦ", "bread"), verb("ትበያለሽ", "eat")],
        },
        {
          am: "እሱ ዳቦ ይበላል።",
          en: "He eats bread.",
          parts: [subj("እሱ", "he"), obj("ዳቦ", "bread"), verb("ይበላል", "eats")],
        },
        {
          am: "እሷ ዳቦ ትበላለች።",
          en: "She eats bread.",
          parts: [subj("እሷ", "she"), obj("ዳቦ", "bread"), verb("ትበላለች", "eats")],
        },
        {
          am: "እኛ ዳቦ እንበላለን።",
          en: "We eat bread.",
          parts: [subj("እኛ", "we"), obj("ዳቦ", "bread"), verb("እንበላለን", "eat")],
        },
        {
          am: "እነሱ ዳቦ ይበላሉ።",
          en: "They eat bread.",
          parts: [subj("እነሱ", "they"), obj("ዳቦ", "bread"), verb("ይበላሉ", "eat")],
        },
        {
          am: "ውሃ እጠጣለሁ።",
          en: "I drink water.",
          parts: [obj("ውሃ", "water"), verb("እጠጣለሁ", "I drink")],
        },
      ],
    },
    {
      title: "Likes and dislikes",
      titleAm: "እወዳለሁ ፣ አልወድም",
      explanation:
        "«መውደድ» የሚለው ግስ እንዲህ ይለወጣል፦ እወዳለሁ (እኔ)፣ አልወድም (እኔ አልወድም)፣ አይወድም (እሱ አይወድም)፣ ትወዳለህ? (አንተ?)፣ ትወዳለች (እሷ)።",
      examples: [
        {
          am: "ሙዝ እወዳለሁ።",
          en: "I like bananas.",
          parts: [obj("ሙዝ", "bananas"), verb("እወዳለሁ", "I like")],
        },
        {
          am: "ማር እወዳለሁ፣ ብርቱካን ግን አልወድም።",
          en: "I like honey, but I do not like oranges.",
        },
        {
          am: "ወተት ትወዳለህ?",
          en: "Do you like milk? (to a boy)",
          parts: [obj("ወተት", "milk"), verb("ትወዳለህ", "you like")],
        },
        {
          am: "እህቴ ፖም ትወዳለች።",
          en: "My sister likes apples.",
          parts: [subj("እህቴ", "my sister"), obj("ፖም", "apples"), verb("ትወዳለች", "likes")],
        },
        {
          am: "ወንድሜ እንቁላል አይወድም።",
          en: "My brother does not like eggs.",
          parts: [subj("ወንድሜ", "my brother"), obj("እንቁላል", "eggs"), verb("አይወድም", "does not like")],
        },
      ],
    },
    {
      title: "Counting food",
      titleAm: "ቁጥር + ስም",
      formula: "ቁጥር + ስም + ግስ",
      explanation:
        "«ስንት» ለማለት ቁጥሩን ከስሙ በፊት እናስቀምጣለን፤ ስሙም በነጠላ ቅርጹ ይቆያል፦ አንድ፣ ሁለት፣ ሦስት፣ አራት፣ አምስት።",
      examples: [
        { am: "አንድ ሙዝ", en: "one banana" },
        { am: "ሁለት ፖም", en: "two apples" },
        { am: "ሦስት እንቁላል", en: "three eggs" },
        {
          am: "ሁለት ሙዝ እበላለሁ።",
          en: "I eat two bananas.",
          parts: [obj("ሁለት ሙዝ", "two bananas"), verb("እበላለሁ", "I eat")],
        },
        {
          am: "አንድ ብርጭቆ ውሃ እጠጣለሁ።",
          en: "I drink one glass of water.",
          parts: [obj("አንድ ብርጭቆ ውሃ", "one glass of water"), verb("እጠጣለሁ", "I drink")],
        },
      ],
    },
    {
      title: "Asking about food",
      titleAm: "ጥያቄ",
      explanation:
        "«ምን» ስለ ነገር መጠየቂያ ነው። መልሱ በሚገባበት ቦታ እናስቀምጠዋለን፤ ግሱም መጨረሻ ላይ ይቆያል። «እፈልጋለሁ» የሚለው ግስ መፈለግን ያሳያል፤ ወንድን ለመጠየቅ «ትፈልጋለህ?» እንላለን።",
      examples: [
        { am: "ምን ትበላለህ?", en: "What do you eat? (to a boy)" },
        { am: "ዳቦ እበላለሁ።", en: "(Answer) I eat bread." },
        { am: "ምን ትጠጣለህ?", en: "What do you drink? (to a boy)" },
        { am: "ወተት እጠጣለሁ።", en: "(Answer) I drink milk." },
        { am: "ምን ትፈልጋለህ?", en: "What do you want? (to a boy)" },
        {
          am: "ብርቱካን እፈልጋለሁ።",
          en: "(Answer) I want an orange.",
          parts: [obj("ብርቱካን", "an orange"), verb("እፈልጋለሁ", "I want")],
        },
      ],
    },
    {
      title: "Asking politely",
      titleAm: "በአክብሮት መጠየቅ",
      explanation:
        "አንድ ነገር በትህትና ለመጠየቅ በ«እባክህ» (ለወንድ) ወይም በ«እባክሽ» (ለሴት) እንጀምራለን። ከዚያ ትእዛዙን እንናገራለን፦ «ስጠኝ» (ለወንድ) ወይም «ስጪኝ» (ለሴት)። ምስጋና ለመግለጽ ደግሞ «አመሰግናለሁ» እንላለን።",
      tip: "የመብላትና የመጠጣት ትእዛዞች፦ ብላ (ለወንድ) · ብዪ (ለሴት) · ጠጣ (ለወንድ) · ጠጪ (ለሴት)።",
      examples: [
        {
          am: "እባክህ ውሃ ስጠኝ።",
          en: "Please give me water. (to a boy)",
          parts: [other("እባክህ", "please"), obj("ውሃ", "water"), verb("ስጠኝ", "give me")],
        },
        {
          am: "እባክሽ ውሃ ስጪኝ።",
          en: "Please give me water. (to a girl)",
          parts: [other("እባክሽ", "please"), obj("ውሃ", "water"), verb("ስጪኝ", "give me")],
        },
        { am: "ዳቦ ብላ።", en: "Eat bread. (to a boy)" },
        { am: "ወተት ጠጪ።", en: "Drink milk. (to a girl)" },
        { am: "አመሰግናለሁ።", en: "Thank you." },
      ],
    },
    {
      title: "What I ate: the past",
      titleAm: "ያለፈ ጊዜ",
      explanation:
        "ቀደም ብለው ለተከናወኑ ነገሮች ግሱ ይለወጣል። እኔ በላሁ፣ ጠጣሁ እላለሁ፤ ለሌሎች ደግሞ፦ እሱ በላ፣ እሷ በላች። «ዛሬ ጠዋት» እና «ትናንት» የመሳሰሉ የጊዜ ቃላትን መጨመር እንችላለን።",
      examples: [
        {
          am: "ትናንት ሙዝ በላሁ።",
          en: "Yesterday I ate a banana.",
          parts: [other("ትናንት", "yesterday"), obj("ሙዝ", "a banana"), verb("በላሁ", "I ate")],
        },
        {
          am: "ዛሬ ጠዋት ወተት ጠጣሁ።",
          en: "This morning I drank milk.",
          parts: [other("ዛሬ ጠዋት", "this morning"), obj("ወተት", "milk"), verb("ጠጣሁ", "I drank")],
        },
        {
          am: "እናቴ ዳቦ ጋገረች።",
          en: "My mother baked bread.",
          parts: [subj("እናቴ", "my mother"), obj("ዳቦ", "bread"), verb("ጋገረች", "baked")],
        },
        {
          am: "እህቴ እንቁላል ቀቀለች።",
          en: "My sister boiled an egg.",
          parts: [subj("እህቴ", "my sister"), obj("እንቁላል", "an egg"), verb("ቀቀለች", "boiled")],
        },
      ],
    },
    {
      title: "Saying 'not'",
      titleAm: "አሉታዊ አረፍተ ነገር",
      explanation:
        "«አላደርግም» ለማለት ግሱ ፊት «አል» መጨረሻ ላይ «ም» እንጨምራለን፦ እጠጣለሁ → አልጠጣም፣ እበላለሁ → አልበላም። «ነው»ን ለመካድ ደግሞ «አይደለም» እንላለን።",
      examples: [
        {
          am: "ወተት አልጠጣም።",
          en: "I do not drink milk.",
          parts: [obj("ወተት", "milk"), verb("አልጠጣም", "I do not drink")],
        },
        {
          am: "ብርቱካን አልበላም።",
          en: "I do not eat oranges.",
          parts: [obj("ብርቱካን", "oranges"), verb("አልበላም", "I do not eat")],
        },
        {
          am: "ይህ ማር አይደለም።",
          en: "This is not honey.",
          parts: [other("ይህ", "this"), noun("ማር", "honey"), verb("አይደለም", "is not")],
        },
      ],
    },
    {
      title: "Joining and giving reasons",
      titleAm: "ማያያዣ ቃላት",
      explanation:
        "ሁለት ምግቦችን በ«ና» ቅጥያ እናገናኛለን (ዳቦና ወተት)። በጥያቄ ውስጥ «ወይስ» ምርጫን ያሳያል። ምክንያት ለመስጠት ደግሞ አንድ ዐረፍተ ነገር ተናግረን «፤» ካደረግን በኋላ «ምክንያቱም» ብለን ምክንያቱን እንናገራለን።",
      examples: [
        {
          am: "ዳቦና ወተት እወዳለሁ።",
          en: "I like bread and milk.",
          parts: [obj("ዳቦና ወተት", "bread and milk"), verb("እወዳለሁ", "I like")],
        },
        { am: "ሙዝ ወይስ ፖም ትፈልጋለህ?", en: "Do you want a banana or an apple? (to a boy)" },
        { am: "ማር እወዳለሁ፤ ምክንያቱም ጣፋጭ ነው።", en: "I like honey; because it is sweet." },
      ],
    },
    {
      title: "Put it together: breakfast",
      titleAm: "አንቀጽ እንጻፍ",
      explanation:
        "ይህ ስለ ቁርስ የተጻፈ አጭር አንቀጽ ነው። ያለፈ ጊዜን፣ ዝርዝርን፣ «ደግሞ» የሚለውን የ«ም» ቅጥያ፣ እና በመጨረሻ የሚገልጽ ዐረፍተ ነገርን እንዴት እንደሚጠቀም ተመልከቱ።",
      tip: "«ም» ቅጥያ «ደግሞ» ማለት ነው፦ «ወተትም ጠጣሁ» ማለት «ወተት ደግሞ ጠጣሁ» ማለት ነው።",
      examples: [
        { am: "ዛሬ ጠዋት ቁርስ በላሁ።", en: "(1) This morning I ate breakfast." },
        { am: "ዳቦ እና እንቁላል በላሁ።", en: "(2) I ate bread and an egg." },
        { am: "ወተትም ጠጣሁ።", en: "(3) I also drank milk." },
        { am: "ቁርሱ ጣፋጭ ነበር።", en: "(4) The breakfast was delicious." },
      ],
    },
  ],
  exercises: [
    fill("This is bread.", "ይህ ___ ነው።", "ዳቦ", ["ዳቦ", "እበላለሁ", "አልወድም", "እና"]),
    fill("Honey is sweet.", "ማር ___ ነው።", "ጣፋጭ", ["ጣፋጭ", "እበላለሁ", "አልጠጣም", "ወይም"]),
    order("cold milk", "ቀዝቃዛ ወተት"),
    fill("I drink water.", "ውሃ ___።", "እጠጣለሁ", ["እጠጣለሁ", "ትጠጣለህ", "ይጠጣል", "ትጠጣለች"]),
    fill("She eats bread.", "እሷ ዳቦ ___።", "ትበላለች", ["ትበላለች", "ይበላል", "እበላለሁ", "እንበላለን"]),
    order("I eat a banana.", "ሙዝ እበላለሁ።"),
    order("My brother does not like eggs.", "ወንድሜ እንቁላል አይወድም።"),
    fill("I do not like oranges.", "ብርቱካን ___።", "አልወድም", ["አልወድም", "እወዳለሁ", "አይወድም", "ትወዳለህ"]),
    order("What do you drink? (to a boy)", "ምን ትጠጣለህ?"),
    fill("Please give me water. (to a boy)", "እባክህ ውሃ ___።", "ስጠኝ", ["ስጠኝ", "ስጪኝ", "ይሰጣል", "ሰጠ"]),
    order("I want two apples.", "ሁለት ፖም እፈልጋለሁ።"),
    fill("Yesterday I ate a banana.", "ትናንት ሙዝ ___።", "በላሁ", ["በላሁ", "እበላለሁ", "በላ", "በሉ"]),
    order("I like honey; because it is sweet.", "ማር እወዳለሁ፤ ምክንያቱም ጣፋጭ ነው።"),
    fill("I like bread and milk.", "ዳቦና ወተት ___።", "እወዳለሁ", ["እወዳለሁ", "ይወዳል", "ትወዳለች", "ትወዳለህ"]),
    order("This morning I drank milk.", "ዛሬ ጠዋት ወተት ጠጣሁ።", {
      alsoAccept: ["ወተት ዛሬ ጠዋት ጠጣሁ።"],
    }),
  ],
};
