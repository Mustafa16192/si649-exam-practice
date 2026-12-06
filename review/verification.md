# Release verification

Verified on December 6, 2026. These checks concern the practice website and its original question bank, not an official examination or instructor grading.

## Content and figures

- The bank validator passes with 560 unique questions across 14 topics: 392 MCQs and 168 written questions. Each topic has the specified type, difficulty and answer-key balance.
- All 1,118 Google Slides references match a deck and slide ID in the available course source registry, including their displayed page numbers. This verifies source identity, not anonymous access; university sign-in may be required.
- Author and independent semantic review notes are retained beside this file. Synthetic examples are distinguished from course observations.
- The validator's eleven short-explanation/distractor warnings were read manually. Their feedback states the necessary distinction; no duplicate-prompt or schema error remains.
- All 89 SVG charts and diagrams rendered without browser errors or text extending beyond SVG bounds. Contact sheets were visually inspected, including the narrative and tools figures. Original chart values also have accessible table alternatives.

## Application checks

- TypeScript checking and the production Vite build pass.
- All 21 unit tests pass, including mock selection/scoring, original-response locking, backup boundaries, and persistence recovery.
- All nine browser scenarios pass. Eight passed in the full run; the home test passed on its targeted rerun after correcting a brittle text assertion and darkening the selected mode's number to meet contrast requirements.
- Browser coverage includes automatic MCQ review and retries, written rubric partial credit and pending states, refresh/resume, a 52-question mock, timer expiration without automatic submission, the complete 560-question bank on mobile, keyboard access, invalid imports, fresh-context backup restoration, and recovery after blocked browser storage.
- Automated accessibility checks pass on the home and written-review views. Desktop and mobile screenshots were inspected. This is focused verification, not a claim of exhaustive accessibility conformance.

## Limits

Written scores depend on the learner's rubric assessment. The site stores work in the current browser and does not synchronize devices. Exported backups provide a portable copy. Source coverage reflects the available materials and cannot establish every possible question on the actual exam.

## Public deployment

The GitHub Pages workflow for application commit `c6504c3` completed successfully: [build and deployment run](https://github.com/Mustafa16192/si649-exam-practice/actions/runs/47638269683).

At 10:25 UTC on December 6, 2026, a fresh browser context loaded [the deployed website](https://mustafa16192.github.io/si649-exam-practice/) with HTTP 200 and the complete 560-question count. A ten-question MCQ session saved its selected answer through a page reload, submitted successfully, displayed explanations and locked the original response. There were no JavaScript errors or failed HTTP responses during this live check.

The final t14 independent review covered all 40 tools questions and found no remaining blocker. Its reviewed content hash matches the deployed application's question file. The subsequent review-document commit does not change application behavior or content.
