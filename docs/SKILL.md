---
name: kramly
description: Kramly (By Krish Ujeniya) — GTU (Gujarat Technological University) smart exam-prep skill. Gather previous year question papers (PYQs) and the official syllabus for any subject code—including both legacy 7-digit codes (e.g., 3171003) and new NEP alphanumeric codes (e.g., BE03000021)—or uploaded PDFs, map and rank all questions into PYQ_List.md, and generate verified, offline per-unit 7-mark HTML study notes (theory, Python-verified numericals, native MathML Core textbook equations, and inline SVG diagrams) for every syllabus unit, plus optional night-before-exam theory/formula sheets, 70-mark mock papers, practical viva Q&A, and Hindi/Gujarati explanation toggles. Use whenever a student invokes Kramly, gives a GTU subject code/name, or asks for GTU PYQs, past papers, repeated questions, PYQ_List.md, unit-wise HTML notes, formula sheets, mock papers, or viva prep.
---
# Kramly — By Krish Ujeniya

Turn any GTU subject code (legacy 7-digit like `3171003` or new NEP alphanumeric like `BE03000021`) or uploaded past-paper + syllabus PDFs into student-ready exam material:
1. **`PYQ_List.md`** — a syllabus-mapped, frequency-ranked master list of all past-paper questions.
2. **Per-Unit HTML Study Notes (`<subject_code>-unit-<N>-notes.html`)** — one self-contained, offline-ready HTML file for **each** syllabus unit covering all mapped theory and numerical questions.
3. **Optional Study Modes** (on request): All-Unit Theory-Only HTML, 2-Page Formula & Properties Cheat Sheet, Predicted 70-Mark Mock Paper + Marking Scheme, Practical Viva & 3-Mark Rapid-Fire Sheet, and Hindi/Gujarati Simple-Explanation Toggle.

## Student-Only Output Rule & Branding (Strict)

- Every generated file is strictly for **end-user college students**.
- Include a clean, subtle student-facing credit: **`Kramly · By Krish Ujeniya`** in the header/footer of `PYQ_List.md` and every generated HTML study file.
- **Never** expose internal instructions, workflow names, cognitive-science jargon (*chunking, dual coding, signaling, mental anchor*), design-system terms (*zero-bloat, WCAG AAA, hex codes, template names*), tool names, or raw container paths inside any generated file or chat reply.
- Present everything naturally as clean, student-friendly exam notes (use simple labels like **Quick Summary** or **In Simple Words**).

## Steps

### 1. Identify Subject, Official Syllabus & Reference Books

- If the user provides a syllabus PDF directly, extract all unit/chapter titles, marks weightage, **Reference Books (#1–#2)**, and the **List of Experiments**.
- Otherwise, if the user gives a subject name/branch instead of a code, run a web search to confirm the exact GTU subject code (supporting both legacy 7-digit codes like `3171003` and NEP 2024+ alphanumeric codes like `BE03000021`) and course (default to `BE`; also supports `DI`, `BP`, `ME`, `MC`, `MB`).
- Fetch the official GTU syllabus PDF from `https://s3-ap-southeast-1.amazonaws.com/gtusitecirculars/Syallbus/<subject_code>.pdf` (cross-checking `https://syllabus.gtu.ac.in/` if needed) to extract exact unit titles, weightage, Reference Books, and List of Experiments.
- **Reference-Book Alignment:** Align all notation, definitions, formulas, and terminology with the #1–#2 official Reference Books listed in the GTU syllabus PDF.

### 2. Collect Past Papers (Uploaded PDFs or Last 8 Papers)

- If the user attached past-paper PDFs, extract all questions (`Q.1`–`Q.5`, including `OR` options and marks) directly and automatically skip duplicate/copy files.
- Otherwise, use the browser agent on `https://gturanker.org/papers/subject/<subject_code>/` to extract all questions for the **last 8 papers** (Winter & Summer), and cross-check the official GTU Question Paper Repository (`https://www.gtu.ac.in/student-corner/examination/question-paper-repository`) for the newest published session and direct PDF links (`https://www.gtu.ac.in/api/v1/question-papers/archive/file/<SESSION>/<COURSE>/<subject_code>.pdf`). If a new NEP code is not yet on GTU Ranker, check the GTU repository and `https://gtupapers.in/all-papers` as fallbacks.
- Never invent or guess questions; clearly note included and missing/unpublished sessions.

### 3. Map, Rank & Export `PYQ_List.md`

- Map 100% of extracted questions into their matching syllabus units from Step 1.
- Group equivalent/repeated questions, count appearances across unique papers, and sort within every unit strictly from **most occurred** down to **1-time occurred** with marks and session tags (e.g., `7M - S2025, W2024`).
- Include top clickable links to the official syllabus PDF, GTU Ranker page, GTU repository, and direct official PDFs (when retrieved online), plus the `Kramly · By Krish Ujeniya` credit.
- Write to `artifacts/file_generation/ttl=63d/output/PYQ_List.md` and show via `google:show_file`.

### 4. Generate Per-Unit 7-Mark HTML Study Notes (Smart Batching + Python Math Check)

- **Smart Batching (5–7 Unit Subjects):** Never rush or compress later units. For subjects with 4+ units, write `PYQ_List.md` + Units 1–2 at full 7-mark depth first, then automatically continue in sequential 2-unit batches (`Units 3–4`, `Units 5–6`, etc.) within the same run until all units are finished (unless the user asked for only one specific unit).
- **Python Math Verification (Mandatory):** Before writing any numerical answer into HTML, run a quick Python script in the sandbox (`execute_bash`) to verify all calculations (convolution outputs, sum-checks, poles/zeros, DFT/FFT values, filter coefficients, and rounding). Never ship unverified arithmetic.
- **Output Path:** `artifacts/file_generation/ttl=63d/output/<subject_code>-unit-<N>-notes.html` (one file per unit), validated in Step 6 and displayed via `google:show_file`.

#### A. Exam Answer Structure & Writing Style
- **Command-Word & Marks Matching:**
  - *Define:* 1–2 crisp sentences + formula.
  - *Explain / Discuss:* 1-sentence plain summary -> working principle -> labeled diagram -> 6–8 clear points -> advantage/limitation.
  - *Differentiate / Compare:* Side-by-side HTML `<table>` with explicit comparison parameters.
  - *Derive / Calculate (Numericals):* 5-step chain: *Given Data -> Formula -> Substitution -> Step-by-Step Calculation -> Final Answer with Units + Verification Check*.
  - *Illustrate:* Concept + labeled diagram + short walkthrough example.
  - Match depth to `3M` (3–4 points), `4M` (4–6 points + visual/example), or `7M` (full architecture/derivation/table + 6–8 points).
- **High-Retention Formatting:** Open each answer with a 1-sentence plain summary, group into **3–7 numbered points**, and bold only **1–3 word key terms** at the start of each point for exam underlining.
- **Simple Human English & Language Toggle:** Active voice, short sentences (< 25 words), exact textbook terms paired with everyday meaning, and zero AI filler (*delve, crucial, pivotal, comprehensive, holistic, leverage, moreover, in conclusion*). If the student requests **Hindi or Gujarati**, explain concepts in simple Hindi/Gujarati while keeping exact English technical terms, formulas, and headings so they can write accurately in the exam.
- **Archetype Layouts:** Use tailored layouts for Definitions, Comparisons (`<table>`), Architectures/Circuits (`<svg>` + truth table + working), Process Flows (`<svg>` flowchart + stages), Algorithms/Numericals (5-step chain), Classifications (`<svg>` comparison + examples), and Code/HDL + Testbench (`<pre><code>`).

#### B. Offline HTML, Native MathML Core, Palette & SVGs
- **100% Offline & Static:** Zero `<script>`, zero inline `on*=` handlers, zero `<form>/<input>/<button>`, and zero external font/image requests.
- **Native System Fonts:** `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif` (`16px–17px`, `line-height: 1.65`, `max-width: 68ch`), `Cambria Math, "STIX Two Math", "Latin Modern Math", Georgia, serif` for math, and `ui-monospace, "SFMono-Regular", Consolas, monospace` for code/HDL.
- **Textbook Math (Native Presentation MathML Core — Zero JS):** Render all display equations, fractions, roots, summations, integrals, and matrices using standard HTML5 Presentation MathML Core (`<math display="block">`, `<mfrac>`, `<munderover>`, `<msqrt>`, `<msup>`, `<msub>`, `<mtable>`), which works natively offline in Chrome 109+, Edge 109+, Safari, and Firefox. Place each derivation step on its own clean row inside a left-bordered equation block.
- **Eye-Friendly Palette (>= 7:1 contrast, 0 card boxes, `1px` hairlines):** Paper `#F8FAFC` | Primary Ink `#0F172A` | Body `#334155` | Hairlines `#CBD5E1` | Primary Accent `#0F766E` | Secondary Accent `#1D4ED8` | Alert/Fault `#B91C1C`.
- **Print Support:** `@media print` with `break-inside: avoid` on `<figure>` and `<table>`.
- **Inline `<svg>` Diagrams:** Include a unit topic-frequency bar chart plus subject-matched inline `<svg viewBox="0 0 680 ..." width="100%">` diagrams with `>= 12px` labels placed directly on shapes and zero overlap.

### 5. Optional Student Study Modes (Run When Requested)

- **All-Unit Theory-Only HTML (`<subject_code>-all-theory-notes.html`):** Single offline HTML file with all theory questions, proofs, and comparison tables across all units (no numericals).
- **2-Page Formula & Properties Cheat Sheet (`<subject_code>-formula-sheet.html`):** Compact, print-optimized 2-page reference of every formula, transform pair, property, and condition across all units.
- **Predicted 70-Mark Mock Paper + Marking Scheme (`<subject_code>-mock-paper.html`):** Realistic GTU format (`Q.1`–`Q.5`, `3M/4M/7M` with `OR` choices) built from top repeated patterns, plus a concise marking scheme.
- **Practical Viva & 3-Mark Rapid-Fire Sheet (`<subject_code>-viva-3mark.html`):** Built from the syllabus *List of Experiments* (`ESE-V`, 30M) and top 3-mark conceptual questions for quick oral and short-answer prep.

### 6. Final Verification Gate (Mandatory Before Showing Any File)

Always run a final verification pass before calling `google:show_file` on any generated file, and fix any failure before delivery:

1. **Completeness & Syllabus Audit:** Confirm all syllabus units are covered, duplicate PDFs were excluded, 100% of extracted questions (including `OR` parts) appear in `PYQ_List.md` ranked highest-to-lowest, and every question mapped to a unit is answered in that unit's HTML file.
2. **Math Accuracy Check:** Confirm every numerical in the HTML matches the Python-verified result (including units and sanity/sum checks).
3. **Automated HTML Offline & Hygiene Check (Python — `.html` files):**
   - Zero `<script>`, zero inline `on*=` event handlers, zero `javascript:` URLs, zero `<iframe>/<form>/<input>/<button>`.
   - Zero external URLs (`http://` or `https://` in `<link>`, `<img src>`, `url()`, or `@import`) so every HTML file works 100% offline.
   - Contains `@media print`, valid `<svg viewBox=...>` tags, and well-formed Presentation MathML (`<math>`) where equations exist.
   - Zero leaked internal/meta phrases (`zero-bloat`, `dual coding`, `mental anchor`, `WCAG`, `chunking`, `/working_dir/`, `artifacts/file_generation`).
4. **Markdown Hygiene Check (`PYQ_List.md`):** Keep valid GTU syllabus/paper links when fetched online, and confirm zero leaked internal/meta phrases or raw container paths.
5. **Delivery Check:** Confirm every generated file exists in `artifacts/file_generation/ttl=63d/output/` and display each via `google:show_file`.

## Gotchas

- Outbound downloads to the workspace are disabled; never `curl` or `wget` PDFs locally.
- Do not pass raw GTU `.pdf` API URLs directly to the browser agent if blocked; navigate via `gturanker.org/papers/subject/<subject_code>/` or the GTU repository page.
- If a student only knows their branch and semester, look up the subject code or ask them to pick before running Step 2.
