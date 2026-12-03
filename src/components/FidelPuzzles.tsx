"use client";

import { useRef, useState, type ReactNode } from "react";
import { SpeakButton } from "@/components/SpeakButton";
import { ORDERS } from "@/lib/fidel-teaching";
import type { MatchCard, Puzzle } from "@/lib/fidel-puzzles";

type Props = {
  puzzle: Puzzle;
  isLast: boolean;
  submitting: boolean;
  onNext: (correct: boolean) => void;
};

const NEXT_BTN =
  "chunky-btn bg-purple px-8 py-3 text-lg text-white disabled:opacity-60";

export function PuzzleView(props: Props) {
  const { puzzle } = props;
  switch (puzzle.kind) {
    case "LETTER":
      return (
        <Choice
          {...props}
          title="ይህ ፊደል ምን ድምፅ አለው?"
          subtitle="What sound does this letter make?"
          prompt={<BigLetter symbol={puzzle.symbol} />}
          options={puzzle.options}
          correct={puzzle.correct}
          optionKind="sound"
        />
      );
    case "SOUND":
      return (
        <Choice
          {...props}
          title="ይህን ድምፅ የሚወክለው ፊደል የትኛው ነው?"
          subtitle="Which letter makes this sound?"
          prompt={
            <div className="rounded-3xl bg-purple/15 px-8 py-4 text-6xl font-extrabold text-purple-dark">
              {puzzle.sound}
            </div>
          }
          options={puzzle.options}
          correct={puzzle.correct}
          optionKind="letter"
        />
      );
    case "MISSING":
      return (
        <Choice
          {...props}
          title="የጎደለውን ፊደል ምረጡ።"
          subtitle="Find the missing letter in the row."
          prompt={
            <div className="flex flex-wrap justify-center gap-2">
              {puzzle.row.map((c, i) => (
                <span
                  key={i}
                  className={`font-ethiopic flex h-14 w-12 items-center justify-center rounded-xl border-4 text-3xl font-bold sm:h-16 sm:w-14 ${
                    i === puzzle.blank
                      ? "border-dashed border-purple-dark bg-purple/10 text-purple-dark"
                      : "border-foreground/15 bg-white"
                  }`}
                >
                  {i === puzzle.blank ? "?" : c}
                </span>
              ))}
            </div>
          }
          options={puzzle.options}
          correct={puzzle.correct}
          optionKind="letter"
        />
      );
    case "ODD":
      return (
        <Choice
          {...props}
          title={`ከ«${puzzle.familyLetter}» ቤተሰብ ያልሆነውን ፊደል ፈልጉ።`}
          subtitle={`Three letters belong to the «${puzzle.familyLetter}» family. Which one is the odd one out?`}
          prompt={<span className="text-6xl">🕵️</span>}
          options={puzzle.options}
          correct={puzzle.correct}
          optionKind="letter"
        />
      );
    case "ORDERNAME": {
      const info = ORDERS[puzzle.orderNo - 1];
      return (
        <Choice
          {...props}
          title={`${info.name} (${info.ordinalAm} ደረጃ) የትኛው ነው?`}
          subtitle={`Which letter is the ${info.ordinalEn} order (${info.name})? Count from the left of the row.`}
          prompt={
            <div className="rounded-3xl bg-purple/15 px-6 py-3 text-center">
              <div className="font-ethiopic text-4xl font-extrabold text-purple-dark">
                {info.name}
              </div>
              <div className="font-bold text-foreground/60">
                {info.ordinalEn} order
              </div>
            </div>
          }
          options={puzzle.options}
          correct={puzzle.correct}
          optionKind="letter"
        />
      );
    }
    case "SPOT":
      return <Spot key={puzzle.id} {...props} puzzle={puzzle} />;
    case "MATCH":
      return <Match key={puzzle.id} {...props} puzzle={puzzle} />;
    case "ORDER":
      return <OrderRow key={puzzle.id} {...props} puzzle={puzzle} />;
  }
}

// ------------------------------------------------------------------ shell

function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="bubble-card flex flex-1 flex-col items-center gap-6 border-white bg-white p-6 sm:p-8">
      <div className="text-center">
        <h2 className="font-ethiopic text-2xl font-extrabold">{title}</h2>
        <p className="mt-1 text-sm font-semibold text-foreground/50">
          {subtitle}
        </p>
      </div>
      {children}
    </div>
  );
}

function BigLetter({ symbol }: { symbol: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="font-ethiopic text-9xl font-bold leading-none">
        {symbol}
      </div>
      <SpeakButton text={symbol} />
    </div>
  );
}

function Feedback({ correct, answer }: { correct: boolean; answer?: string }) {
  return (
    <p
      className={`animate-pop rounded-2xl px-4 py-2 text-lg font-extrabold ${
        correct ? "bg-green/15 text-green" : "bg-pink/15 text-pink-dark"
      }`}
    >
      {correct ? (
        "ትክክል ነው! 🎉 Correct!"
      ) : (
        <>
          ትክክለኛው መልስ፦{" "}
          <span className="font-ethiopic text-2xl">{answer}</span>
        </>
      )}
    </p>
  );
}

function NextButton({
  isLast,
  submitting,
  onClick,
}: {
  isLast: boolean;
  submitting: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} disabled={submitting} className={NEXT_BTN}>
      {submitting ? "Saving..." : isLast ? "Finish 🏁" : "Next →"}
    </button>
  );
}

// ----------------------------------------------------- multiple choice

function Choice({
  title,
  subtitle,
  prompt,
  options,
  correct,
  optionKind,
  isLast,
  submitting,
  onNext,
}: Props & {
  title: string;
  subtitle: string;
  prompt: ReactNode;
  options: string[];
  correct: string;
  optionKind: "letter" | "sound";
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const isLetter = optionKind === "letter";

  return (
    <Shell title={title} subtitle={subtitle}>
      {prompt}
      <div className="grid w-full max-w-md grid-cols-2 gap-4">
        {options.map((option) => {
          let style = "border-foreground/15 bg-white";
          if (selected) {
            if (option === correct) style = "border-green bg-green/15";
            else if (option === selected) style = "border-pink bg-pink/15";
          }
          return (
            <div key={option} className="relative">
              <button
                disabled={!!selected}
                onClick={() => setSelected(option)}
                className={`chunky-btn w-full border-4 px-4 py-5 font-bold ${style} ${
                  isLetter ? "font-ethiopic text-5xl" : "text-3xl"
                }`}
              >
                {option}
              </button>
              {isLetter && selected && option === correct && (
                <div className="absolute -top-3 -right-3">
                  <SpeakButton text={option} size="sm" />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {selected && (
        <>
          <Feedback correct={selected === correct} answer={correct} />
          <NextButton
            isLast={isLast}
            submitting={submitting}
            onClick={() => onNext(selected === correct)}
          />
        </>
      )}
    </Shell>
  );
}

// ------------------------------------------------------------- spot it

function Spot({
  puzzle,
  isLast,
  submitting,
  onNext,
}: Props & { puzzle: Extract<Puzzle, { kind: "SPOT" }> }) {
  const [found, setFound] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const finished = found.size === puzzle.targetCount;

  function tap(i: number) {
    if (finished || found.has(i) || wrong.has(i)) return;
    if (puzzle.tiles[i] === puzzle.target) {
      setFound(new Set(found).add(i));
    } else {
      setWrong(new Set(wrong).add(i));
    }
  }

  return (
    <Shell
      title={`ሁሉንም «${puzzle.target}» ፈልጉና ንኩ።`}
      subtitle={`Tap every copy of this letter (“${puzzle.sound}”). There are ${puzzle.targetCount} hidden — careful, some look alike!`}
    >
      <div className="flex items-center gap-4">
        <span className="font-ethiopic text-7xl font-bold text-purple-dark">
          {puzzle.target}
        </span>
        <SpeakButton text={puzzle.target} />
      </div>
      <p className="font-bold text-foreground/60">
        Found {found.size} / {puzzle.targetCount}
      </p>
      <div className="grid w-full max-w-md grid-cols-4 gap-3">
        {puzzle.tiles.map((tile, i) => {
          let style = "border-foreground/15 bg-white";
          if (found.has(i)) style = "border-green bg-green/20";
          else if (wrong.has(i)) style = "border-pink bg-pink/15 opacity-50";
          return (
            <button
              key={i}
              onClick={() => tap(i)}
              className={`chunky-btn font-ethiopic border-4 py-4 text-4xl font-bold ${style}`}
            >
              {tile}
            </button>
          );
        })}
      </div>
      {finished && (
        <>
          <Feedback correct={wrong.size <= 1} answer={puzzle.target} />
          {wrong.size > 1 && (
            <p className="text-sm font-semibold text-foreground/60">
              You tapped {wrong.size} wrong letters — look closely and try
              again next time!
            </p>
          )}
          <NextButton
            isLast={isLast}
            submitting={submitting}
            onClick={() => onNext(wrong.size <= 1)}
          />
        </>
      )}
    </Shell>
  );
}

// ------------------------------------------------------------ match up

function Match({
  puzzle,
  isLast,
  submitting,
  onNext,
}: Props & { puzzle: Extract<Puzzle, { kind: "MATCH" }> }) {
  const [open, setOpen] = useState<MatchCard[]>([]);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const locked = useRef(false);
  const pairCount = puzzle.cards.length / 2;
  const finished = done.size === pairCount;

  function flip(card: MatchCard) {
    if (locked.current || done.has(card.pair)) return;
    if (open.some((c) => c.id === card.id)) return;
    const nextOpen = [...open, card];
    setOpen(nextOpen);
    if (nextOpen.length < 2) return;

    const [a, b] = nextOpen;
    if (a.pair === b.pair) {
      setDone(new Set(done).add(a.pair));
      setOpen([]);
    } else {
      locked.current = true;
      setMistakes((m) => m + 1);
      setTimeout(() => {
        setOpen([]);
        locked.current = false;
      }, 900);
    }
  }

  return (
    <Shell
      title="ፊደሉን ከድምፁ ጋር አዛምዱ።"
      subtitle="Flip two cards at a time. Match each letter with its sound!"
    >
      <p className="font-bold text-foreground/60">
        Pairs: {done.size} / {pairCount} · Misses: {mistakes}
      </p>
      <div className="grid w-full max-w-md grid-cols-4 gap-3">
        {puzzle.cards.map((card) => {
          const isOpen =
            done.has(card.pair) || open.some((c) => c.id === card.id);
          let style = "border-purple-dark bg-purple text-white";
          if (isOpen) {
            style = done.has(card.pair)
              ? "border-green bg-green/20"
              : "border-sun bg-sun/20";
          }
          return (
            <button
              key={card.id}
              onClick={() => flip(card)}
              className={`chunky-btn flex h-20 items-center justify-center border-4 font-bold ${style} ${
                isOpen && card.face === "letter"
                  ? "font-ethiopic text-4xl"
                  : "text-2xl"
              }`}
            >
              {isOpen ? card.text : "?"}
            </button>
          );
        })}
      </div>
      {finished && (
        <>
          <Feedback correct={mistakes <= 3} answer="" />
          {mistakes > 3 && (
            <p className="text-sm font-semibold text-foreground/60">
              That took {mistakes} misses — a little more practice and
              you&apos;ll have it!
            </p>
          )}
          <NextButton
            isLast={isLast}
            submitting={submitting}
            onClick={() => onNext(mistakes <= 3)}
          />
        </>
      )}
    </Shell>
  );
}

// -------------------------------------------------------- order the row

function OrderRow({
  puzzle,
  isLast,
  submitting,
  onNext,
}: Props & { puzzle: Extract<Puzzle, { kind: "ORDER" }> }) {
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const total = puzzle.answer.length;

  function check() {
    const attempt = placed.map((i) => puzzle.tiles[i]).join("");
    setChecked(attempt === puzzle.answer.join(""));
  }

  return (
    <Shell
      title="ፊደላቱን በቅደም ተከተል አስቀምጡ።"
      subtitle="Tap the letters to build the family in order: 1st → 7th."
    >
      <div className="flex flex-wrap justify-center gap-2">
        {Array.from({ length: total }).map((_, slot) => {
          const tileIndex = placed[slot];
          const filled = tileIndex !== undefined;
          let style = "border-dashed border-foreground/25 bg-foreground/5";
          if (filled) style = "border-purple-dark bg-purple/10";
          if (checked === true) style = "border-green bg-green/20";
          if (checked === false && filled) style = "border-pink bg-pink/15";
          return (
            <div key={slot} className="flex flex-col items-center gap-1">
              <span
                className={`font-ethiopic flex h-16 w-12 items-center justify-center rounded-xl border-4 text-3xl font-bold sm:w-14 ${style}`}
              >
                {filled ? puzzle.tiles[tileIndex] : ""}
              </span>
              <span className="text-xs font-bold text-foreground/40">
                {slot + 1}
              </span>
            </div>
          );
        })}
      </div>

      {checked === null && (
        <>
          <div className="flex flex-wrap justify-center gap-3">
            {puzzle.tiles.map((tile, i) => (
              <button
                key={i}
                disabled={placed.includes(i)}
                onClick={() => setPlaced([...placed, i])}
                className="chunky-btn font-ethiopic border-4 border-foreground/15 bg-white px-4 py-3 text-4xl font-bold disabled:invisible"
              >
                {tile}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setPlaced([])}
              disabled={placed.length === 0}
              className="chunky-btn border-2 border-foreground/20 bg-white px-5 py-3 disabled:opacity-40"
            >
              Clear
            </button>
            <button
              onClick={check}
              disabled={placed.length !== total}
              className="chunky-btn bg-purple px-6 py-3 text-white disabled:opacity-40"
            >
              Check ✔
            </button>
          </div>
        </>
      )}

      {checked !== null && (
        <>
          <Feedback correct={checked} answer={puzzle.answer.join(" ")} />
          <NextButton
            isLast={isLast}
            submitting={submitting}
            onClick={() => onNext(checked)}
          />
        </>
      )}
    </Shell>
  );
}
