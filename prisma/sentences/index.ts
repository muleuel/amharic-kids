import type { SentenceLessonEntry } from "./types";
import { ANIMALS } from "./animals";
import { COLORS } from "./colors";
import { FAMILY } from "./family";
import { FOOD } from "./food";
import { BODY } from "./body";
import { FRIENDSHIP } from "./friendship";
import { HYGIENE } from "./hygiene";
import { HABITS } from "./habits";
import { TRAFFIC } from "./traffic";
import { CHRISTMAS } from "./christmas";

// The first five mirror the topics of the Words subject (same order as
// WORD_CATEGORIES in prisma/content.ts); the rest are advanced lessons.
export const SENTENCE_LESSONS: SentenceLessonEntry[] = [
  ANIMALS,
  COLORS,
  FAMILY,
  FOOD,
  BODY,
  FRIENDSHIP,
  HYGIENE,
  HABITS,
  TRAFFIC,
  CHRISTMAS,
];
