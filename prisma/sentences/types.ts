// Content model for the "ዐረፍተ ነገር አመሰራረት" (Sentence Building) subject.
// Each lesson mirrors one topic from the Words subject and walks a child up a
// ladder: words -> phrases -> sentences -> questions -> paragraph, then ends
// with an exercise.

// Colour-coded grammar role of a word inside an example sentence.
export type PartRole =
  | "noun"
  | "adjective"
  | "subject"
  | "object"
  | "verb"
  | "other";

export type SentencePart = { am: string; en: string; role: PartRole };

export type SentenceExample = {
  am: string;
  en: string;
  // Word-by-word breakdown, shown as colour-coded chips under the example.
  parts?: SentencePart[];
};

export type SentenceStepEntry = {
  title: string;
  titleAm: string;
  explanation: string;
  formula?: string;
  tip?: string;
  examples: SentenceExample[];
};

// Build `answer` by tapping shuffled word tiles. Words are separated by
// spaces; a trailing ። or ? is shown automatically and is not a tile.
export type OrderExercise = {
  kind: "ORDER";
  instruction: string;
  english: string;
  answer: string;
  extraTiles?: string[];
  alsoAccept?: string[];
};

// Pick the word that fills "___" in `blankSentence`; `answer` is that word.
export type FillExercise = {
  kind: "FILL";
  instruction: string;
  english: string;
  blankSentence: string;
  answer: string;
  options: string[];
};

export type SentenceExerciseEntry = OrderExercise | FillExercise;

export type SentenceLessonEntry = {
  slug: string;
  title: string;
  titleAm: string;
  steps: SentenceStepEntry[];
  exercises: SentenceExerciseEntry[];
};
