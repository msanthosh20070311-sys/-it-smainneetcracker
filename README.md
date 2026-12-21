# It's Mine NEET Cracker

Personal NEET UG Mentor, Automated 180-Question Weekend Test & PYQ Analytics, Unit Guidance, Spaced-Repetition Flashcards, Revision Notes, and Supabase Cloud Sync.

## Features
- **Daily Command Center:** NEET exam countdown, daily study streak, auto-generated daily checklist, weakest-unit radar, and projected `/720` score history.
- **Personal NEET Teacher:** Step-by-step unit teaching, built-in NCERT concept Q&A + optional **Gemini Live AI Tutor** (`gemini-3.5-flash-lite`) synced with your weak-area context.
- **Automated 180-Q Weekend & PYQ Tests:** Full NEET pattern (**45 Physics + 45 Chemistry + 45 Botany + 45 Zoology = 180 questions**) in `180` minutes, split into sequential subject sections of `45` questions and `45` minutes each; includes `+4 / -1 / 0` marking, mentor feedback, and remediation tasks.
- **Unit Guidance (67 Units):** Complete custom syllabus across Biology (Class XI & XII), Physics (22 chapters), and Chemistry (I–XIII) with formulas, NCERT focus, and `-1` mark traps.
- **Notes & Revision:** Create, edit, auto-save, search, and organize notes by subject and chapter.
- **Flashcards:** Create, edit, shuffle, navigate, flip, and rate cards as known or difficult; due dates, review history, and progress are saved in SQLite.
- **AI Flashcards:** Generate editable flashcard drafts from a saved note with Gemini, or use the built-in generator without a key. Note text is sent to Gemini only when you choose to generate cards and a Gemini key is configured.
- **Dual Database Persistence:** Zero-config local SQLite (`node:sqlite`) + optional **Supabase Postgres** real-time cloud sync ([supabase/schema.sql](supabase/schema.sql)).

## Quick Start
```bash
npm install
npm run seed
npm start
```
Open `http://localhost:3456`.

### Vercel Storage
On Vercel, the app stores SQLite data in the writable temporary directory so the serverless function can start. This storage is not durable and may be cleared when an instance restarts, so do not rely on it for saved study progress.

### Optional Cloud & AI Configuration
1. Copy `.env.example` to `.env`.
2. For **Supabase**, set `SUPABASE_URL` and `SUPABASE_KEY` in `.env`, then run `supabase/schema.sql` in your Supabase SQL Editor.
3. For the **Gemini-powered tutor**, set `GEMINI_API_KEY` in `.env`. The built-in tutor works without it.
4. Restart the server after changing `.env`.
