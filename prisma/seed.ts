import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import {
  FIDEL_FAMILIES,
  NUMBERS_ONES,
  NUMBERS_TENS,
  WORD_CATEGORIES,
  DIALOGUE_LESSONS,
  fidelLatin,
} from "./content";
import dictionaryData from "./dictionary-data.json";
import { SENTENCE_LESSONS } from "./sentences";
import { ADVANCED_WORD_CATEGORIES } from "./words/advanced";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Wipe existing content so the seed is safely re-runnable. Kid profiles
  // are kept, but their cached star total must be reset since it's derived
  // from Progress rows, which are wiped along with the lessons they refer to.
  await prisma.kidBadge.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.progress.deleteMany();
  await prisma.item.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.dictionaryWord.deleteMany();
  await prisma.kid.updateMany({ data: { stars: 0 } });

  const fidel = await prisma.subject.create({
    data: {
      slug: "fidel",
      name: "Alphabet",
      nameAm: "ፊደል",
      icon: "🔤",
      color: "purple",
      order: 1,
    },
  });

  const numbers = await prisma.subject.create({
    data: {
      slug: "numbers",
      name: "Numbers",
      nameAm: "ቁጥሮች",
      icon: "🔢",
      color: "blue",
      order: 2,
    },
  });

  const words = await prisma.subject.create({
    data: {
      slug: "words",
      name: "Words",
      nameAm: "ቃላት",
      icon: "📚",
      color: "orange",
      order: 3,
    },
  });

  const spelling = await prisma.subject.create({
    data: {
      slug: "spelling",
      name: "Spelling",
      nameAm: "ሆሄያት",
      icon: "🔡",
      color: "green",
      order: 4,
    },
  });

  const sentences = await prisma.subject.create({
    data: {
      slug: "sentences",
      name: "Sentence Building",
      nameAm: "ዐረፍተ ነገር አመሰራረት",
      icon: "🧩",
      color: "pink",
      order: 5,
    },
  });

  const dialogues = await prisma.subject.create({
    data: {
      slug: "dialogues",
      name: "Conversations",
      nameAm: "ንግግሮች",
      icon: "💬",
      color: "teal",
      order: 6,
    },
  });

  // --- Fidel: one lesson per consonant family, 7 orders each ---
  for (const [i, family] of FIDEL_FAMILIES.entries()) {
    const lesson = await prisma.lesson.create({
      data: {
        subjectId: fidel.id,
        slug: `family-${i + 1}`,
        title: family.name,
        titleAm: family.chars[5],
        order: i + 1,
      },
    });
    await prisma.item.createMany({
      data: family.chars.map((symbol, orderIndex) => ({
        lessonId: lesson.id,
        order: orderIndex + 1,
        symbol,
        latin: fidelLatin(family, orderIndex),
        family: family.name,
      })),
    });
  }

  // Mixed review: no items of its own — the page builds fresh puzzles
  // from random families every time it is opened.
  await prisma.lesson.create({
    data: {
      subjectId: fidel.id,
      slug: "review",
      title: "Fidel Challenge",
      titleAm: "ፈተና",
      order: FIDEL_FAMILIES.length + 1,
    },
  });

  // --- Numbers: counting 1-10, then tens up to 100 ---
  const countingLesson = await prisma.lesson.create({
    data: {
      subjectId: numbers.id,
      slug: "counting",
      title: "Counting 1-10",
      titleAm: "ከ፩ እስከ ፲",
      order: 1,
    },
  });
  await prisma.item.createMany({
    data: NUMBERS_ONES.map((n, i) => ({
      lessonId: countingLesson.id,
      order: i + 1,
      numeral: n.numeral,
      value: n.value,
    })),
  });

  const tensLesson = await prisma.lesson.create({
    data: {
      subjectId: numbers.id,
      slug: "tens",
      title: "Tens to a Hundred",
      titleAm: "ከ፳ እስከ ፻",
      order: 2,
    },
  });
  await prisma.item.createMany({
    data: NUMBERS_TENS.map((n, i) => ({
      lessonId: tensLesson.id,
      order: i + 1,
      numeral: n.numeral,
      value: n.value,
    })),
  });

  // --- Words: one lesson per vocabulary category ---
  const wordLessons = [...WORD_CATEGORIES, ...ADVANCED_WORD_CATEGORIES];
  for (const [i, category] of wordLessons.entries()) {
    const lesson = await prisma.lesson.create({
      data: {
        subjectId: words.id,
        slug: category.slug,
        title: category.title,
        titleAm: category.titleAm,
        order: i + 1,
      },
    });
    await prisma.item.createMany({
      data: category.words.map((w, j) => ({
        lessonId: lesson.id,
        order: j + 1,
        wordAm: w.am,
        wordEn: w.en,
        emoji: w.emoji,
        category: category.slug,
      })),
    });
  }

  // --- Sentence Puzzles: a second section of Sentence Building. The page
  // builds word-tile rounds from the lessons' example sentences. ---
  await prisma.lesson.createMany({
    data: [
      ...SENTENCE_LESSONS.map((s, i) => ({
        subjectId: sentences.id,
        slug: `build-${s.slug}`,
        title: s.title,
        titleAm: s.titleAm,
        order: SENTENCE_LESSONS.length + i + 1,
      })),
      {
        subjectId: sentences.id,
        slug: "build-mix",
        title: "Sentence Mix",
        titleAm: "ቅልቅል",
        order: SENTENCE_LESSONS.length * 2 + 1,
      },
    ],
  });

  // --- Spelling: one lesson per Words topic, plus a mixed round. The words
  // are the same as the Words section; the page builds the tile rounds. ---
  for (const [i, category] of WORD_CATEGORIES.entries()) {
    const lesson = await prisma.lesson.create({
      data: {
        subjectId: spelling.id,
        slug: category.slug,
        title: category.title,
        titleAm: category.titleAm,
        order: i + 1,
      },
    });
    await prisma.item.createMany({
      data: category.words.map((w, j) => ({
        lessonId: lesson.id,
        order: j + 1,
        wordAm: w.am,
        wordEn: w.en,
        emoji: w.emoji,
        category: category.slug,
      })),
    });
  }
  await prisma.lesson.create({
    data: {
      subjectId: spelling.id,
      slug: "mix",
      title: "Spelling Mix",
      titleAm: "ቅልቅል",
      order: WORD_CATEGORIES.length + 1,
    },
  });

  // --- Sentence Building: one lesson per Words topic (steps, then exercise) ---
  for (const [i, sentence] of SENTENCE_LESSONS.entries()) {
    const lesson = await prisma.lesson.create({
      data: {
        subjectId: sentences.id,
        slug: sentence.slug,
        title: sentence.title,
        titleAm: sentence.titleAm,
        order: i + 1,
        kind: "SENTENCE",
      },
    });
    await prisma.sentenceStep.createMany({
      data: sentence.steps.map((step, j) => ({
        lessonId: lesson.id,
        order: j + 1,
        title: step.title,
        titleAm: step.titleAm,
        explanation: step.explanation,
        formula: step.formula ?? null,
        tip: step.tip ?? null,
        examples: step.examples,
      })),
    });
    await prisma.sentenceExercise.createMany({
      data: sentence.exercises.map((ex, j) => ({
        lessonId: lesson.id,
        order: j + 1,
        kind: ex.kind,
        instruction: ex.instruction,
        english: ex.english,
        answer: ex.answer,
        blankSentence: ex.kind === "FILL" ? ex.blankSentence : null,
        options: ex.kind === "FILL" ? ex.options : (ex.extraTiles ?? []),
        alsoAccept: ex.kind === "ORDER" ? (ex.alsoAccept ?? []) : [],
      })),
    });
  }

  // --- Conversations: scripted dialogues with comprehension questions ---
  for (const [i, dialogue] of DIALOGUE_LESSONS.entries()) {
    const lesson = await prisma.lesson.create({
      data: {
        subjectId: dialogues.id,
        slug: dialogue.slug,
        title: dialogue.title,
        titleAm: dialogue.titleAm,
        order: i + 1,
        kind: "DIALOGUE",
      },
    });
    await prisma.dialogueLine.createMany({
      data: dialogue.lines.map((line, j) => ({
        lessonId: lesson.id,
        order: j + 1,
        speaker: line.speaker,
        speakerEmoji: line.speakerEmoji,
        am: line.am,
        en: line.en,
      })),
    });
    await prisma.dialogueQuestion.createMany({
      data: dialogue.questions.map((q, j) => ({
        lessonId: lesson.id,
        order: j + 1,
        prompt: q.prompt,
        correct: q.correct,
        options: q.options,
      })),
    });
  }

  // --- General dictionary (English headword -> Amharic translation) ---
  const BATCH_SIZE = 1000;
  for (let i = 0; i < dictionaryData.length; i += BATCH_SIZE) {
    await prisma.dictionaryWord.createMany({
      data: dictionaryData.slice(i, i + BATCH_SIZE),
    });
  }

  // --- Badges ---
  await prisma.badge.createMany({
    data: [
      {
        slug: "first-steps",
        name: "First Steps",
        nameAm: "የመጀመሪያ እርምጃ",
        icon: "👣",
        description: "Complete your very first lesson.",
      },
      {
        slug: "fidel-explorer",
        name: "Fidel Explorer",
        nameAm: "የፊደል አሳሽ",
        icon: "🧭",
        description: "Complete your first Fidel lesson.",
      },
      {
        slug: "fidel-master",
        name: "Fidel Master",
        nameAm: "የፊደል ጌታ",
        icon: "🏆",
        description: "Complete every Fidel lesson.",
      },
      {
        slug: "number-ninja",
        name: "Number Ninja",
        nameAm: "የቁጥር ጀግና",
        icon: "🥷",
        description: "Complete every Numbers lesson.",
      },
      {
        slug: "word-wizard",
        name: "Word Wizard",
        nameAm: "የቃላት ጠንቋይ",
        icon: "🪄",
        description: "Complete every Words lesson.",
      },
      {
        slug: "spelling-bee",
        name: "Spelling Bee",
        nameAm: "የሆሄ ንብ",
        icon: "🐝",
        description: "Complete every Spelling lesson.",
      },
      {
        slug: "sentence-builder",
        name: "Sentence Builder",
        nameAm: "ዐረፍተ ነገር ገንቢ",
        icon: "🧩",
        description: "Complete every Sentence Building lesson.",
      },
      {
        slug: "conversation-champ",
        name: "Conversation Champ",
        nameAm: "የንግግር ባለሙያ",
        icon: "💬",
        description: "Complete every Conversations lesson.",
      },
      {
        slug: "perfectionist",
        name: "Perfectionist",
        nameAm: "ፍጹም",
        icon: "💯",
        description: "Earn 3 stars on 10 different lessons.",
      },
      {
        slug: "superstar",
        name: "Superstar",
        nameAm: "ኮከብ",
        icon: "🌟",
        description: "Earn 50 stars in total.",
      },
    ],
  });

  const lessonCount = await prisma.lesson.count();
  const itemCount = await prisma.item.count();
  const dialogueLineCount = await prisma.dialogueLine.count();
  const dictionaryCount = await prisma.dictionaryWord.count();
  const stepCount = await prisma.sentenceStep.count();
  const exerciseCount = await prisma.sentenceExercise.count();
  console.log(
    `Seeded ${lessonCount} lessons, ${itemCount} items, ${dialogueLineCount} dialogue lines, ${stepCount} sentence steps, ${exerciseCount} sentence exercises, and ${dictionaryCount} dictionary words.`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
