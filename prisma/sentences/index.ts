import type { SentenceLessonEntry } from "./types";
import { ANIMALS } from "./animals";
import { COLORS } from "./colors";
import { FAMILY } from "./family";
import { FOOD } from "./food";
import { BODY } from "./body";

// One lesson per topic of the Words subject, in the same order as
// WORD_CATEGORIES in prisma/content.ts.
export const SENTENCE_LESSONS: SentenceLessonEntry[] = [
  ANIMALS,
  COLORS,
  FAMILY,
  FOOD,
  BODY,
];
