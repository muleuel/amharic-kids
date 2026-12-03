import {
  FIDEL_FAMILIES,
  WORD_CATEGORIES,
  fidelLatin,
  type FidelFamily,
} from "../../prisma/content";
import { ORDERS } from "@/lib/fidel-teaching";
import { shuffle } from "@/lib/quiz";

// ---------------------------------------------------------------- types

export type MatchCard = {
  id: string;
  pair: number;
  face: "letter" | "sound";
  text: string;
};

export type Puzzle =
  | { id: string; kind: "LETTER"; symbol: string; correct: string; options: string[] }
  | { id: string; kind: "SOUND"; sound: string; correct: string; options: string[] }
  | {
      id: string;
      kind: "MISSING";
      row: string[];
      blank: number;
      correct: string;
      options: string[];
    }
  | {
      id: string;
      kind: "ODD";
      familyLetter: string;
      correct: string;
      options: string[];
    }
  | {
      id: string;
      kind: "SPOT";
      target: string;
      sound: string;
      tiles: string[];
      targetCount: number;
    }
  | { id: string; kind: "MATCH"; cards: MatchCard[] }
  | { id: string; kind: "ORDER"; answer: string[]; tiles: string[] }
  | {
      id: string;
      kind: "ORDERNAME";
      orderNo: number;
      correct: string;
      options: string[];
    };

export type PuzzleKind = Puzzle["kind"];

export type LetterCard = {
  symbol: string;
  sound: string;
  orderNo: number;
  /** Words from the Words section that contain this letter. */
  examples: { am: string; en: string; emoji: string }[];
};

// ---------------------------------------------------------------- helpers

// Families whose letters look alike — these make the best "odd one out"
// and "spot it" distractors, because telling them apart is the real skill.
const LOOKALIKE_GROUPS: string[][] = [
  ["Ha", "Hha", "Xa", "Khe"],
  ["Se", "Sse"],
  ["Tse", "Tse2"],
  ["Ayn", "A"],
  ["Ne", "Nye"],
  ["Te", "Tte", "Che", "Cche"],
  ["Be", "Ve"],
  ["Ze", "Zhe"],
  ["Pe", "Ppe", "Fe"],
  ["Ke", "Khe"],
];

const FAMILY_BY_NAME = new Map(FIDEL_FAMILIES.map((f) => [f.name, f]));

function sample<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

function similarFamilies(family: FidelFamily): FidelFamily[] {
  const names = new Set<string>();
  for (const group of LOOKALIKE_GROUPS) {
    if (group.includes(family.name)) group.forEach((n) => names.add(n));
  }
  names.delete(family.name);
  return [...names]
    .map((n) => FAMILY_BY_NAME.get(n))
    .filter((f): f is FidelFamily => !!f);
}

function otherFamilies(family: FidelFamily): FidelFamily[] {
  return FIDEL_FAMILIES.filter((f) => f.name !== family.name);
}

// Hands out the seven order positions in shuffled order, so two puzzles in
// the same lesson never ask about the same letter until all seven were used.
function indexDeck() {
  let deck: number[] = [];
  return () => {
    if (deck.length === 0) deck = shuffle([0, 1, 2, 3, 4, 5, 6]);
    return deck.pop() as number;
  };
}

function wordExamples(symbol: string, limit = 2): LetterCard["examples"] {
  const found: LetterCard["examples"] = [];
  for (const cat of WORD_CATEGORIES) {
    for (const w of cat.words) {
      if (w.am.includes(symbol) && !found.some((f) => f.am === w.am)) {
        found.push({ am: w.am, en: w.en, emoji: w.emoji });
      }
    }
  }
  return found.slice(0, limit);
}

export function buildLetterCards(family: FidelFamily): LetterCard[] {
  return family.chars.map((symbol, i) => ({
    symbol,
    sound: fidelLatin(family, i),
    orderNo: i + 1,
    examples: wordExamples(symbol),
  }));
}

// ---------------------------------------------------------- puzzle makers

type Maker = (family: FidelFamily, next: () => number, id: string) => Puzzle;

const makers: Record<PuzzleKind, Maker> = {
  LETTER(family, next, id) {
    const i = next();
    const sounds = family.chars.map((_, k) => fidelLatin(family, k));
    const correct = sounds[i];
    return {
      id,
      kind: "LETTER",
      symbol: family.chars[i],
      correct,
      options: shuffle([correct, ...sample(sounds.filter((s) => s !== correct), 3)]),
    };
  },

  SOUND(family, next, id) {
    const i = next();
    const correct = family.chars[i];
    return {
      id,
      kind: "SOUND",
      sound: fidelLatin(family, i),
      correct,
      options: shuffle([correct, ...sample(family.chars.filter((c) => c !== correct), 3)]),
    };
  },

  MISSING(family, next, id) {
    const blank = next();
    const correct = family.chars[blank];
    return {
      id,
      kind: "MISSING",
      row: [...family.chars],
      blank,
      correct,
      options: shuffle([correct, ...sample(family.chars.filter((c) => c !== correct), 3)]),
    };
  },

  ODD(family, next, id) {
    const i = next();
    const similar = similarFamilies(family);
    const outsiderFamily = sample(
      similar.length > 0 ? similar : otherFamilies(family),
      1,
    )[0];
    const correct = outsiderFamily.chars[i];
    const insiders = sample(family.chars, 3);
    return {
      id,
      kind: "ODD",
      familyLetter: family.chars[0],
      correct,
      options: shuffle([correct, ...insiders]),
    };
  },

  SPOT(family, next, id) {
    const i = next();
    const target = family.chars[i];
    const targetCount = 3;
    const similar = similarFamilies(family);
    const pool = [
      ...family.chars.filter((c) => c !== target),
      ...similar.map((f) => f.chars[i]),
      ...similar.flatMap((f) => f.chars),
    ].filter((c) => c !== target);
    let distractors = sample([...new Set(pool)], 12 - targetCount);
    if (distractors.length < 12 - targetCount) {
      const filler = otherFamilies(family)
        .flatMap((f) => f.chars)
        .filter((c) => c !== target && !distractors.includes(c));
      distractors = [
        ...distractors,
        ...sample(filler, 12 - targetCount - distractors.length),
      ];
    }
    return {
      id,
      kind: "SPOT",
      target,
      sound: fidelLatin(family, i),
      tiles: shuffle([...Array(targetCount).fill(target), ...distractors]),
      targetCount,
    };
  },

  MATCH(family, _next, id) {
    const picks = sample([0, 1, 2, 3, 4, 5, 6], 4);
    const cards: MatchCard[] = picks.flatMap((i, pair) => [
      { id: `${id}-l${pair}`, pair, face: "letter" as const, text: family.chars[i] },
      { id: `${id}-s${pair}`, pair, face: "sound" as const, text: fidelLatin(family, i) },
    ]);
    return { id, kind: "MATCH", cards: shuffle(cards) };
  },

  ORDER(family, _next, id) {
    const answer = [...family.chars];
    let tiles = shuffle(answer);
    for (let n = 0; n < 8 && tiles.join("") === answer.join(""); n++) {
      tiles = shuffle(answer);
    }
    return { id, kind: "ORDER", answer, tiles };
  },

  ORDERNAME(family, next, id) {
    const i = next();
    const correct = family.chars[i];
    return {
      id,
      kind: "ORDERNAME",
      orderNo: ORDERS[i].no,
      correct,
      options: shuffle([correct, ...sample(family.chars.filter((c) => c !== correct), 3)]),
    };
  },
};

// ------------------------------------------------------------- lesson sets

// Order the puzzles are presented in: recognition first, the hardest
// "build it yourself" puzzle last.
const LESSON_SEQUENCE: PuzzleKind[] = [
  "LETTER",
  "SOUND",
  "MISSING",
  "SPOT",
  "LETTER",
  "ODD",
  "MATCH",
  "SOUND",
  "ORDERNAME",
  "MISSING",
  "ORDER",
];

export function buildFamilyPuzzles(family: FidelFamily): Puzzle[] {
  const next = indexDeck();
  return LESSON_SEQUENCE.map((kind, n) => makers[kind](family, next, `p${n}`));
}

// The "Fidel Challenge" review: the same puzzle kinds, but every puzzle
// comes from a different random family so nothing can be answered by habit.
const REVIEW_SEQUENCE: PuzzleKind[] = [
  "LETTER",
  "SOUND",
  "SPOT",
  "MISSING",
  "ODD",
  "MATCH",
  "LETTER",
  "SOUND",
  "ORDERNAME",
  "SPOT",
  "MISSING",
  "ORDER",
];

export function buildReviewPuzzles(): Puzzle[] {
  const families = shuffle(FIDEL_FAMILIES);
  return REVIEW_SEQUENCE.map((kind, n) => {
    const family = families[n % families.length];
    return makers[kind](family, indexDeck(), `p${n}`);
  });
}

export function findFamily(name: string | null | undefined) {
  return name ? FAMILY_BY_NAME.get(name) : undefined;
}
