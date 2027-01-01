"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { QuizGame } from "@/components/QuizGame";
import { SpeakButton } from "@/components/SpeakButton";
import { subjectTheme } from "@/lib/theme";
import type { AdvancedWord } from "../../prisma/words/advanced";

// Study cards for an advanced word lesson, followed by the usual quiz.
export function WordStudy({
  title,
  intro,
  words,
  ...quizProps
}: ComponentProps<typeof QuizGame> & {
  title: string;
  intro: string;
  words: AdvancedWord[];
}) {
  const [quizStarted, setQuizStarted] = useState(false);
  const theme = subjectTheme(quizProps.subjectSlug);

  if (quizStarted) return <QuizGame {...quizProps} />;

  const groups = [...new Set(words.map((w) => w.group))];
  const startButton = (
    <button
      onClick={() => {
        setQuizStarted(true);
        window.scrollTo({ top: 0 });
      }}
      className={`chunky-btn ${theme.bg} self-center px-8 py-3 text-lg text-white`}
    >
      ጥያቄ ጀምር · Start the quiz →
    </button>
  );

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={quizProps.backHref}
          className="chunky-btn border-2 border-foreground/20 bg-white px-4 py-2 text-foreground/60"
        >
          ← Exit
        </Link>
        <h1 className="font-ethiopic text-3xl font-extrabold">{title}</h1>
        <span className="font-bold text-foreground/50">
          {words.length} words
        </span>
      </div>
      <p className="font-ethiopic text-lg">{intro}</p>
      {startButton}

      {groups.map((group) => (
        <section key={group} className="flex flex-col gap-3">
          <h2 className="font-ethiopic text-2xl font-extrabold">{group}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {words
              .filter((w) => w.group === group)
              .map((w) => (
                <div
                  key={w.am}
                  className={`bubble-card flex flex-col gap-2 bg-white p-4 ${theme.border}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{w.emoji}</span>
                    <div className="flex-1">
                      <p className="font-ethiopic text-2xl font-bold">{w.am}</p>
                      <p className="font-bold text-foreground/60">{w.en}</p>
                    </div>
                    <SpeakButton text={w.am} size="sm" />
                  </div>
                  <p className="font-ethiopic">{w.note}</p>
                  <div className="flex items-start gap-2 border-t-2 border-foreground/10 pt-2">
                    <div className="flex-1">
                      <p className="font-ethiopic font-bold">{w.example.am}</p>
                      <p className="text-sm text-foreground/60">
                        {w.example.en}
                      </p>
                    </div>
                    <SpeakButton text={w.example.am} size="sm" />
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}

      {startButton}
    </div>
  );
}
