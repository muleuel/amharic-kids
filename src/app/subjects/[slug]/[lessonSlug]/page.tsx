import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getActiveKid } from "@/lib/kid-session";
import { buildQuestions, shuffle } from "@/lib/quiz";
import { buildTiles } from "@/lib/sentence";
import { QuizGame } from "@/components/QuizGame";
import { WordStudy } from "@/components/WordStudy";
import { DialogueGame } from "@/components/DialogueGame";
import { SentenceLesson } from "@/components/SentenceLesson";
import { FidelLesson } from "@/components/FidelLesson";
import { TileGame } from "@/components/TileGame";
import {
  buildMixSentenceRounds,
  buildTopicSentenceRounds,
} from "@/lib/sentence-puzzles";
import { buildMixRounds, buildTopicRounds } from "@/lib/spelling";
import {
  buildFamilyPuzzles,
  buildLetterCards,
  buildReviewPuzzles,
  findFamily,
} from "@/lib/fidel-puzzles";
import type { SentenceExample } from "../../../../../prisma/sentences/types";
import { ADVANCED_WORD_CATEGORIES } from "../../../../../prisma/words/advanced";

export default async function LessonPage(
  props: PageProps<"/subjects/[slug]/[lessonSlug]">,
) {
  const { slug, lessonSlug } = await props.params;
  const kid = await getActiveKid();
  if (!kid) redirect("/");

  const subject = await prisma.subject.findUnique({ where: { slug } });
  if (!subject) notFound();

  const lesson = await prisma.lesson.findUnique({
    where: { subjectId_slug: { subjectId: subject.id, slug: lessonSlug } },
    include: {
      items: { orderBy: { order: "asc" } },
      dialogueLines: { orderBy: { order: "asc" } },
      dialogueQuestions: { orderBy: { order: "asc" } },
      sentenceSteps: { orderBy: { order: "asc" } },
      sentenceExercises: { orderBy: { order: "asc" } },
    },
  });
  if (!lesson) notFound();

  const nextLesson = await prisma.lesson.findUnique({
    where: {
      subjectId_order: { subjectId: subject.id, order: lesson.order + 1 },
    },
  });
  const backHref = `/subjects/${subject.slug}`;
  const nextLessonHref = nextLesson
    ? `/subjects/${subject.slug}/${nextLesson.slug}`
    : null;

  if (lesson.kind === "DIALOGUE") {
    const questions = shuffle(lesson.dialogueQuestions).map((q) => ({
      id: q.id,
      prompt: q.prompt,
      correct: q.correct,
      options: shuffle(q.options as string[]),
    }));

    return (
      <DialogueGame
        lessonId={lesson.id}
        backHref={backHref}
        nextLessonHref={nextLessonHref}
        lines={lesson.dialogueLines}
        questions={questions}
      />
    );
  }

  if (lesson.kind === "SENTENCE") {
    const steps = lesson.sentenceSteps.map((s) => ({
      id: s.id,
      title: s.title,
      titleAm: s.titleAm,
      explanation: s.explanation,
      formula: s.formula,
      tip: s.tip,
      examples: s.examples as unknown as SentenceExample[],
    }));

    const exercises = lesson.sentenceExercises.map((e) => {
      const options = e.options as string[];
      return {
        id: e.id,
        kind: e.kind,
        instruction: e.instruction,
        english: e.english,
        answer: e.answer,
        blankSentence: e.blankSentence,
        tiles: e.kind === "ORDER" ? buildTiles(e.answer, options) : [],
        options: e.kind === "FILL" ? shuffle(options) : [],
        alsoAccept: e.alsoAccept as string[],
      };
    });

    return (
      <SentenceLesson
        lessonId={lesson.id}
        backHref={backHref}
        nextLessonHref={nextLessonHref}
        steps={steps}
        exercises={exercises}
      />
    );
  }

  // "build-*" lessons are the Sentence Puzzles section of Sentence Building.
  if (subject.slug === "sentences" && lesson.slug.startsWith("build-")) {
    const topic = lesson.slug.slice("build-".length);
    return (
      <TileGame
        variant="words"
        lessonId={lesson.id}
        backHref={backHref}
        nextLessonHref={nextLessonHref}
        rounds={
          topic === "mix"
            ? buildMixSentenceRounds()
            : buildTopicSentenceRounds(topic)
        }
      />
    );
  }

  if (subject.slug === "spelling") {
    const rounds =
      lesson.slug === "mix"
        ? buildMixRounds()
        : buildTopicRounds(
            lesson.items.map((i) => ({
              am: i.wordAm!,
              en: i.wordEn ?? "",
              emoji: i.emoji ?? "",
            })),
          );
    return (
      <TileGame
        variant="letters"
        lessonId={lesson.id}
        backHref={backHref}
        nextLessonHref={nextLessonHref}
        rounds={rounds}
      />
    );
  }

  if (subject.slug === "fidel") {
    const isReview = lesson.slug === "review";
    const family = findFamily(lesson.items[0]?.family);
    if (isReview || family) {
      return (
        <FidelLesson
          lessonId={lesson.id}
          backHref={backHref}
          nextLessonHref={nextLessonHref}
          title={lesson.title}
          letters={family && !isReview ? buildLetterCards(family) : []}
          puzzles={
            family && !isReview ? buildFamilyPuzzles(family) : buildReviewPuzzles()
          }
        />
      );
    }
  }

  const questions = buildQuestions(subject.slug, lesson.slug, lesson.items);

  const quizProps = {
    lessonId: lesson.id,
    subjectSlug: subject.slug,
    backHref,
    nextLessonHref,
  };

  // Advanced word lessons teach each word before quizzing it. Their quiz
  // also shows the English, since a picture alone can't tell words apart.
  const advanced =
    subject.slug === "words"
      ? ADVANCED_WORD_CATEGORIES.find((c) => c.slug === lesson.slug)
      : undefined;
  if (advanced) {
    return (
      <WordStudy
        {...quizProps}
        title={advanced.titleAm}
        intro={advanced.intro}
        words={advanced.words}
        questions={questions.map((q) => ({
          ...q,
          caption: q.hint,
          hint: undefined,
        }))}
      />
    );
  }

  return <QuizGame {...quizProps} questions={questions} />;
}
