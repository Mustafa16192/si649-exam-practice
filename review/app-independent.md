# Independent application correctness audit

Reviewed 2026-12-06. Read App.tsx, lib/engine.ts, lib/storage.ts, validation.ts, both original unit-test files, and browser/exam.spec.ts. The initial read-only audit reproduced two actionable defects. Both are now resolved within the focused checks below. Historical reproductions and locations are retained for traceability.

## Verified resolution follow-up

**Backup limits resolved by this worker.** Only src/lib/storage.ts and tests/storage.test.ts were changed in the authorized implementation. Export and import share exported constants MAX_BACKUP_BYTES = 25 * 1024 * 1024 and MAX_BACKUP_ATTEMPTS = 500. exportBackup checks count before serialization and UTF-8 byte size before returning the JSON; an over-limit result tells the user to export individual attempts from their review pages. The import limits remain unchanged. The main agent's Export this attempt button was inspected in App.tsx and supplies a one-attempt array to this same export function.

Verification: `npx vitest run tests/storage.test.ts` passed all 9 tests. New regressions round-trip exactly 500 attempts, reject 501 and 600 on both sides without adding records, round-trip exactly 26,214,400 UTF-8 bytes, and reject 26,214,401 bytes. Multibyte text makes the oversized payload's JavaScript string length smaller than the byte limit, so these cases verify bytes rather than characters. `npm run typecheck` passed.

**Original autosave finding resolved by the main agent's PersistenceQueue change.** Independently read src/lib/persistence.ts, tests/persistence.test.ts and the current App.tsx wiring, without editing them. Failed writes retain every dirty snapshot; successful old writes cannot remove newer snapshots; the saved state is emitted only after the dirty map empties. App beforeunload consults hasPending, and Try saving again calls flush. `npx vitest run tests/persistence.test.ts` passed all 3 tests, covering failed A plus queued B, a newer edit during an older write, and explicit recovery without another answer edit.

The new browser recovery test was read but not rerun by this worker. Full browser-suite completion and deployment remain with the main agent. No additional blocking defect was identified in this focused follow-up.

## 1. Historical finding: autosave forgets dirty attempts after a failed write

**Resolved. Original priority: high. Original location: src/App.tsx:30-39, especially line 37.**

The pump removes the in-flight attempt from the queue before awaiting its save. On failure it clears every queued attempt, retaining no dirty record for either the failed attempt or newer queued snapshots. Any later successful save clears the error and reports globally saved even when another attempt still exists only in memory. The beforeunload guard also sees an empty queue and no running save.

Reproduction executed the actual extracted pump/update functions with controlled save promises:

1. Update attempt A and hold its write pending; update B while A is pending.
2. Reject A's write. Memory contains A and B; disk is empty; queue is empty; running is false.
3. Allow storage to recover and update B again. Disk contains B only, but the app reports `Saved in this browser` and clears the error. A remains unsaved, with no unload guard, and would disappear on reload.

Required correction: preserve the latest dirty state per attempt across failures, and do not report global success or remove dirty-state unload protection until every affected attempt is persisted or explicitly recovered. Add a regression covering failed A, queued B, and subsequent successful B. Existing storage-failure browser coverage only checks the immediate error state and backup button.

## 2. Historical finding: successful exports can be rejected by the importer

**Resolved. Original priority: medium. Original location: src/lib/storage.ts:38-46; src/App.tsx:52-55.**

exportBackup validates individual attempts but imposes neither the importer's 25 MiB limit nor its 500-attempt limit. Attempt history is not capped. Consequently the UI can report a portable backup was downloaded even though that same file cannot be restored.

Reproduced with actual exportBackup/importBackup and current valid question snapshots:

- 21 attempts containing the available 520-question core bank exported successfully to 27,664,144 bytes; import rejected it with `Backup exceeds the 25 MB limit.`
- 501 distinct valid one-question attempts exported successfully to 1,202,488 bytes; import rejected it with `Invalid backup attempts.`

Both rejections occurred before any database access. Required correction: make successful export and import size/count policies compatible so a backup offered as restorable actually round-trips. Add export-to-import regression cases at both limits; the current tests check small round-trips and oversized-input rejection separately.

## Passes and limits

- Reviewed the revised selector that can swap the third-MCQ and written difficulty. Tested 200 seeds against the actual available bank: every mock had 52 unique IDs, 3 MCQs + 1 written per core topic, and difficulty totals 13/21/13/5. Across those seeds, 473 challenge-written selections occurred. Duplicate exclusion also protects the repeated-intermediate-MCQ case.
- Targeted engine checks passed for no pre-submit score, idempotent submission, answered-but-unreviewed written work remaining pending and absent from missed retries, fully marked half-credit earning 2/4 and entering retry, fresh retry responses/assessments and cloned question snapshots, and timer expiry without submission.
- Code inspection found no additional material defect in ordinary response locking, submitted review navigation, validated imports preserving existing IDs, malformed-hash handling, skip-link routing, or current timestamp validation. The response UI is removed after submission and its update callback also checks submitted state.
- The initial audit read the existing tests without rerunning the suite; the targeted storage/persistence runs performed during follow-up are listed above. No browser race reproduction, multi-tab coordination test, or deployment verification is claimed. The original isolated persistence reproduction substituted controlled writes for IndexedDB but executed the actual App pump/update logic. Backup and engine checks executed the actual functions with TypeScript syntax stripped in memory.

Initial pre-fix SHA-256: App.tsx `3fcb9df973285c0dcaa376bf646c1163ec90631f9c93c93b93e0c50caeeb5c1b`; engine.ts `f01027eacc9c3758b6b159da0fc5dda34d753b040a5e7174a417f152909e4368`; storage.ts `75fc1508a58db0face2e2d868f092b92375d8aa74634cd7689a00af755bbcf60`. These identify the original reproduction, not the subsequently fixed files.
