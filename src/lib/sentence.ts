import { shuffle } from "@/lib/quiz";

// Splits "ውሻው ትልቅ ነው።" into its words and the closing punctuation. The
// punctuation is never a tile — the UI adds it back automatically.
export function splitSentence(sentence: string) {
  const match = sentence.trim().match(/^([\s\S]*?)([።?!፧]*)$/);
  const body = match?.[1] ?? sentence;
  const ending = match?.[2] ?? "";
  return { words: body.trim().split(/\s+/).filter(Boolean), ending };
}

export function isCorrectOrder(
  placedWords: string[],
  answer: string,
  alsoAccept: string[] = [],
) {
  const attempt = placedWords.join(" ");
  return [answer, ...alsoAccept].some(
    (candidate) => splitSentence(candidate).words.join(" ") === attempt,
  );
}

// Shuffled word tiles for an ORDER exercise (answer words + optional extra
// distractor tiles). Never returns the tiles already in the correct order.
export function buildTiles(answer: string, extraTiles: string[] = []) {
  const { words } = splitSentence(answer);
  const all = [...words, ...extraTiles];
  let tiles = shuffle(all);
  for (
    let attempt = 0;
    attempt < 8 &&
    tiles.length > 1 &&
    tiles.slice(0, words.length).join(" ") === words.join(" ");
    attempt++
  ) {
    tiles = shuffle(all);
  }
  return tiles;
}
