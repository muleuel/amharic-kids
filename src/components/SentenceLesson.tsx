"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitLessonResult } from "@/app/actions";
import { SpeakButton } from "@/components/SpeakButton";
import { subjectTheme } from "@/lib/theme";
import { isCorrectOrder, splitSentence } from "@/lib/sentence";
import type { PartRole, SentenceExample } from "../../prisma/sentences/types";

type Step = {
  id: string;
  title: string;
  titleAm: string;
  explanation: string;
  formula: string | null;
  tip: string | null;
  examples: SentenceExample[];
};

type Exercise = {
  id: string;
  kind: "ORDER" | "FILL";
  instruction: string;
  english: string;
  answer: string;
  blankSentence: string | null;
  tiles: string[];
  options: string[];
  alsoAccept: string[];
};

type Result = Awaited<ReturnType<typeof submitLessonResult>>;

const ROLE_STYLE: Record<PartRole, { chip: string; label: string }> = {
  noun: { chip: "border-teal-dark bg-teal/15", label: "ስም · noun" },
  adjective: {
    chip: "border-green bg-green/15",
    label: "ቅጽል · describing word",
  },
  subject: {
    chip: "border-purple-dark bg-purple/15",
    label: "ባለቤት · subject",
  },
  object: { chip: "border-blue-dark bg-blue/15", label: "ተሳቢ · object" },
  verb: { chip: "border-orange-dark bg-orange/15", label: "ግስ · verb" },
  other: { chip: "border-foreground/20 bg-foreground/5", label: "ሌላ · other" },
};

export function SentenceLesson({
  lessonId,
  backHref,
  nextLessonHref,
  steps,
  exercises,
}: {
  lessonId: string;
  backHref: string;
  nextLessonHref: string | null;
  steps: Step[];
  exercises: Exercise[];
}) {
  const router = useRouter();
  const theme = subjectTheme("sentences");

  const [phase, setPhase] = useState<"learn" | "practice" | "done">("learn");
  const [stepIndex, setStepIndex] = useState(0);
  const [exIndex, setExIndex] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [orderCorrect, setOrderCorrect] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function resetExerciseState() {
    setPlaced([]);
    setPicked(null);
    setOrderCorrect(null);
  }

  function startPractice() {
    resetExerciseState();
    setExIndex(0);
    setCorrectCount(0);
    setResult(null);
    setPhase("practice");
  }

  function handleRetry() {
    router.refresh();
    startPractice();
  }

  function reviewSteps() {
    setStepIndex(0);
    setPhase("learn");
  }

  // ---------------------------------------------------------------- results
  if (phase === "done" && result) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center">
        <div className="animate-pop text-7xl">
          {result.bestStars === 3 ? "🏆" : result.bestStars > 0 ? "🎉" : "💪"}
        </div>
        <h2 className="text-3xl font-extrabold">
          {correctCount} / {exercises.length} correct!
        </h2>
        <div className="text-4xl">
          {"⭐".repeat(result.bestStars)}
          {"☆".repeat(3 - result.bestStars)}
        </div>
        <p className="font-bold text-foreground/60">
          Total stars: ⭐ {result.totalStars}
        </p>

        {result.newBadges.length > 0 && (
          <div className="bubble-card flex flex-col items-center gap-2 border-sun bg-white p-4">
            <p className="font-extrabold text-orange-dark">New badge!</p>
            {result.newBadges.map((b) => (
              <div key={b.slug} className="flex items-center gap-2">
                <span className="text-3xl">{b.icon}</span>
                <span className="font-bold">{b.name}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={handleRetry}
            className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3"
          >
            🔁 Try Again
          </button>
          <button
            onClick={reviewSteps}
            className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3"
          >
            📖 Review the Steps
          </button>
          {nextLessonHref && (
            <Link
              href={nextLessonHref}
              className={`chunky-btn ${theme.bg} px-5 py-3 text-white`}
            >
              Next Lesson →
            </Link>
          )}
          <Link
            href={backHref}
            className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3"
          >
            Back to Lessons
          </Link>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------ learn
  if (phase === "learn") {
    const step = steps[stepIndex];
    const isLastStep = stepIndex === steps.length - 1;
    const hasParts = step.examples.some((e) => e.parts && e.parts.length > 0);

    return (
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 py-8">
        <TopBar
          backHref={backHref}
          current={stepIndex + 1}
          total={steps.length}
          label={`Step ${stepIndex + 1}/${steps.length}`}
          barClass={theme.bg}
        />

        <div className="bubble-card flex flex-col gap-4 border-white bg-white p-6">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${theme.bg} text-lg font-extrabold text-white`}
            >
              {stepIndex + 1}
            </span>
            <div>
              <h2 className="text-2xl font-extrabold">{step.title}</h2>
              <p className="font-ethiopic text-xl font-bold text-pink-dark">
                {step.titleAm}
              </p>
            </div>
          </div>

          <p className="text-lg leading-relaxed text-foreground/80">
            {step.explanation}
          </p>

          {step.formula && (
            <div className="rounded-2xl border-4 border-dashed border-pink-dark bg-pink/10 p-3 text-center">
              <p className="text-xs font-bold uppercase tracking-wide text-foreground/50">
                Pattern
              </p>
              <p className="font-ethiopic text-2xl font-extrabold text-pink-dark">
                {step.formula}
              </p>
            </div>
          )}

          {step.tip && (
            <div className="rounded-2xl bg-sun/25 p-3 font-semibold text-foreground/80">
              💡 {step.tip}
            </div>
          )}
        </div>

        {hasParts && (
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="text-foreground/50">Colors:</span>
            {(Object.keys(ROLE_STYLE) as PartRole[]).map((role) => (
              <span
                key={role}
                className={`rounded-lg border-2 px-2 py-0.5 ${ROLE_STYLE[role].chip}`}
              >
                {ROLE_STYLE[role].label}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-3">
          {step.examples.map((example, i) => (
            <ExampleCard key={`${step.id}-${i}`} example={example} />
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            onClick={() => setStepIndex((i) => i - 1)}
            disabled={stepIndex === 0}
            className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3 disabled:invisible"
          >
            ← Back
          </button>
          {isLastStep ? (
            <button
              onClick={startPractice}
              className={`chunky-btn ${theme.bg} px-6 py-3 text-lg text-white`}
            >
              Start the Exercise 🎯
            </button>
          ) : (
            <button
              onClick={() => setStepIndex((i) => i + 1)}
              className={`chunky-btn ${theme.bg} px-6 py-3 text-lg text-white`}
            >
              Next →
            </button>
          )}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------- practice
  const ex = exercises[exIndex];
  const isLastEx = exIndex === exercises.length - 1;
  const answered = ex.kind === "ORDER" ? orderCorrect !== null : picked !== null;
  const wasCorrect =
    ex.kind === "ORDER" ? orderCorrect === true : picked === ex.answer;
  const builtWords = placed.map((i) => ex.tiles[i]);
  const ending = ex.kind === "ORDER" ? splitSentence(ex.answer).ending : "";
  const fullSentence =
    ex.kind === "ORDER"
      ? ex.answer
      : (ex.blankSentence ?? "").replace("___", ex.answer);
  const isSentence = /[።?፧]$/.test(fullSentence.trim());
  const [before, after] = (ex.blankSentence ?? "").split("___");

  function toggleTile(i: number) {
    if (orderCorrect !== null) return;
    setPlaced((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  }

  function checkOrder() {
    const ok = isCorrectOrder(builtWords, ex.answer, ex.alsoAccept);
    setOrderCorrect(ok);
    if (ok) setCorrectCount((c) => c + 1);
  }

  function pickOption(option: string) {
    if (picked !== null) return;
    setPicked(option);
    if (option === ex.answer) setCorrectCount((c) => c + 1);
  }

  async function handleNext() {
    if (!isLastEx) {
      setExIndex((i) => i + 1);
      resetExerciseState();
      return;
    }
    setSubmitting(true);
    const res = await submitLessonResult(
      lessonId,
      correctCount,
      exercises.length,
    );
    setResult(res);
    setSubmitting(false);
    setPhase("done");
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 py-8">
      <TopBar
        backHref={backHref}
        current={exIndex + 1}
        total={exercises.length}
        label={`Exercise ${exIndex + 1}/${exercises.length}`}
        barClass={theme.bg}
      />

      <div className="bubble-card flex flex-col gap-5 border-white bg-white p-6">
        <div>
          <p className="text-sm font-bold text-foreground/50">
            {ex.instruction}
          </p>
          <p className="mt-1 text-xl font-extrabold">“{ex.english}”</p>
        </div>

        {ex.kind === "ORDER" ? (
          <>
            <div
              className={`flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-4 border-dashed p-3 ${
                orderCorrect === null
                  ? "border-foreground/25"
                  : wasCorrect
                    ? "border-green bg-green/10"
                    : "border-pink bg-pink/10"
              }`}
            >
              {placed.length === 0 && (
                <span className="text-foreground/30">
                  Tap the words below…
                </span>
              )}
              {placed.map((tileIndex) => (
                <button
                  key={tileIndex}
                  onClick={() => toggleTile(tileIndex)}
                  className="chunky-btn font-ethiopic border-2 border-pink-dark bg-white px-4 py-2 text-2xl font-bold"
                >
                  {ex.tiles[tileIndex]}
                </button>
              ))}
              {placed.length > 0 && (
                <span className="font-ethiopic text-2xl font-bold text-foreground/60">
                  {ending}
                </span>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {ex.tiles.map((tile, i) =>
                placed.includes(i) ? null : (
                  <button
                    key={i}
                    onClick={() => toggleTile(i)}
                    disabled={orderCorrect !== null}
                    className="chunky-btn font-ethiopic border-2 border-foreground/20 bg-sun/30 px-4 py-2 text-2xl font-bold"
                  >
                    {tile}
                  </button>
                ),
              )}
            </div>
          </>
        ) : (
          <>
            <p className="font-ethiopic text-3xl font-bold leading-relaxed">
              {before}
              <span
                className={`mx-1 inline-block min-w-16 rounded-xl border-4 border-dashed px-3 text-center ${
                  picked === null
                    ? "border-foreground/30"
                    : wasCorrect
                      ? "border-green bg-green/15"
                      : "border-pink bg-pink/15"
                }`}
              >
                {picked ?? " "}
              </span>
              {after}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {ex.options.map((option) => {
                let style = "border-foreground/15 bg-white";
                if (picked !== null) {
                  if (option === ex.answer) style = "border-green bg-green/15";
                  else if (option === picked) style = "border-pink bg-pink/15";
                }
                return (
                  <button
                    key={option}
                    disabled={picked !== null}
                    onClick={() => pickOption(option)}
                    className={`chunky-btn font-ethiopic border-4 px-4 py-4 text-2xl font-bold ${style}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {answered && (
          <div
            className={`rounded-2xl p-4 ${
              wasCorrect ? "bg-green/15" : "bg-pink/15"
            }`}
          >
            <p className="text-lg font-extrabold">
              {wasCorrect
                ? "🎉 Correct! Well done!"
                : "Not quite — here is the correct sentence:"}
            </p>
            <div className="mt-2 flex items-center gap-3">
              <p className="font-ethiopic text-2xl font-bold">{fullSentence}</p>
              <SpeakButton text={fullSentence} size="sm" />
            </div>
            {!wasCorrect && (
              <p className="mt-2 text-sm font-semibold text-foreground/60">
                {isSentence
                  ? "Tip: the verb (or ነው) goes at the end of an Amharic sentence."
                  : "Tip: in a phrase, the describing word comes before the noun."}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {ex.kind === "ORDER" && !answered ? (
            <>
              <button
                onClick={() => setPlaced([])}
                disabled={placed.length === 0}
                className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3 disabled:opacity-40"
              >
                ↺ Clear
              </button>
              <button
                onClick={checkOrder}
                disabled={placed.length === 0}
                className={`chunky-btn ${theme.bg} px-6 py-3 text-lg text-white`}
              >
                Check ✓
              </button>
            </>
          ) : answered ? (
            <>
              <span />
              <button
                onClick={handleNext}
                disabled={submitting}
                className={`chunky-btn ${theme.bg} px-6 py-3 text-lg text-white`}
              >
                {submitting
                  ? "Saving..."
                  : isLastEx
                    ? "See my results 🎉"
                    : "Next →"}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function TopBar({
  backHref,
  current,
  total,
  label,
  barClass,
}: {
  backHref: string;
  current: number;
  total: number;
  label: string;
  barClass: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href={backHref}
        className="chunky-btn border-2 border-foreground/20 bg-white px-4 py-2 text-foreground/60"
      >
        ← Exit
      </Link>
      <div className="h-4 flex-1 overflow-hidden rounded-full bg-foreground/10">
        <div
          className={`h-full ${barClass} transition-all`}
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
      <span className="font-bold text-foreground/50">{label}</span>
    </div>
  );
}

function ExampleCard({ example }: { example: SentenceExample }) {
  return (
    <div className="bubble-card border-pink-dark bg-white p-4">
      <div className="flex items-center gap-3">
        <p className="font-ethiopic flex-1 text-2xl font-bold">{example.am}</p>
        <SpeakButton text={example.am} size="sm" />
      </div>
      <p className="text-foreground/60">{example.en}</p>
      {example.parts && example.parts.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {example.parts.map((part, i) => (
            <div
              key={i}
              className={`rounded-xl border-2 px-3 py-1 text-center ${ROLE_STYLE[part.role].chip}`}
            >
              <p className="font-ethiopic text-lg font-bold">{part.am}</p>
              <p className="text-xs text-foreground/60">{part.en}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
