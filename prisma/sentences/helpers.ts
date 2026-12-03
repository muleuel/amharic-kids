import type {
  FillExercise,
  OrderExercise,
  PartRole,
  SentencePart,
} from "./types";

const part =
  (role: PartRole) =>
  (am: string, en: string): SentencePart => ({ am, en, role });

export const noun = part("noun");
export const adj = part("adjective");
export const subj = part("subject");
export const obj = part("object");
export const verb = part("verb");
export const other = part("other");

export const ORDER_INSTRUCTION =
  "Tap the words in the right order to build the sentence.";
export const FILL_INSTRUCTION = "Choose the word that completes the sentence.";

export const order = (
  english: string,
  answer: string,
  extra: Pick<OrderExercise, "extraTiles" | "alsoAccept"> = {},
): OrderExercise => ({
  kind: "ORDER",
  instruction: ORDER_INSTRUCTION,
  english,
  answer,
  ...extra,
});

export const fill = (
  english: string,
  blankSentence: string,
  answer: string,
  options: string[],
): FillExercise => ({
  kind: "FILL",
  instruction: FILL_INSTRUCTION,
  english,
  blankSentence,
  answer,
  options,
});
