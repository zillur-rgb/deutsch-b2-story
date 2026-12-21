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

With `GEMINI_API_KEY` (from Google AI Studio) the API generates speech with Gemini text-to-speech. Each
character has a voice (Zillur: Achird, Lena: Aoede, Frau Weber: Gacrux, Karim: Puck, narrator: Charon).
A sentence is generated on first play and cached in MongoDB, so later plays cost nothing. Optional:
`TTS_MODEL` to pick a model, `TTS_DAILY_LIMIT` (default 2000 new clips per day). Without the key the app
uses the device's German voice.

In MongoDB Atlas, the network access list must allow Vercel to connect (`0.0.0.0/0` on the free plan).

## Accounts

The first visit asks for the setup code and creates the admin. The admin adds users with a temporary PIN,
which they replace at first sign-in. Five wrong PINs lock an account for 15 minutes.

## Add a lesson

Add episodes in `web/src/content/` and list them in `index.ts`. `npm test` checks ids, answers and translations.
