"use client";

import { useState } from "react";
import questions from "./questions.json";

type Question = {
  id: number;
  question: string;
  tip: string;
  category: string;
};

const CATEGORY_LABELS: Record<string, string> = {
  "transition-story": "Transition Story",
  strengths: "Strengths",
  leadership: "Leadership",
  failure: "Overcoming Failure",
  motivation: "Motivation",
  "culture-fit": "Culture Fit",
};

export default function Home() {
  const [current, setCurrent] = useState<Question | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [flyKey, setFlyKey] = useState(0);
  const [flying, setFlying] = useState(false);

  function handleClick() {
    const pool = questions as Question[];
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (current && pool.length > 1) {
      while (next.id === current.id) {
        next = pool[Math.floor(Math.random() * pool.length)];
      }
    }
    setCurrent(next);
    setAnimKey((k) => k + 1);

    setFlyKey((k) => k + 1);
    setFlying(true);
    setTimeout(() => setFlying(false), 800);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-800 flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-3 mb-10">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.15)]">
          Hi Rebecca — let&apos;s practice.
        </h1>
        <p className="text-lg sm:text-xl font-medium text-white/90 max-w-lg">
          10 questions, just for finance fractional CFOs. Click the button when
          you&apos;re ready.
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-4">
        {current && (
          <button
            onClick={() => setCurrent(null)}
            className="rounded-full bg-white text-black text-base font-bold px-6 py-5 shadow-[0_8px_0_rgba(0,0,0,0.35)] hover:shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:translate-y-1 active:translate-y-2 active:shadow-none transition-all duration-150"
          >
            ← Back
          </button>
        )}
        <button
          onClick={handleClick}
          className="rounded-full bg-black text-white text-xl font-bold px-10 py-5 shadow-[0_8px_0_rgba(0,0,0,0.35)] hover:shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:translate-y-1 active:translate-y-2 active:shadow-none transition-all duration-150"
        >
          Give me a question
        </button>
      </div>

      <div className="w-full max-w-xl mt-12 min-h-[220px] flex items-center justify-center">
        {current && (
          <div
            key={animKey}
            className="w-full bg-white rounded-3xl shadow-2xl px-8 py-8 flex flex-col gap-4 animate-card-in border-4 border-black"
          >
            <span className="self-start rounded-full bg-orange-500 text-white text-xs font-bold uppercase tracking-wide px-3 py-1">
              {CATEGORY_LABELS[current.category] ?? current.category}
            </span>
            <p className="text-2xl font-bold text-zinc-900 leading-snug text-left">
              {current.question}
            </p>
            <p className="text-base font-medium text-zinc-600 text-left border-t-2 border-zinc-100 pt-4">
              💡 {current.tip}
            </p>
          </div>
        )}
      </div>

      {flying && (
        <div key={flyKey} className="fly-icon" aria-hidden="true">
          🌈
        </div>
      )}

      <a
        href="https://buildbeautifully.lovable.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 z-50 text-[11px] opacity-70 hover:opacity-100 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-md no-underline text-current transition-opacity"
      >
        Learn how to build sites and apps like this with{" "}
        <span className="underline">Build Beautifully</span>
      </a>

      <style jsx global>{`
        @keyframes card-in {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-card-in {
          animation: card-in 0.4s ease-out;
        }
        @keyframes fly-across {
          0% {
            opacity: 0;
            transform: translate(-10vw, 10vh) scale(0.5);
          }
          15% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(110vw, -110vh) scale(1.8);
          }
        }
        .fly-icon {
          position: fixed;
          left: 0;
          bottom: 0;
          font-size: 4rem;
          z-index: 100;
          pointer-events: none;
          animation: fly-across 0.8s ease-in forwards;
        }
      `}</style>
    </div>
  );
}
