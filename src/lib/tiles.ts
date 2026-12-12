// Shared by the two "build it from tiles" games: spelling a word from
// letters, and building a sentence from words. Client-safe.

export type TileRound = {
  id: string;
  /** What is being built, as it is written and read aloud. */
  text: string;
  /** The pieces in order: letters of a word, or words of a sentence. */
  parts: string[];
  /** Closing punctuation shown after the slots (sentences only). */
  ending: string;
  english: string;
  emoji: string;
  /** Shuffled tiles: every part plus a few tempting extras. */
  tiles: string[];
};

// Time words Amharic lets you move around within a sentence.
const MOVABLE_WORDS = new Set(["ትናንት", "ነገ"]);

export function matchesAnswer(attempt: string[], answer: string[]) {
  if (attempt.join(" ") === answer.join(" ")) return true;

  // "ትናንት ውሻው ሥጋ በላ" and "ውሻው ትናንት ሥጋ በላ" are both correct, as long as
  // the time word is not left at the end, where the verb belongs.
  const timeWords = (words: string[]) =>
    words.filter((w) => MOVABLE_WORDS.has(w)).join(" ");
  const rest = (words: string[]) =>
    words.filter((w) => !MOVABLE_WORDS.has(w)).join(" ");

  return (
    timeWords(answer) !== "" &&
    !answer.includes("ጠዋት") &&
    timeWords(attempt) === timeWords(answer) &&
    rest(attempt) === rest(answer) &&
    !MOVABLE_WORDS.has(attempt[attempt.length - 1])
  );
}
