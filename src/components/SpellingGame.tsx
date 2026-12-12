"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitLessonResult } from "@/app/actions";
import { SpeakButton } from "@/components/SpeakButton";
import type { SpellingRound } from "@/lib/spelling";

type Result = Awaited<ReturnType<typeof submitLessonResult>>;
type Outcome = { word: string; emoji: string; english: string; clean: boolean };

const MAX_HINTS = 3;
const MAX_SLIPS = 1;

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function SpellingGame({
  lessonId,
  backHref,
  nextLessonHref,
  rounds,
}: {
  lessonId: string;
  backHref: string;
  nextLessonHref: string | null;
  rounds: SpellingRound[];
}) {
  const router = useRouter();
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
    const round = rounds[index];
    const next = [
      ...outcomes,
      { word: round.word, emoji: round.emoji, english: round.english, clean },
    ];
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
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center">
        <div className="animate-pop text-7xl">
          {result.bestStars === 3 ? "🏆" : result.bestStars > 0 ? "🎉" : "💪"}
        </div>
        <h2 className="text-3xl font-extrabold">
          {cleanCount} / {rounds.length} words spelled cleanly!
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
              key={o.word}
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-2 ${
                o.clean
                  ? "border-green bg-green/10"
                  : "border-foreground/15 bg-white"
              }`}
            >
              <span className="text-2xl">{o.emoji}</span>
              <span className="font-ethiopic text-2xl font-bold">{o.word}</span>
              <span className="flex-1 text-foreground/60">{o.english}</span>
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
              className="chunky-btn bg-green px-5 py-3 text-white"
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
            className="h-full bg-green transition-all"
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

      <SpellingRoundView
        key={round.id}
        round={round}
        isLast={index === rounds.length - 1}
        submitting={submitting}
        onDone={handleRoundDone}
      />
    </div>
  );
}

// ------------------------------------------------------------- one word

function SpellingRoundView({
  round,
  isLast,
  submitting,
  onDone,
}: {
  round: SpellingRound;
  isLast: boolean;
  submitting: boolean;
  onDone: (clean: boolean) => void;
}) {
  const { letters, tiles } = round;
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
    if (next.length < letters.length) {
      setStatus("playing");
      return;
    }
    const ok = next.every((t, i) => tiles[t] === letters[i]);
    if (ok) {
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

  // A hint keeps the letters that are already right, drops the rest, and
  // places the next correct letter for the child.
  function giveHint() {
    if (hintsLeft === 0 || status === "correct") return;
    let good = 0;
    while (good < placed.length && tiles[placed[good]] === letters[good]) good++;
    const keep = placed.slice(0, good);
    const nextTile = tiles.findIndex(
      (t, i) => t === letters[good] && !keep.includes(i),
    );
    setHintsLeft(hintsLeft - 1);
    setHintsUsed(hintsUsed + 1);
    evaluate([...keep, nextTile]);
  }

  return (
    <div className="bubble-card flex flex-1 flex-col items-center gap-6 border-white bg-white p-6 sm:p-8">
      <div className="text-center">
        <h2 className="font-ethiopic text-2xl font-extrabold">
          ቃሉን በፊደላት አሰባስቡ።
        </h2>
        <p className="mt-1 text-sm font-semibold text-foreground/50">
          Tap the letters to spell the word you see.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center rounded-3xl bg-sun/20 px-8 py-4">
          <span className="text-8xl leading-none">{round.emoji}</span>
          <span className="mt-2 text-lg font-bold text-foreground/60">
            {round.english}
          </span>
        </div>
        <SpeakButton text={round.word} />
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {letters.map((_, slot) => {
          const tileIndex = placed[slot];
          const filled = tileIndex !== undefined;
          let style = "border-dashed border-foreground/25 bg-foreground/5";
          if (filled) style = "border-green-dark bg-green/10";
          if (status === "correct") style = "border-green bg-green/25";
          if (status === "wrong") style = "border-pink bg-pink/15";
          return (
            <span
              key={slot}
              className={`font-ethiopic flex h-16 w-14 items-center justify-center rounded-xl border-4 text-4xl font-bold ${style} ${
                status === "wrong" ? "animate-wiggle" : ""
              }`}
            >
              {filled ? tiles[tileIndex] : ""}
            </span>
          );
        })}
      </div>

      {status === "correct" ? (
        <>
          <p className="animate-pop rounded-2xl bg-green/15 px-4 py-2 text-lg font-extrabold text-green-dark">
            ትክክል ነው! 🎉{" "}
            <span className="font-ethiopic text-2xl">{round.word}</span>
          </p>
          {!clean && (
            <p className="text-sm font-semibold text-foreground/60">
              {hintsUsed > 0
                ? "You used a hint — try this word again later for a clean spell!"
                : "A few slips this time — you'll nail it next round!"}
            </p>
          )}
          <button
            onClick={() => onDone(clean)}
            disabled={submitting}
            className="chunky-btn bg-green px-8 py-3 text-lg text-white disabled:opacity-60"
          >
            {submitting ? "Saving..." : isLast ? "Finish 🏁" : "Next →"}
          </button>
        </>
      ) : (
        <>
          {status === "wrong" && (
            <p className="rounded-2xl bg-pink/15 px-4 py-2 font-bold text-pink-dark">
              ትክክል አይደለም — ⌫ ን ነክታችሁ እንደገና ሞክሩ። Not quite — tap ⌫ and try again.
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            {tiles.map((tile, i) => (
              <button
                key={i}
                disabled={placed.includes(i) || status !== "playing"}
                onClick={() => tapTile(i)}
                className={`chunky-btn font-ethiopic border-4 border-foreground/15 bg-white px-5 py-3 text-4xl font-bold ${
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
