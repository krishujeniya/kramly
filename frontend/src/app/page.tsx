"use client";

import { useEffect, useMemo, useState } from "react";

type UiLang = "en" | "hi";
type ActiveTab = "run" | "setup";
type StudyMode = "full" | "theory" | "formula" | "mock";
type ExplainLang = "en" | "hi" | "gu";

const SKILL_SETUP_PROMPT = `Create a new skill named "kramly" (By Krish Ujeniya) and save it for me.

Skill purpose:
When I invoke Kramly with any GTU (Gujarat Technological University) subject code (legacy 7-digit like 3171003 or new NEP alphanumeric like BE03000021), subject name, or uploaded GTU question paper and syllabus PDFs, run this complete student exam-prep workflow:

1. Identify Subject, Official Syllabus & Reference Books:
- If I upload a syllabus PDF, extract unit titles, marks weightage, Reference Books (#1-#2), and List of Experiments.
- Otherwise, confirm the exact GTU subject code and fetch the official GTU syllabus PDF (https://s3-ap-southeast-1.amazonaws.com/gtusitecirculars/Syallbus/<subject_code>.pdf or https://syllabus.gtu.ac.in/).
- Align notation and definitions with the official syllabus Reference Books.

2. Collect Past Papers (Last 8 Papers or Uploaded PDFs):
- If I attach PDFs, extract all questions (Q.1 to Q.5, including OR options and marks) and skip duplicate copy files.
- Otherwise, check https://gturanker.org/papers/subject/<subject_code>/, https://www.gtu.ac.in/student-corner/examination/question-paper-repository, and https://gtupapers.in/all-papers for the last 8 papers. Never invent missing papers.

3. Map, Rank & Export PYQ_List.md:
- Map 100% of questions to their matching syllabus unit and rank from most repeated down to 1-time occurred with marks and session tags (e.g., 7M - S2025, W2024).
- Export as PYQ_List.md with clickable links to syllabus and official PDFs, credited as "Kramly · By Krish Ujeniya".

4. Generate Verified Per-Unit 7-Mark HTML Study Notes (Every Unit):
- Generate one self-contained, 100% offline HTML file for each unit (<subject_code>-unit-<N>-notes.html) in clean 2-unit batches so later units keep full 7-mark quality.
- Verify every numerical calculation with Python before writing HTML.
- Write in simple, clear English (or simple Hindi/Gujarati if requested, keeping exact English exam terms) with bold key terms, comparison tables, 5-step numericals, native textbook math equations, inline SVG diagrams, print-to-PDF support, and "Kramly · By Krish Ujeniya" credit.

5. Optional Modes (when requested):
- All-Unit Theory-Only HTML, 2-Page Formula Cheat Sheet, Predicted 70-Mark Mock Paper + Marking Scheme, and Practical Viva & 3-Mark Rapid-Fire Sheet.

6. Final Check:
- Before showing any file, verify completeness, math accuracy, offline HTML safety, and keep all output clean and student-friendly.

Save this skill as "kramly" so I can trigger it anytime.`;

const QUICK_SAMPLES = [
  { code: "3171003", label: "3171003 (DSP)" },
  { code: "BE03000021", label: "BE03000021 (DE - NEP)" },
  { code: "3171108", label: "3171108 (IoT)" },
  { code: "3150710", label: "3150710 (CN)" },
];

const COPY = {
  en: {
    badge: "GTU Smart Exam Prep · Works with Gemini Tasks (Neon & Hydrogen)",
    title: "1-Click Copy & Launch Kramly in Gemini",
    sub: "Enter any GTU subject code, click once to copy your ready-made prompt, and open Gemini directly. Select Neon (AI Pro/Ultra) or Hydrogen (Free), paste, and hit Send.",
    tabRun: "1. Run Kramly (Study Now)",
    tabSetup: "2. First-Time Setup (Add Skill)",
    lblSubject: "GTU Subject Code or Subject Name",
    lblQuick: "Quick try:",
    lblMode: "Select Study Mode",
    modes: {
      full: {
        title: "Full PYQ List + All Unit HTML Notes",
        desc: "Ranked PYQ_List.md + verified 7-mark notes",
      },
      theory: {
        title: "All-Unit Theory-Only Sheet",
        desc: "Night-before revision: proofs & tables only",
      },
      formula: {
        title: "2-Page Formula Cheat Sheet",
        desc: "All formulas, properties & conditions",
      },
      mock: {
        title: "70-Mark Mock Paper + Viva Q&A",
        desc: "Predicted GTU paper + practical viva prep",
      },
    },
    lblExplain: "Explanation Language",
    lblUploaded: "I will attach my own PDFs in Gemini",
    lblPreview: "Generated Prompt Preview",
    btnLaunch: "Copy Prompt & Open Gemini",
    btnCopyOnly: "Copy Only",
    step1: "Click Copy Prompt & Open Gemini above.",
    step2: "Select Neon (AI Pro/Ultra) or Hydrogen (Free) in Tasks.",
    step3: "Press Ctrl+V / Paste and hit Send.",
    setupTitle: "One-Time Setup: Add Kramly to Your Gemini",
    setupSub:
      "New to Kramly? Click the button below once, paste into a new Gemini chat, and press Send. Gemini will save kramly permanently so you only ever need to type a subject code next time.",
    setupBtn: "Copy Setup Prompt & Open Gemini",
    toastCopied: "Copied to clipboard!",
    toastLaunched: "Copied! Paste (Ctrl+V) in Gemini and press Send.",
    clearSubject: "Clear subject",
  },
  hi: {
    badge:
      "GTU स्मार्ट एग्जाम प्रेप · Gemini Tasks (Neon & Hydrogen) के साथ काम करता है",
    title: "1-Click में कॉपी करें और Gemini में Kramly खोलें",
    sub: "कोई भी GTU विषय कोड लिखें, एक क्लिक में प्रॉम्प्ट कॉपी करें और सीधे Gemini खोलें। Neon (AI Pro/Ultra) या Hydrogen (Free) चुनें, पेस्ट करें और Send दबाएं।",
    tabRun: "1. Kramly चलाएं (अभी पढ़ें)",
    tabSetup: "2. पहली बार सेटअप (Skill जोड़ें)",
    lblSubject: "GTU विषय कोड या विषय का नाम",
    lblQuick: "जल्दी चुनें:",
    lblMode: "स्टडी मोड चुनें",
    modes: {
      full: {
        title: "पूरा PYQ लिस्ट + सभी यूनिट HTML नोट्स",
        desc: "रैंक्ड PYQ_List.md + वेरिफाइड 7-मार्क नोट्स",
      },
      theory: {
        title: "सभी यूनिट थ्योरी-ओनली शीट",
        desc: "परीक्षा से एक रात पहले: केवल थ्योरी और टेबल्स",
      },
      formula: {
        title: "2-पेज फॉर्मूला चीट शीट",
        desc: "सभी फॉर्मूले, प्रॉपर्टीज और कंडीशंस",
      },
      mock: {
        title: "70-मार्क मॉक पेपर + वाइवा Q&A",
        desc: "संभावित GTU पेपर + प्रैक्टिकल वाइवा तैयारी",
      },
    },
    lblExplain: "समझाने की भाषा",
    lblUploaded: "मैं Gemini में अपनी खुद की PDFs अटैच करूंगा",
    lblPreview: "जनरेट किया गया प्रॉम्प्ट",
    btnLaunch: "प्रॉम्प्ट कॉपी करें और Gemini खोलें",
    btnCopyOnly: "केवल कॉपी करें",
    step1: "ऊपर 'प्रॉम्प्ट कॉपी करें और Gemini खोलें' पर क्लिक करें।",
    step2: "Tasks में Neon (AI Pro/Ultra) या Hydrogen (Free) चुनें।",
    step3: "Ctrl+V / Paste दबाएं और Send करें।",
    setupTitle: "एक बार का सेटअप: अपने Gemini में Kramly जोड़ें",
    setupSub:
      "पहली बार इस्तेमाल कर रहे हैं? नीचे बटन पर क्लिक करें, नई Gemini चैट में पेस्ट करें और Send दबाएं। Gemini इसे हमेशा के लिए सेव कर लेगा।",
    setupBtn: "सेटअप प्रॉम्प्ट कॉपी करें और Gemini खोलें",
    toastCopied: "क्लिपबोर्ड पर कॉपी हो गया!",
    toastLaunched: "कॉपी हो गया! Gemini में Paste (Ctrl+V) करें और Send दबाएं।",
    clearSubject: "विषय साफ करें",
  },
} as const;

export default function HomePage() {
  const [uiLang, setUiLang] = useState<UiLang>("en");
  const [activeTab, setActiveTab] = useState<ActiveTab>("run");
  const [subject, setSubject] = useState("3171003");
  const [mode, setMode] = useState<StudyMode>("full");
  const [explainLang, setExplainLang] = useState<ExplainLang>("en");
  const [useUploaded, setUseUploaded] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedUi = localStorage.getItem("kramly_ui_lang");
      if (savedUi === "en" || savedUi === "hi") setUiLang(savedUi);
      const savedExplain = localStorage.getItem("kramly_explain_lang");
      if (savedExplain === "en" || savedExplain === "hi" || savedExplain === "gu") {
        setExplainLang(savedExplain);
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  function handleUiLang(lang: UiLang) {
    setUiLang(lang);
    try {
      localStorage.setItem("kramly_ui_lang", lang);
    } catch {
      // Ignore
    }
  }

  function handleExplainLang(lang: ExplainLang) {
    setExplainLang(lang);
    try {
      localStorage.setItem("kramly_explain_lang", lang);
    } catch {
      // Ignore
    }
  }

  const t = COPY[uiLang];

  const generatedPrompt = useMemo(() => {
    const cleanSubject = subject.trim() || "3171003";
    const base = useUploaded
      ? `Use kramly on these uploaded PDFs for ${cleanSubject}`
      : `Use kramly for ${cleanSubject}`;

    const modeSuffix: Record<StudyMode, string> = {
      full: "",
      theory: " — generate all-unit theory-only HTML",
      formula: " — give 2-page formula & properties cheat sheet",
      mock: " — generate predicted 70-mark mock paper + practical viva Q&A",
    };

    const langSuffix: Record<ExplainLang, string> = {
      en: "",
      hi: " in simple Hindi (keeping exact English exam terms)",
      gu: " in simple Gujarati (keeping exact English exam terms)",
    };

    return `${base}${modeSuffix[mode]}${langSuffix[explainLang]}.`;
  }, [subject, mode, explainLang, useUploaded]);

  async function copyText(text: string, openGemini: boolean) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
    setToast(openGemini ? t.toastLaunched : t.toastCopied);
    setTimeout(() => setToast(null), 3200);
    if (openGemini) {
      window.open(
        "https://gemini.google.com/app",
        "_blank",
        "noopener,noreferrer"
      );
    }
  }

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center font-extrabold text-lg tracking-tight shadow-sm"
            >
              K
            </div>
            <div>
              <div className="font-bold text-slate-900 leading-tight text-base">
                Kramly
              </div>
              <div className="text-xs text-slate-500 leading-tight">
                By Krish Ujeniya
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Interface language">
            <button
              type="button"
              aria-pressed={uiLang === "en"}
              onClick={() => handleUiLang("en")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
                uiLang === "en"
                  ? "bg-teal-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              aria-pressed={uiLang === "hi"}
              onClick={() => handleUiLang("hi")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
                uiLang === "hi"
                  ? "bg-teal-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="mb-7">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200 mb-3">
            {t.badge}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
            {t.sub}
          </p>
        </div>

        <div
          className="grid grid-cols-2 bg-slate-200/70 p-1 rounded-xl mb-6"
          role="tablist"
          aria-label="Kramly modes"
        >
          <button
            id="tab-run"
            type="button"
            role="tab"
            aria-selected={activeTab === "run"}
            aria-controls="panel-run"
            onClick={() => setActiveTab("run")}
            className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              activeTab === "run"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.tabRun}
          </button>
          <button
            id="tab-setup"
            type="button"
            role="tab"
            aria-selected={activeTab === "setup"}
            aria-controls="panel-setup"
            onClick={() => setActiveTab("setup")}
            className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              activeTab === "setup"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.tabSetup}
          </button>
        </div>

        {activeTab === "run" ? (
          <section
            id="panel-run"
            role="tabpanel"
            aria-labelledby="tab-run"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6"
          >
            <div>
              <label
                htmlFor="subjectInput"
                className="block text-sm font-semibold text-slate-800 mb-2"
              >
                {t.lblSubject}
              </label>
              <div className="relative">
                <input
                  id="subjectInput"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. 3171003 or BE03000021 or IoT ECE Sem 7"
                  className="w-full px-4 py-3 pr-16 rounded-xl border border-slate-300 text-slate-900 text-base font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                />
                {subject.length > 0 && (
                  <button
                    type="button"
                    aria-label={t.clearSubject}
                    onClick={() => setSubject("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-800 rounded-md hover:bg-slate-100 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span className="text-xs font-medium text-slate-500">
                  {t.lblQuick}
                </span>
                {QUICK_SAMPLES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setSubject(item.code)}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-slate-700 border border-slate-200 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div
                id="mode-group-label"
                className="text-sm font-semibold text-slate-800 mb-2"
              >
                {t.lblMode}
              </div>
              <div
                role="radiogroup"
                aria-labelledby="mode-group-label"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {(Object.keys(t.modes) as StudyMode[]).map((key) => {
                  const selected = mode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setMode(key)}
                      className={`text-left p-3.5 rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                        selected
                          ? "border-2 border-teal-700 bg-teal-50/70"
                          : "border border-slate-200 hover:border-slate-300 bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {t.modes[key].title}
                        </span>
                        {selected && (
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-teal-700 shrink-0"
                          />
                        )}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {t.modes[key].desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="explainLang"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  {t.lblExplain}
                </label>
                <select
                  id="explainLang"
                  value={explainLang}
                  onChange={(e) =>
                    handleExplainLang(e.target.value as ExplainLang)
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="en">Simple English (Exam Standard)</option>
                  <option value="hi">Simple Hindi + English Exam Terms</option>
                  <option value="gu">
                    Simple Gujarati + English Exam Terms
                  </option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2.5 p-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 cursor-pointer select-none hover:bg-slate-100/80 transition">
                  <input
                    type="checkbox"
                    checked={useUploaded}
                    onChange={(e) => setUseUploaded(e.target.checked)}
                    className="w-4 h-4 accent-teal-700 rounded focus-visible:ring-2 focus-visible:ring-teal-600"
                  />
                  <span className="text-xs sm:text-sm font-medium text-slate-700">
                    {t.lblUploaded}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="promptPreview"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {t.lblPreview}
                </label>
                <span className="text-xs text-slate-500">
                  {generatedPrompt.length} chars
                </span>
              </div>
              <textarea
                id="promptPreview"
                readOnly
                rows={3}
                value={generatedPrompt}
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-600 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => copyText(generatedPrompt, true)}
                className="flex-1 py-3.5 px-5 rounded-xl bg-teal-700 hover:bg-teal-800 active:scale-[0.99] text-white font-semibold text-sm sm:text-base shadow-sm transition flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <span>{t.btnLaunch}</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <button
                type="button"
                onClick={() => copyText(generatedPrompt, false)}
                className="py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                {t.btnCopyOnly}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center shrink-0"
                >
                  1
                </span>
                <span>{t.step1}</span>
              </div>
              <div className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center shrink-0"
                >
                  2
                </span>
                <span>{t.step2}</span>
              </div>
              <div className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center shrink-0"
                >
                  3
                </span>
                <span>{t.step3}</span>
              </div>
            </div>
          </section>
        ) : (
          <section
            id="panel-setup"
            role="tabpanel"
            aria-labelledby="tab-setup"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-5"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {t.setupTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{t.setupSub}</p>
            </div>

            <div>
              <label htmlFor="setupPrompt" className="sr-only">
                {t.setupTitle}
              </label>
              <textarea
                id="setupPrompt"
                readOnly
                rows={12}
                value={SKILL_SETUP_PROMPT}
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-600 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => copyText(SKILL_SETUP_PROMPT, true)}
                className="flex-1 py-3.5 px-5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm sm:text-base shadow-sm transition flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <span>{t.setupBtn}</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <button
                type="button"
                onClick={() => copyText(SKILL_SETUP_PROMPT, false)}
                className="py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                {t.btnCopyOnly}
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        Kramly · By Krish Ujeniya · Built for GTU Students
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-enter fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium shadow-lg"
        >
          {toast}
        </div>
      )}
    </>
  );
}
