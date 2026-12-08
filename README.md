# SI 649 Study Room

An independent exam-practice website for information visualization. The questions are original, AI-assisted practice based on the available course materials, not official exam questions or predictions.

**Live site:** https://Mustafa16192.github.io/si649-exam-practice/

## What is included

The bank contains 560 questions: 392 multiple-choice questions and 168 written questions. Thirteen theory topics have 40 questions each, with another 40 in an optional Altair and D3 section. Each topic spans foundational, intermediate, difficult and challenge problems, including original synthetic charts, diagrams and tables.

- Full-course mocks: 52 questions, comprising three MCQs and one written response per theory topic.
- Topic practice: choose topics, difficulty, question type and session length.
- Entire-bank practice: work through the full theory bank, optionally including tools.
- Check an MCQ during a session for immediate feedback. Submission shows all option explanations and weighted criteria for written answers.
- Separate automatic MCQ and self-assessed written scores. A combined score appears only after all written answers are reviewed.
- Local autosave, resume, history, flags, targeted retries, JSON backups and printable review.
- An optional 90-minute warning timer that never submits for you. This is a practice setting, not an announced exam duration.

## Study workflow

Start a session, answer questions and flag anything uncertain. Your work is saved in this browser. Submit when ready, then read the explanations and compare your original written responses with the model answers. Award each written criterion no, partial or full credit. Equivalent correct reasoning counts; exact wording is not required.

Blank answers receive zero. A written response that has not been self-marked remains pending, not incorrect. Original answers are locked after submission. A retry creates a fresh attempt containing missed, partially credited and flagged questions.

Export progress before clearing browser data or switching devices. Importing a backup keeps existing attempts unchanged and rejects invalid files. There is no automatic device sync.

If a write fails, unsaved snapshots remain queued and the interface offers **Try saving again**. A backup file is limited to 25 MiB and 500 attempts. If a long history exceeds either limit, open an attempt and choose **Export this attempt** to transfer attempts separately. The exporter checks the same limits as the importer before reporting success.

## Privacy and provenance

Responses and self-marks are stored in IndexedDB in the user's browser. This site has no accounts, analytics, backend, remote grading service or API keys. GitHub provides static hosting and may retain standard hosting logs. Downloaded backups contain the user's answers; keep them private if desired.

The source snapshot is the available SI 649 course materials through December 3, 2026. Source links are attached to individual questions and become visible after submission. Some course links require university access. Full lecture decks, textbook pages and classmates' work are not included. All small chart datasets are synthetic and identified as such. The available material cannot guarantee coverage of every possible exam question.

Known source slips are corrected rather than copied: Stevens' power law uses `S = k I^n`; CIELAB has +a toward red, -a toward green, +b toward yellow and -b toward blue; and the formal task taxonomy distinguishes consuming information from producing it. Tool questions use linked official documentation where appropriate.

Learners can reveal MCQ feedback during an attempt. The answer key is included in the static application files. This is a self-study tool, not secure examination software. Self-assessed results are not instructor grades.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite, with the `/si649-exam-practice/` path.

```sh
npm run validate
npm run typecheck
npm test
npm run test:browser
npm run build
```

Browser tests use installed Google Chrome by default. To use Playwright Chromium, install it with `npx playwright install chromium` and run `PLAYWRIGHT_CHANNEL=chromium npm run test:browser`.

## Structure

`src/content/topics/` contains the question bank. `src/lib/engine.ts` handles selection, scoring and retry rules. `src/lib/storage.ts` validates and stores attempts and backups. `src/components/Figure.tsx` renders original accessible SVG figures with data-table alternatives. Content review notes are in `review/`.

The selection engine snapshots questions and shuffled option order into each attempt so future bank changes do not silently change saved answers. Stable option IDs, rather than displayed letters, identify correct answers. Mock selection is seeded and tested for topic and difficulty balance.

GitHub Actions validates the bank, runs unit tests, builds the static site and deploys `dist/` to GitHub Pages. Enable GitHub Actions as the Pages source in repository settings. No secrets are needed.
