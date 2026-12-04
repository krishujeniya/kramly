<p align="left">
  <img src="assets/logo.svg" alt="Kramly Logo" width="48" height="48" />
</p>

# Kramly (`kramly`) — Complete Step-by-Step Student Guide

**By Krish Ujeniya** · For Any GTU College Student (English & Hindi)

- **Web Launcher:** [`frontend/index.html`](frontend/index.html)
- **Skill Definition:** [`docs/SKILL.md`](docs/SKILL.md)

---

## Language Index

- [Part 1: English Guide](#part-1-english-guide)
- [Part 2: Hindi Guide / हिंदी गाइड](#part-2-hindi-guide--हद-गइड)

---

## Part 1: English Guide

### 1. What is Kramly?

Kramly (`kramly`), created by Krish Ujeniya, is a smart exam-prep skill inside Gemini made for GTU (Gujarat Technological University) students. No coding or technical knowledge is needed.

When you type any GTU subject code (legacy 7-digit like `3171003` or new NEP alphanumeric like `BE03000021`) or upload your past-paper and syllabus PDFs, Kramly automatically:

1. Finds your official GTU syllabus, unit list, Reference Books, and Lab Experiments.
2. Collects the last 8 GTU exam papers (Winter & Summer) from GTU Ranker, the official GTU website, or your uploaded PDFs (skipping duplicates).
3. Ranks 100% of questions unit-by-unit from **MOST REPEATED** to **1-TIME**.
4. Delivers ready-to-study files:
   - `PYQ_List.md` — Ranked unit-wise question list with marks & paper tags.
   - **Unit HTML Notes** — One clean, offline HTML study page for **each** unit with 7-mark theory answers, verified step-by-step numericals, textbook-style math equations, comparison tables, and clear diagrams.
5. **Optional Study Modes** (just ask):
   - All-Unit Theory-Only HTML (night-before revision)
   - 2-Page Formula & Properties Cheat Sheet
   - Predicted 70-Mark Mock Paper + Marking Scheme
   - Practical Viva & 3-Mark Rapid-Fire Sheet
   - Simple Hindi or Gujarati explanations (keeping exact English terms)

### 2. How to Add `kramly` to Your Gemini (One-Time Setup)

You only need to do this **once**.

1. Open Gemini on your phone or computer: https://gemini.google.com
2. Start a new chat.
3. Copy the entire text below, paste it into Gemini, and press **Send**:

```text
Create a new skill named "kramly" (By Krish Ujeniya) and save it for me.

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

Save this skill as "kramly" so I can trigger it anytime.
```

4. Gemini will save the skill and confirm that `kramly` is active.

### 3. How to Use Kramly for Any Subject

Once saved, open any new chat and type:

- **Full PYQ List + All Unit HTML Notes:**
  - `Use kramly for 3171003`
  - `Run kramly for BE03000021`
  - `Use kramly for BE ECE Sem 7 IoT` (if you don't know the code)
- **Using Your Uploaded PDFs:**
  - Attach your past-paper + syllabus PDFs in chat and type: `Use kramly on these uploaded PDFs`
- **Special Revision Modes:**
  - `Use kramly for 3171003 and give 2-page formula sheet`
  - `Use kramly for 3171003 all-unit theory only`
  - `Use kramly for 3171003 70-mark mock paper and viva prep`
  - `Use kramly for 3171003 in simple Hindi` (or `in simple Gujarati`)

### 4. Opening HTML Notes, Saving as PDF & Downloading Official Papers

- Unit HTML notes open **100% offline** in Chrome, Safari, or Edge.
- **To save as PDF:** Open the HTML file in your browser → press `Ctrl+P` (on phone: **Share → Print**) → choose **Save as PDF**.
- **For official paper PDFs:** Click the official links in `PYQ_List.md`.

---

## Part 2: Hindi Guide / हिंदी गाइड

### 1. Kramly क्या है?

Kramly (`kramly`), जिसे **Krish Ujeniya** ने बनाया है, GTU (Gujarat Technological University) के छात्रों के लिए Gemini के अंदर एक स्मार्ट एग्जाम-प्रिपरेशन स्किल है। इसके लिए किसी कोडिंग या तकनीकी ज्ञान की आवश्यकता नहीं है।

जब आप कोई भी GTU विषय कोड (जैसे पुराना 7-अंकों का कोड `3171003` या नया NEP अल्फान्यूमेरिक कोड `BE03000021`) लिखते हैं या अपने पुराने प्रश्नपत्र और सिलेबस की PDF अपलोड करते हैं, तो Kramly अपने आप:

1. आपका आधिकारिक GTU सिलेबस, यूनिट लिस्ट, रेफरेंस बुक्स और लैब एक्सपेरिमेंट्स ढूँढता है।
2. पिछले 8 GTU परीक्षा पेपर (Winter & Summer) एकत्र करता है (डुप्लिकेट हटाकर)।
3. 100% प्रश्नों को यूनिट के अनुसार **सबसे अधिक दोहराए गए (MOST REPEATED)** से **1-बार आए (1-TIME)** तक रैंक करता है।
4. पढ़ने के लिए तैयार फाइलें देता है: `PYQ_List.md` और प्रत्येक यूनिट के लिए ऑफलाइन HTML स्टडी नोट्स।

### 2. Gemini में `kramly` कैसे जोड़ें (एक बार का सेटअप)

1. अपने फोन या कंप्यूटर पर Gemini खोलें: https://gemini.google.com
2. एक नई चैट शुरू करें।
3. ऊपर Part 1 में दिया गया पूरा टेक्स्ट कॉपी करें, Gemini में पेस्ट करें और **Send** दबाएं।
4. Gemini इस स्किल को सेव कर लेगा और बताएगा कि `kramly` एक्टिव हो गया है।

### 3. किसी भी विषय के लिए Kramly का उपयोग कैसे करें?

स्किल सेव होने के बाद, किसी भी नई चैट में लिखें:

- **पूरा PYQ लिस्ट + सभी यूनिट HTML नोट्स:**
  - `Use kramly for 3171003`
  - `Run kramly for BE03000021`
  - `Use kramly for BE ECE Sem 7 IoT` (अगर कोड नहीं पता हो)
- **अपनी PDF फाइलें अपलोड करके:**
  - चैट में अपने पेपर्स + सिलेबस की PDF अटैच करें और लिखें: `Use kramly on these uploaded PDFs`
- **स्पेशल रिवीज़न मोड:**
  - `Use kramly for 3171003 and give 2-page formula sheet`
  - `Use kramly for 3171003 all-unit theory only`
  - `Use kramly for 3171003 70-mark mock paper and viva prep`
  - `Use kramly for 3171003 in simple Hindi` (या `in simple Gujarati`)

### 4. HTML नोट्स खोलना, PDF में सेव करना और असली पेपर्स डाउनलोड करना

- यूनिट HTML नोट्स Chrome, Safari या Edge में **100% ऑफलाइन** (बिना इंटरनेट) खुलते हैं।
- **PDF बनाने के लिए:** ब्राउज़र में HTML खोलें → `Ctrl+P` दबाएं (फोन में **Share → Print** चुनें) → **Save as PDF** चुनें।
- **असली पेपर PDF के लिए:** `PYQ_List.md` में दिए गए आधिकारिक लिंक पर क्लिक करें।

---

*Kramly — By Krish Ujeniya*
