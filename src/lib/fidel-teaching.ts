// Teaching copy for the seven "orders" (vowel forms) of every Fidel family.
// Client-safe: plain data, no imports.

export type OrderInfo = {
  /** 1-7 */
  no: number;
  /** Traditional name of the order */
  name: string;
  /** Ge'ez-numeral ordinal, e.g. ፬ኛ */
  ordinalAm: string;
  /** English ordinal, e.g. 4th */
  ordinalEn: string;
  /** How the vowel sounds, for English-speaking kids */
  soundEn: string;
  /** Amharic hint about how the written shape usually changes */
  shapeAm: string;
};

export const ORDERS: OrderInfo[] = [
  {
    no: 1,
    name: "ግዕዝ",
    ordinalAm: "፩ኛ",
    ordinalEn: "1st",
    soundEn: "a short “a” (like the a in “sofa”)",
    shapeAm: "ይህ የቤተሰቡ መሠረታዊ (ዋና) ቅርጽ ነው። ሌሎቹ ስድስቱ ከዚህ ቅርጽ ይመነጫሉ።",
  },
  {
    no: 2,
    name: "ካዕብ",
    ordinalAm: "፪ኛ",
    ordinalEn: "2nd",
    soundEn: "“oo” (like the oo in “moon”)",
    shapeAm: "ብዙውን ጊዜ ከመሠረታዊው ቅርጽ በቀኝ በኩል ትንሽ መስመር ይጨመራል።",
  },
  {
    no: 3,
    name: "ሣልስ",
    ordinalAm: "፫ኛ",
    ordinalEn: "3rd",
    soundEn: "“ee” (like the ee in “see”)",
    shapeAm: "ብዙውን ጊዜ እግሩ ላይ ትንሽ ሰረዝ ይጨመራል።",
  },
  {
    no: 4,
    name: "ራብዕ",
    ordinalAm: "፬ኛ",
    ordinalEn: "4th",
    soundEn: "a long “aa” (like the a in “father”)",
    shapeAm: "ብዙውን ጊዜ አንደኛው እግር ወደ ታች ይረዝማል።",
  },
  {
    no: 5,
    name: "ኃምስ",
    ordinalAm: "፭ኛ",
    ordinalEn: "5th",
    soundEn: "“ay” (like the ay in “say”)",
    shapeAm: "ብዙውን ጊዜ እግሩ ጫፍ ላይ ትንሽ ክብ ይጨመራል።",
  },
  {
    no: 6,
    name: "ሳድስ",
    ordinalAm: "፮ኛ",
    ordinalEn: "6th",
    soundEn: "a very short “uh” — often just the consonant on its own",
    shapeAm:
      "ድምፁ አጭር ነው፤ ብዙ ጊዜ አናባቢ የሌለው ተነባቢ ብቻ ሆኖ ይነበባል። ቅርጹ ከሌሎቹ ይለያል፤ በጥንቃቄ ተመልከቱ።",
  },
  {
    no: 7,
    name: "ሳብዕ",
    ordinalAm: "፯ኛ",
    ordinalEn: "7th",
    soundEn: "“o” (like the o in “go”)",
    shapeAm: "ብዙውን ጊዜ ጭንቅላቱ ላይ ትንሽ ክብ ይጨመራል።",
  },
];
