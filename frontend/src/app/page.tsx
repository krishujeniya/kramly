"use client";

import { useState } from "react";

const GEMINI_BASE_URL = "https://gemini.google.com/app";
const SKILL_RAW_URL =
  "https://raw.githubusercontent.com/krishujeniya/kramly/main/docs/SKILL.md";

const ADD_SKILL_PROMPT = `Create and save a new skill named "kramly" using the instructions from ${SKILL_RAW_URL} so I can use it anytime for GTU exam prep.`;

export default function HomePage() {
  const [subject, setSubject] = useState("");

  async function launchGemini(prompt: string) {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Clipboard write may be blocked in restricted contexts
    }

    const params = new URLSearchParams({
      "android-min-version": "301356232",
      "ios-min-version": "322.0",
      is_sa: "1",
      q: prompt,
    });
    const url = `${GEMINI_BASE_URL}?${params.toString()}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = url;
    }
  }

  function handleRunKramly(e: React.FormEvent) {
    e.preventDefault();
    const code = subject.trim() || "3171003";
    void launchGemini(`Use kramly for ${code}.`);
  }

  function handleAddSkill() {
    void launchGemini(ADD_SKILL_PROMPT);
  }

  return (
    <>
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/logo.svg"
              alt="Kramly logo"
              width={24}
              height={24}
              className="w-6 h-6"
            />
            <span className="font-bold text-slate-900 text-base tracking-tight">
              Kramly
            </span>
          </div>
          <span className="text-xs text-slate-500">By Krish Ujeniya</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-12">
        <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            GTU Exam Prep in 1 Click
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Enter your GTU subject code and launch Kramly directly in Gemini.
          </p>

          <form onSubmit={handleRunKramly} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="subjectInput"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                GTU Subject Code
              </label>
              <input
                id="subjectInput"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. 3171003 or BE03000021"
                autoComplete="off"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 py-3 px-5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm sm:text-base transition touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                Run Kramly in Gemini
              </button>
              <button
                type="button"
                onClick={handleAddSkill}
                className="py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm sm:text-base transition touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                Add Kramly Skill
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-slate-500">
        Kramly · By Krish Ujeniya
      </footer>
    </>
  );
}
