<p align="left">
  <img src="assets/logo.svg" alt="Kramly Logo" width="48" height="48" />
</p>

# Kramly

**By Krish Ujeniya (`krishujeniya`)** · **https://kramly.pages.dev**

Kramly is a 1-click GTU (Gujarat Technological University) smart exam-prep skill and web launcher. Enter any GTU subject code—legacy 7-digit (e.g. `3171003`) or NEP alphanumeric (e.g. `BE03000021`)—and launch Kramly directly in Gemini.

## What Kramly Does

- **Syllabus & Reference Alignment:** Fetches the official GTU syllabus, unit weightage, Reference Books, and List of Experiments.
- **PYQ Mapping & Ranking:** Collects the last 8 GTU exam papers (or uploaded PDFs), removes duplicates, and ranks 100% of questions unit-by-unit from most repeated to 1-time in `PYQ_List.md`.
- **Per-Unit 7-Mark HTML Study Notes:** Generates self-contained, offline HTML study notes for every unit with Python-verified numericals, textbook math equations, comparison tables, and inline SVG diagrams.
- **Extra Revision Modes:** Supports All-Unit Theory-Only HTML, 2-Page Formula Cheat Sheets, 70-Mark Mock Papers, Practical Viva Q&A, and simple Hindi/Gujarati explanations.

## Project Structure

- [`frontend/`](frontend/) — Next.js App Router static web launcher deployed on Cloudflare Pages (`https://kramly.pages.dev`).
- [`docs/SKILL.md`](docs/SKILL.md) — Kramly GTU exam-prep skill definition.
- [`extension/`](extension/) — Optional Chrome/Edge Manifest V3 extension that auto-pastes `?q=` into Gemini.
- [`assets/`](assets/) — Brand logo (`logo.svg`).
