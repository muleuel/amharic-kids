"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitLessonResult } from "@/app/actions";
import { SpeakButton } from "@/components/SpeakButton";
import { matchesAnswer, type TileRound } from "@/lib/tiles";

type Result = Awaited<ReturnType<typeof submitLessonResult>>;
type Outcome = TileRound & { clean: boolean };
/** "letters" spells a word; "words" builds a sentence. */
type Variant = "letters" | "words";

const MAX_HINTS = 3;
const MAX_SLIPS = 1;

const STYLE = {
  letters: {
    title: "ቃሉን በፊደላት አሰባስቡ።",
    subtitle: "Tap the letters to spell the word you see.",
    summary: "words spelled cleanly!",
    retryNote: "try this word again later for a clean spell!",
    accent: "bg-green",
    filled: "border-green-dark bg-green/10",
    slot: "h-16 w-14 text-4xl",
    tile: "px-5 py-3 text-4xl",
  },
  words: {
    title: "ቃላቱን በማስተካከል ዐረፍተ ነገሩን ሥሩ።",
    subtitle: "Tap the words in order to build the sentence.",
    summary: "sentences built cleanly!",
    retryNote: "try this sentence again later for a clean build!",
    accent: "bg-pink",
    filled: "border-pink-dark bg-pink/10",
    slot: "h-14 min-w-20 px-3 text-2xl",
    tile: "px-4 py-3 text-2xl",
  },
} as const;

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function TileGame({
  variant,
  lessonId,
  backHref,
  nextLessonHref,
  rounds,
}: {
  variant: Variant;
  lessonId: string;
  backHref: string;
  nextLessonHref: string | null;
  rounds: TileRound[];
}) {
  const router = useRouter();
  const style = STYLE[variant];
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const running = result === null;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  async function handleRoundDone(clean: boolean) {
    const next = [...outcomes, { ...rounds[index], clean }];
    setOutcomes(next);
    if (index < rounds.length - 1) {
      setIndex(index + 1);
      return;
    }
    setSubmitting(true);
    const res = await submitLessonResult(
      lessonId,
      next.filter((o) => o.clean).length,
      rounds.length,
    );
    setResult(res);
    setSubmitting(false);
  }

  function handleRetry() {
    router.refresh();
    setIndex(0);
    setOutcomes([]);
    setSeconds(0);
    setResult(null);
  }

  // ---------------------------------------------------------------- results
  if (result) {
    const cleanCount = outcomes.filter((o) => o.clean).length;
    return (
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center">
        <div className="animate-pop text-7xl">
          {result.bestStars === 3 ? "🏆" : result.bestStars > 0 ? "🎉" : "💪"}
        </div>
        <h2 className="text-3xl font-extrabold">
          {cleanCount} / {rounds.length} {style.summary}
        </h2>
        <div className="text-4xl">
          {"⭐".repeat(result.bestStars)}
          {"☆".repeat(3 - result.bestStars)}
        </div>
        <p className="font-bold text-foreground/60">
          ⏱ {formatTime(seconds)} · Total stars: ⭐ {result.totalStars}
        </p>

        <ul className="flex w-full flex-col gap-2 text-left">
          {outcomes.map((o) => (
            <li
              key={o.id}
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-2 ${
                o.clean
                  ? "border-green bg-green/10"
                  : "border-foreground/15 bg-white"
              }`}
            >
              <span className="text-2xl">{o.emoji}</span>
              <span className="flex flex-1 flex-wrap items-baseline gap-x-3">
                <span className="font-ethiopic text-xl font-bold">{o.text}</span>
                <span className="text-foreground/60">{o.english}</span>
              </span>
              <span className="text-xl">{o.clean ? "✅" : "🔁"}</span>
            </li>
          ))}
        </ul>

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
            🔁 Play Again
          </button>
          {nextLessonHref && (
            <Link
              href={nextLessonHref}
              className={`chunky-btn ${style.accent} px-5 py-3 text-white`}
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

  // ------------------------------------------------------------------ play
  const round = rounds[index];
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 py-8">
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          className="chunky-btn border-2 border-foreground/20 bg-white px-4 py-2 text-foreground/60"
        >
          ← Exit
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-foreground/10">
          <div
            className={`h-full ${style.accent} transition-all`}
            style={{ width: `${(index / rounds.length) * 100}%` }}
          />
        </div>
        <span className="font-bold text-foreground/50">
          {index + 1}/{rounds.length}
        </span>
        <span className="rounded-full bg-white px-3 py-1 font-bold tabular-nums text-foreground/60">
          ⏱ {formatTime(seconds)}
        </span>
      </div>

      <RoundView
        key={round.id}
        variant={variant}
        round={round}
        isLast={index === rounds.length - 1}
        submitting={submitting}
        onDone={handleRoundDone}
      />
    </div>
  );
}

// ------------------------------------------------------------- one round

function RoundView({
  variant,
  round,
  isLast,
  submitting,
  onDone,
}: {
  variant: Variant;
  round: TileRound;
  isLast: boolean;
  submitting: boolean;
  onDone: (clean: boolean) => void;
}) {
  const { parts, tiles } = round;
  const style = STYLE[variant];
  const [placed, setPlaced] = useState<number[]>([]);
  const [hintsLeft, setHintsLeft] = useState(MAX_HINTS);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [slips, setSlips] = useState(0);
  const [status, setStatus] = useState<"playing" | "wrong" | "correct">(
    "playing",
  );

  const clean = hintsUsed === 0 && slips <= MAX_SLIPS;

  function evaluate(next: number[]) {
    setPlaced(next);
    if (next.length < parts.length) {
      setStatus("playing");
      return;
    }
    const attempt = next.map((t) => tiles[t]);
    if (matchesAnswer(attempt, parts)) {
      setStatus("correct");
    } else {
      setSlips((s) => s + 1);
      setStatus("wrong");
    }
  }

  function tapTile(i: number) {
    if (status !== "playing" || placed.includes(i)) return;
    evaluate([...placed, i]);
  }

  function backspace() {
    if (status === "correct" || placed.length === 0) return;
    setPlaced(placed.slice(0, -1));
    setStatus("playing");
  }

  function clear() {
    if (status === "correct") return;
    setPlaced([]);
    setStatus("playing");
  }

  // A hint keeps the pieces that are already right, drops the rest, and
  // places the next correct one for the child.
  function giveHint() {
    if (hintsLeft === 0 || status === "correct") return;
    let good = 0;
    while (good < placed.length && tiles[placed[good]] === parts[good]) good++;
    const keep = placed.slice(0, good);
    const nextTile = tiles.findIndex(
      (t, i) => t === parts[good] && !keep.includes(i),
    );
    setHintsLeft(hintsLeft - 1);
    setHintsUsed(hintsUsed + 1);
    evaluate([...keep, nextTile]);
  }

  return (
    <div className="bubble-card flex flex-1 flex-col items-center gap-6 border-white bg-white p-6 sm:p-8">
      <div className="text-center">
        <h2 className="font-ethiopic text-2xl font-extrabold">{style.title}</h2>
        <p className="mt-1 text-sm font-semibold text-foreground/50">
          {style.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center rounded-3xl bg-sun/20 px-8 py-4 text-center">
          <span
            className={`leading-none ${variant === "letters" ? "text-8xl" : "text-6xl"}`}
          >
            {round.emoji}
          </span>
          <span
            className={`mt-2 font-bold ${
              variant === "letters"
                ? "text-lg text-foreground/60"
                : "text-2xl text-foreground/80"
            }`}
          >
            {round.english}
          </span>
        </div>
        <SpeakButton text={round.text} />
      </div>

      <div className="flex flex-wrap items-end justify-center gap-2">
        {parts.map((_, slot) => {
          const tileIndex = placed[slot];
          const filled = tileIndex !== undefined;
          let look = "border-dashed border-foreground/25 bg-foreground/5";
          if (filled) look = style.filled;
          if (status === "correct") look = "border-green bg-green/25";
          if (status === "wrong") look = "border-pink bg-pink/15";
          return (
            <span
              key={slot}
              className={`font-ethiopic flex items-center justify-center rounded-xl border-4 font-bold ${style.slot} ${look} ${
                status === "wrong" ? "animate-wiggle" : ""
              }`}
            >
              {filled ? tiles[tileIndex] : ""}
            </span>
          );
        })}
        {round.ending && (
          <span className="font-ethiopic text-3xl font-bold">
            {round.ending}
          </span>
        )}
      </div>

      {status === "correct" ? (
        <>
          <p className="animate-pop rounded-2xl bg-green/15 px-4 py-2 text-center text-lg font-extrabold text-green-dark">
            ትክክል ነው! 🎉{" "}
            <span className="font-ethiopic text-2xl">
              {/* What the child built, which may be an accepted variant. */}
              {placed.map((t) => tiles[t]).join(variant === "words" ? " " : "")}
              {round.ending}
            </span>
          </p>
          {!clean && (
            <p className="text-sm font-semibold text-foreground/60">
              {hintsUsed > 0
                ? `You used a hint — ${style.retryNote}`
                : "A few slips this time — you'll nail it next round!"}
            </p>
          )}
          <button
            onClick={() => onDone(clean)}
            disabled={submitting}
            className={`chunky-btn ${style.accent} px-8 py-3 text-lg text-white disabled:opacity-60`}
          >
            {submitting ? "Saving..." : isLast ? "Finish 🏁" : "Next →"}
          </button>
        </>
      ) : (
        <>
          {status === "wrong" && (
            <p className="rounded-2xl bg-pink/15 px-4 py-2 text-center font-bold text-pink-dark">
              ትክክል አይደለም — ⌫ ን ነክታችሁ እንደገና ሞክሩ። Not quite — tap ⌫ and try
              again.
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            {tiles.map((tile, i) => (
              <button
                key={i}
                disabled={placed.includes(i) || status !== "playing"}
                onClick={() => tapTile(i)}
                className={`chunky-btn font-ethiopic border-4 border-foreground/15 bg-white font-bold ${style.tile} ${
                  placed.includes(i) ? "invisible" : "disabled:opacity-40"
                }`}
              >
                {tile}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={clear}
              disabled={placed.length === 0}
              className="chunky-btn border-2 border-foreground/20 bg-white px-4 py-3 disabled:opacity-40"
            >
              Clear
            </button>
            <button
              onClick={backspace}
              disabled={placed.length === 0}
              aria-label="Backspace"
              className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3 text-xl disabled:opacity-40"
            >
              ⌫
            </button>
            <button
              onClick={giveHint}
              disabled={hintsLeft === 0}
              className="chunky-btn flex items-center gap-2 bg-sun px-5 py-3 text-foreground disabled:opacity-40"
            >
              💡 Hint
              <span className="rounded-full bg-white px-2 text-sm font-extrabold">
                {hintsLeft}
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
