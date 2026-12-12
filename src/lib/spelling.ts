import { FIDEL_FAMILIES, WORD_CATEGORIES } from "../../prisma/content";
import { shuffle } from "@/lib/quiz";

export type SpellingRound = {
  id: string;
  /** The word, e.g. "ውሻ" */
  word: string;
  /** Its letters in order, e.g. ["ው", "ሻ"] */
  letters: string[];
  english: string;
  emoji: string;
  /** Shuffled tiles: every letter of the word plus a few look-alike extras. */
  tiles: string[];
};

type WordLike = { am: string; en: string; emoji: string };

// Every Ge'ez syllable is a single character, so spreading the string
// gives exactly the tiles a child has to place.
function splitLetters(word: string) {
  return [...word.replace(/\s+/g, "")];
}

// Extra tiles that tempt the child: other forms of the same consonant
// family (ሰ → ሱ ሲ ሳ ...), because mixing those up is the classic mistake.
function distractors(letters: string[], count: number): string[] {
  const used = new Set(letters);
  const pool: string[] = [];
  for (const letter of letters) {
    const family = FIDEL_FAMILIES.find((f) => f.chars.includes(letter));
    if (family) pool.push(...family.chars.filter((c) => !used.has(c)));
  }
  const picked = shuffle([...new Set(pool)]).slice(0, count);
  if (picked.length < count) {
    const filler = FIDEL_FAMILIES.flatMap((f) => f.chars).filter(
      (c) => !used.has(c) && !picked.includes(c),
    );
    picked.push(...shuffle(filler).slice(0, count - picked.length));
  }
  return picked;
}

function makeRound(w: WordLike, index: number, extra: number): SpellingRound {
  const letters = splitLetters(w.am);
  let tiles = shuffle([...letters, ...distractors(letters, extra)]);
  // Never hand over the tiles already in the right order.
  for (let n = 0; n < 8 && tiles.slice(0, letters.length).join("") === letters.join(""); n++) {
    tiles = shuffle(tiles);
  }
  return {
    id: `r${index}`,
    word: w.am,
    letters,
    english: w.en,
    emoji: w.emoji,
    tiles,
  };
}

/** Rounds for a single Words topic (all of its words, shuffled). */
export function buildTopicRounds(words: WordLike[]): SpellingRound[] {
  return shuffle(words).map((w, i) => makeRound(w, i, 2));
}

/** The mixed lesson: random words from every topic, with more extra tiles. */
export function buildMixRounds(count = 10): SpellingRound[] {
  const all = WORD_CATEGORIES.flatMap((c) => c.words);
  return shuffle(all)
    .slice(0, count)
    .map((w, i) => makeRound(w, i, 3));
}
