import { WORD_CATEGORIES } from "../../prisma/content";
import { SENTENCE_LESSONS } from "../../prisma/sentences";
import { shuffle } from "@/lib/quiz";
import { splitSentence } from "@/lib/sentence";
import type { TileRound } from "@/lib/tiles";

// The puzzles reuse the example sentences taught in the Sentence Building
// lessons, so children practise exactly what they have just learned.

const TOPIC_EMOJI: Record<string, string> = {
  animals: "🐾",
  colors: "🎨",
  family: "👨‍👩‍👧",
  food: "🍽️",
  body: "🧍",
  friendship: "🤝",
  hygiene: "🧼",
  habits: "⏰",
  traffic: "🚦",
  christmas: "⛪",
};

type Sentence = {
  topic: string;
  am: string;
  words: string[];
  ending: string;
  english: string;
};

// Examples carry teaching labels such as "(Answer)" or "(2)"; drop those but
// keep notes like "(to a girl)", which decide which form is correct.
function cleanEnglish(english: string) {
  return english
    .replace(/^\((?:Answer|\d+)\)\s*/, "")
    .replace(/^A sentence:\s*/, "")
    .replace(/\s*\(a complete idea\)$/, "");
}

function topicSentences(topic: string): Sentence[] {
  const lesson = SENTENCE_LESSONS.find((l) => l.slug === topic);
  if (!lesson) return [];
  const seen = new Set<string>();
  const found: Sentence[] = [];
  for (const step of lesson.steps) {
    for (const example of step.examples) {
      const am = example.am.trim();
      // Exactly one sentence, not a phrase and not a paragraph.
      if ((am.match(/[።?!፧]/g) ?? []).length !== 1 || !/[።?!፧]$/.test(am)) {
        continue;
      }
      const { words, ending } = splitSentence(am.replace(/!$/, "።"));
      if (words.length < 3 || words.length > 6) continue;
      // A list of several items could be said in any order.
      if ((am.match(/፣/g) ?? []).length > 1) continue;
      // One Amharic answer per English prompt, so the puzzle is never a
      // coin toss between two correct wordings.
      const english = cleanEnglish(example.en);
      if (seen.has(am) || seen.has(english)) continue;
      seen.add(am).add(english);
      found.push({
        topic,
        am,
        words,
        ending,
        english,
      });
    }
  }
  return found;
}

// The classic mistake is picking the wrong form of "is", so offer it.
const LOOKALIKE_WORDS: Record<string, string[]> = {
  ነው: ["ናት", "ናቸው"],
  ናት: ["ነው", "ናቸው"],
  ናቸው: ["ነው", "ናት"],
  ይህ: ["ይህች", "እነዚህ"],
  ይህች: ["ይህ"],
  እነዚህ: ["ይህ"],
  አለኝ: ["አሉኝ"],
  አሉኝ: ["አለኝ"],
};

function distractors(words: string[], pool: string[], count: number) {
  const used = new Set(words);
  const lookalikes = words
    .flatMap((w) => LOOKALIKE_WORDS[w] ?? [])
    .filter((w) => !used.has(w));
  const picked = shuffle([...new Set(lookalikes)]).slice(0, 1);
  const others = pool.filter(
    (w) => !used.has(w) && !picked.includes(w) && !w.includes("፣"),
  );
  picked.push(...shuffle(others).slice(0, count - picked.length));
  return picked;
}

// Show the picture of a vocabulary word that appears in the sentence.
function pictureFor(sentence: Sentence) {
  const vocabulary = WORD_CATEGORIES.flatMap((c) => c.words);
  for (const word of sentence.words) {
    const match = vocabulary.find(
      (v) => word.startsWith(v.am) && word.length - v.am.length <= 1,
    );
    if (match) return match.emoji;
  }
  return TOPIC_EMOJI[sentence.topic] ?? "💬";
}

function makeRounds(
  chosen: Sentence[],
  all: Sentence[],
  extra: number,
): TileRound[] {
  // Shortest first, so the puzzles get harder as they go.
  const ordered = [...chosen].sort((a, b) => a.words.length - b.words.length);
  return ordered.map((s, i) => {
    const pool = [
      ...new Set(all.filter((o) => o.topic === s.topic).flatMap((o) => o.words)),
    ];
    const all_tiles = [...s.words, ...distractors(s.words, pool, extra)];
    let tiles = shuffle(all_tiles);
    for (
      let n = 0;
      n < 8 && tiles.slice(0, s.words.length).join(" ") === s.words.join(" ");
      n++
    ) {
      tiles = shuffle(all_tiles);
    }
    return {
      id: `s${i}`,
      text: s.am,
      parts: s.words,
      ending: s.ending,
      english: s.english,
      emoji: pictureFor(s),
      tiles,
    };
  });
}

export function buildTopicSentenceRounds(topic: string, count = 8): TileRound[] {
  const sentences = topicSentences(topic);
  return makeRounds(shuffle(sentences).slice(0, count), sentences, 2);
}

export function buildMixSentenceRounds(count = 10): TileRound[] {
  const sentences = SENTENCE_LESSONS.flatMap((l) => topicSentences(l.slug));
  return makeRounds(shuffle(sentences).slice(0, count), sentences, 3);
}
