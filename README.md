# deutsch-b2-story

A story-based app for the German B2 *Beruf* level, with explanations in Bangla, English and German.
It follows the lesson topics of *Einfach besser! 500*. All texts and exercises are newly written; keep your own copy of the book.

| Folder | What it is |
|---|---|
| `web/` | Next.js frontend |
| `api/` | NestJS API with MongoDB |

## Run locally

```bash
cd api && npm install && SETUP_CODE=choose-a-code npm run dev:memory   # no database needed
cd web && npm install && npm run dev                                    # http://localhost:3000
```

Tests: `npm test` in either folder.

## Deploy (two Vercel projects from this repository)

| Project | Root directory | Environment variables |
|---|---|---|
| API | `api` | `MONGODB_URI`, `SETUP_CODE` (8 characters or more), optional `GEMINI_API_KEY` |
| Web | `web` | `API_URL` = address of the API project |

## Natural voices

The API makes the speech itself with [Supertonic 3](https://github.com/supertone-inc/supertonic) (Supertone Inc.,
Open RAIL-M; 8-bit version by sherpa-onnx). It is free and needs no key. The model (145 MB) is downloaded on
first use and checked. `api/src/audio/speakable.ts` prepares the text: lists get pauses, and numbers, dates and
abbreviations are spelled out. `api/src/audio/speech.service.ts` holds the speaker of each character.

A sentence is made on first play and cached in MongoDB. `TTS_DAILY_LIMIT` (default 2000) limits new clips per
day. With an optional `GEMINI_API_KEY` Gemini speaks instead. If the server cannot speak, the device's German
voice is used.

In MongoDB Atlas, the network access list must allow Vercel to connect (`0.0.0.0/0` on the free plan).

## Writing and vocabulary tests (B2)

`web/src/content/b2` holds the vocabulary of the book, the writing tasks and the longer final tests; `enrich()` adds them to every
B2 story. In a vocabulary test the learner sees the meaning and types the German word (`lib/vocab-answer.ts`); 80 % opens the next lesson.
In the writing tasks `lib/sentence.ts` checks the text with rules of our own and
with the public [LanguageTool](https://languagetool.org) API, called from the browser.

## Accounts

The first visit asks for the setup code and creates the admin. The admin adds users with a temporary PIN,
which they replace at first sign-in. Five wrong PINs lock an account for 15 minutes.

## Add a lesson

Add episodes in `web/src/content/` and list them in `index.ts`. `npm test` checks ids, answers and translations.
