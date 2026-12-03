"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitLessonResult } from "@/app/actions";
import { SpeakButton } from "@/components/SpeakButton";
import { PuzzleView } from "@/components/FidelPuzzles";
import { ORDERS } from "@/lib/fidel-teaching";
import type { LetterCard, Puzzle } from "@/lib/fidel-puzzles";

type Result = Awaited<ReturnType<typeof submitLessonResult>>;

export function FidelLesson({
  lessonId,
  backHref,
  nextLessonHref,
  title,
  letters,
  puzzles,
}: {
  lessonId: string;
  backHref: string;
  nextLessonHref: string | null;
  title: string;
  /** Empty for the mixed review challenge (no teaching phase). */
  letters: LetterCard[];
  puzzles: Puzzle[];
}) {
  const router = useRouter();
  const hasLearn = letters.length > 0;
  // Steps: 0 = meet the family, 1..7 = one letter each, 8 = say it together.
  const stepCount = letters.length + 2;

  const [phase, setPhase] = useState<"learn" | "practice" | "done">(
    hasLearn ? "learn" : "practice",
  );
  const [step, setStep] = useState(0);
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const row = letters.map((l) => l.symbol);

  function startPractice() {
    setIndex(0);
    setCorrectCount(0);
    setResult(null);
    setPhase("practice");
  }

  function handleRetry() {
    router.refresh();
    startPractice();
  }

  async function handleNext(wasCorrect: boolean) {
    const nextCorrect = wasCorrect ? correctCount + 1 : correctCount;
    setCorrectCount(nextCorrect);
    if (index < puzzles.length - 1) {
      setIndex(index + 1);
      return;
    }
    setSubmitting(true);
    const res = await submitLessonResult(lessonId, nextCorrect, puzzles.length);
    setResult(res);
    setSubmitting(false);
    setPhase("done");
  }

  // ---------------------------------------------------------------- results
  if (phase === "done" && result) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center">
        <div className="animate-pop text-7xl">
          {result.bestStars === 3 ? "🏆" : result.bestStars > 0 ? "🎉" : "💪"}
        </div>
        <h2 className="text-3xl font-extrabold">
          {correctCount} / {puzzles.length} puzzles solved!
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
            🔁 New Puzzles
          </button>
          {hasLearn && (
            <button
              onClick={() => {
                setStep(0);
                setPhase("learn");
              }}
              className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3"
            >
              📖 Review the Letters
            </button>
          )}
          {nextLessonHref && (
            <Link
              href={nextLessonHref}
              className="chunky-btn bg-purple px-5 py-3 text-white"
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
    const isIntro = step === 0;
    const isRecap = step === stepCount - 1;
    const letter = !isIntro && !isRecap ? letters[step - 1] : null;
    const order = letter ? ORDERS[letter.orderNo - 1] : null;

    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 py-8">
        <TopBar
          backHref={backHref}
          progress={(step + 1) / stepCount}
          label={`Step ${step + 1}/${stepCount}`}
        />

        <div className="bubble-card flex flex-col items-center gap-5 border-white bg-white p-6 text-center">
          {isIntro && (
            <>
              <h2 className="font-ethiopic text-2xl font-extrabold text-purple-dark">
                የ«{row[0]}» ቤተሰብ
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                በአማርኛ እያንዳንዱ ተነባቢ ሰባት ዓይነት ድምፅ አለው። ሰባቱ ፊደላት በአንድ ረድፍ
                ይጻፋሉ፤ እኛም «ቤተሰብ» እንላቸዋለን። የዚህን ቤተሰብ ሰባት ፊደላት አብረን እንማር።
              </p>
              <LetterRow letters={letters} active={-1} />
              <div className="flex items-center gap-2">
                <SpeakButton text={row.join(" ")} />
                <span className="font-bold text-foreground/60">
                  Hear the whole row
                </span>
              </div>
              <p className="rounded-2xl bg-sun/25 p-3 font-semibold text-foreground/80">
                💡 ሰባቱ ፊደላት ተመሳሳይ ተነባቢ ድምፅ አላቸው፤ የሚለያዩት በአናባቢ ብቻ ነው።
              </p>
            </>
          )}

          {letter && order && (
            <>
              <LetterRow letters={letters} active={step - 1} />
              <div className="flex items-center gap-4">
                <span className="font-ethiopic text-9xl font-bold leading-none text-purple-dark">
                  {letter.symbol}
                </span>
                <SpeakButton text={letter.symbol} />
              </div>
              <div className="rounded-2xl bg-purple/15 px-6 py-2 text-4xl font-extrabold text-purple-dark">
                {letter.sound}
              </div>
              <div className="w-full rounded-2xl border-2 border-foreground/10 p-4 text-left">
                <p className="font-ethiopic text-xl font-extrabold">
                  {order.name} · {order.ordinalAm} ደረጃ{" "}
                  <span className="font-sans text-base font-bold text-foreground/50">
                    ({order.ordinalEn} order)
                  </span>
                </p>
                <p className="mt-1 font-semibold text-foreground/70">
                  Sounds like {order.soundEn}.
                </p>
                <p className="mt-2 font-ethiopic text-lg leading-relaxed text-foreground/80">
                  {order.shapeAm}
                </p>
              </div>
              {letter.examples.length > 0 && (
                <div className="flex w-full flex-col gap-2">
                  <p className="text-sm font-bold uppercase tracking-wide text-foreground/40">
                    Find it in these words
                  </p>
                  {letter.examples.map((ex) => (
                    <div
                      key={ex.am}
                      className="flex items-center justify-center gap-3 rounded-2xl bg-sun/20 px-4 py-2"
                    >
                      <span className="text-3xl">{ex.emoji}</span>
                      <HighlightedWord word={ex.am} mark={letter.symbol} />
                      <span className="text-foreground/60">{ex.en}</span>
                      <SpeakButton text={ex.am} size="sm" />
                    </div>
                  ))}
                </div>
              )}
              <p className="font-ethiopic text-lg font-bold text-foreground/70">
                ጮክ ብላችሁ ደግሙ፦ «{letter.symbol}» — {letter.sound}
              </p>
            </>
          )}

          {isRecap && (
            <>
              <h2 className="font-ethiopic text-2xl font-extrabold text-purple-dark">
                ሰባቱንም አብረን እናንብብ
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                አሁን ሙሉውን ረድፍ ከግራ ወደ ቀኝ ጮክ ብላችሁ አንብቡ። ደጋግማችሁ ስታነቡ በቀላሉ አትረሱትም!
              </p>
              <LetterRow letters={letters} active={-1} showSounds />
              <div className="flex items-center gap-2">
                <SpeakButton text={row.join(" ")} />
                <span className="font-bold text-foreground/60">
                  Hear the whole row
                </span>
              </div>
              <div className="w-full rounded-2xl bg-sun/25 p-3 text-left font-ethiopic font-semibold text-foreground/80">
                💡 የቅርጽ ምልክቶቹ ለአብዛኞቹ ቤተሰቦች ይሠራሉ፤ ግን ለሁሉም አይደለም። ስለዚህ ፊደላቱን በጥንቃቄ
                ተመልከቱ። አሁን እንደ እንቆቅልሽ የሚያዝናኑ ጨዋታዎች ይጠብቋችኋል!
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3 disabled:invisible"
          >
            ← Back
          </button>
          {isRecap ? (
            <button
              onClick={startPractice}
              className="chunky-btn bg-purple px-6 py-3 text-lg text-white"
            >
              Start the Puzzles 🧩
            </button>
          ) : (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="chunky-btn bg-purple px-6 py-3 text-lg text-white"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------- practice
  const puzzle = puzzles[index];
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 py-8">
      <TopBar
        backHref={backHref}
        progress={index / puzzles.length}
        label={`Puzzle ${index + 1}/${puzzles.length}`}
      />
      {!hasLearn && index === 0 && (
        <p className="text-center font-ethiopic text-lg font-semibold text-foreground/70">
          {title} — የተማርናቸውን ፊደላት ከተለያዩ ቤተሰቦች የሚቀላቅል ፈተና ነው!
        </p>
      )}
      <PuzzleView
        key={puzzle.id}
        puzzle={puzzle}
        isLast={index === puzzles.length - 1}
        submitting={submitting}
        onNext={handleNext}
      />
    </div>
  );
}

// -------------------------------------------------------------- small bits

function TopBar({
  backHref,
  progress,
  label,
}: {
  backHref: string;
  progress: number;
  label: string;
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
          className="h-full bg-purple transition-all"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <span className="font-bold text-foreground/50">{label}</span>
    </div>
  );
}

function LetterRow({
  letters,
  active,
  showSounds = false,
}: {
  letters: LetterCard[];
  active: number;
  showSounds?: boolean;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {letters.map((l, i) => (
        <div key={l.symbol} className="flex flex-col items-center gap-1">
          <span
            className={`font-ethiopic flex h-16 w-12 items-center justify-center rounded-xl border-4 text-3xl font-bold sm:w-14 ${
              i === active
                ? "border-purple-dark bg-purple/25"
                : "border-foreground/15 bg-white"
            }`}
          >
            {l.symbol}
          </span>
          <span className="text-xs font-bold text-foreground/50">
            {showSounds ? l.sound : i + 1}
          </span>
        </div>
      ))}
    </div>
  );
}

function HighlightedWord({ word, mark }: { word: string; mark: string }) {
  return (
    <span className="font-ethiopic text-2xl font-bold">
      {[...word].map((ch, i) => (
        <span key={i} className={ch === mark ? "text-purple-dark underline" : ""}>
          {ch}
        </span>
      ))}
    </span>
  );
}
