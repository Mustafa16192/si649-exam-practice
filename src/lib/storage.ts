import type { Attempt } from "../types";
import { check, record, text, finite, validateQuestion } from "../validation";
const DB = "si649-study-room-v1",
  STORE = "attempts";
export const MAX_BACKUP_BYTES = 25 * 1024 * 1024;
export const MAX_BACKUP_ATTEMPTS = 500;
const EXPORT_LIMIT_HELP =
  " Export individual attempts from their review pages.";
function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(
        new Error(
          "Browser storage is unavailable. Download a backup before closing.",
        ),
      );
      return;
    }
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE))
        req.result.createObjectStore(STORE, { keyPath: "id" });
    };
    req.onsuccess = () => {
      req.result.onversionchange = () => req.result.close();
      resolve(req.result);
    };
    req.onerror = () =>
      reject(
        new Error(
          "Could not access browser storage. Download a backup before closing.",
        ),
      );
    req.onblocked = () =>
      reject(
        new Error(
          "Another tab is blocking storage. Close the other study tabs and try again.",
        ),
      );
  });
}
export function validateAttempt(value: unknown): Attempt {
  record(value);
  const a = value;
  check(a.schemaVersion === 1, "Unsupported backup version.");
  text(a.id, "attempt id", 100);
  check(/^[a-zA-Z0-9_-]+$/.test(a.id), "Invalid attempt id.");
  text(a.bankVersion, "bank version", 100);
  text(a.title, "title", 200);
  check(
    ["mock", "practice", "bank", "retry", "final-prep"].includes(String(a.mode)),
    "Invalid attempt mode.",
  );
  finite(a.createdAt, "creation time");
  finite(a.updatedAt, "update time");
  check(
    a.createdAt >= 0 &&
      a.updatedAt >= a.createdAt &&
      Number.isFinite(new Date(a.updatedAt).getTime()),
    "Invalid timestamps.",
  );
  if (a.submittedAt !== undefined) {
    finite(a.submittedAt, "submission time");
    check(
      a.submittedAt >= a.createdAt && a.submittedAt <= a.updatedAt,
      "Invalid submission time.",
    );
  }
  if (a.deadline !== undefined) {
    finite(a.deadline, "deadline");
    check(a.deadline >= a.createdAt, "Invalid deadline.");
  }
  if (a.timerAcknowledged !== undefined)
    check(typeof a.timerAcknowledged === "boolean", "Invalid timer flag.");
  finite(a.seed, "seed");
  check(Number.isInteger(a.seed), "Invalid random seed.");
  check(
    Array.isArray(a.questions) &&
      a.questions.length >= 1 &&
      a.questions.length <= 560,
    "Invalid question list.",
  );
  const qs = a.questions.map(validateQuestion);
  const ids = new Set(qs.map((q) => q.id));
  check(ids.size === qs.length, "Duplicate questions.");
  finite(a.currentIndex, "question index");
  check(
    Number.isInteger(a.currentIndex) &&
      a.currentIndex >= 0 &&
      a.currentIndex < qs.length,
    "Invalid question index.",
  );
  record(a.responses);
  for (const [id, v] of Object.entries(a.responses)) {
    check(
      ids.has(id) && typeof v === "string" && v.length <= 12000,
      "Invalid response.",
    );
    const q = qs.find((q) => q.id === id)!;
    if (q.type === "mcq")
      check(
        v === "" || q.options.some((o) => o.id === v),
        "Invalid answer option.",
      );
  }
  check(
    Array.isArray(a.flags) &&
      a.flags.every((id) => typeof id === "string" && ids.has(id)) &&
      new Set(a.flags).size === a.flags.length,
    "Invalid flags.",
  );
  record(a.assessments);
  for (const [id, ratings] of Object.entries(a.assessments)) {
    const q = qs.find((q) => q.id === id);
    check(
      q?.type === "written" && a.submittedAt !== undefined,
      "Invalid marked question.",
    );
    record(ratings);
    for (const [cid, rate] of Object.entries(ratings))
      check(
        q.criteria.some((c) => c.id === cid) &&
          typeof rate === "number" &&
          [0, 0.5, 1].includes(rate),
        "Invalid criterion rating.",
      );
  }
  return a as unknown as Attempt;
}
export async function loadAttempts(): Promise<Attempt[]> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => {
      try {
        resolve(
          req.result
            .map(validateAttempt)
            .sort((a, b) => b.updatedAt - a.updatedAt),
        );
      } catch {
        reject(
          new Error(
            "Saved data could not be read safely. It has not been removed.",
          ),
        );
      }
    };
    req.onerror = () => reject(new Error("Could not read saved attempts."));
    tx.oncomplete = () => db.close();
    tx.onabort = () => db.close();
  });
}
export async function saveAttempt(attempt: Attempt): Promise<void> {
  validateAttempt(attempt);
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(attempt);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(
        new Error(
          "Your latest changes could not be saved. Download a backup before closing.",
        ),
      );
    };
    tx.onabort = () => {
      db.close();
      reject(
        new Error("Saving was interrupted. Download a backup before closing."),
      );
    };
  });
}
export function exportBackup(attempts: Attempt[]): string {
  check(
    attempts.length <= MAX_BACKUP_ATTEMPTS,
    "Backup exceeds the " +
      MAX_BACKUP_ATTEMPTS +
      "-attempt limit." +
      EXPORT_LIMIT_HELP,
  );
  attempts.forEach(validateAttempt);
  const raw = JSON.stringify(
    { schemaVersion: 1, exportedAt: new Date().toISOString(), attempts },
    null,
    2,
  );
  check(
    new TextEncoder().encode(raw).length <= MAX_BACKUP_BYTES,
    "Backup exceeds the 25 MiB limit." + EXPORT_LIMIT_HELP,
  );
  return raw;
}
export async function importBackup(
  raw: string,
): Promise<{ imported: number; skipped: number }> {
  check(
    new TextEncoder().encode(raw).length <= MAX_BACKUP_BYTES,
    "Backup exceeds the 25 MiB limit.",
  );
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("This is not a valid JSON backup.");
  }
  record(data);
  check(data.schemaVersion === 1, "Unsupported backup version.");
  text(data.exportedAt, "export date", 100);
  check(Number.isFinite(Date.parse(data.exportedAt)), "Invalid export date.");
  check(
    Array.isArray(data.attempts) && data.attempts.length <= MAX_BACKUP_ATTEMPTS,
    "Invalid backup attempts.",
  );
  const attempts = data.attempts.map(validateAttempt);
  check(
    new Set(attempts.map((a) => a.id)).size === attempts.length,
    "Duplicate attempt IDs in backup.",
  );
  const db = await open();
  return new Promise((resolve, reject) => {
    let imported = 0,
      skipped = 0;
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    for (const a of attempts) {
      const req = store.getKey(a.id);
      req.onsuccess = () => {
        if (req.result !== undefined) skipped++;
        else {
          store.add(a);
          imported++;
        }
      };
    }
    tx.oncomplete = () => {
      db.close();
      resolve({ imported, skipped });
    };
    tx.onabort = () => {
      db.close();
      reject(
        new Error("Import failed. No attempts from this backup were added."),
      );
    };
    tx.onerror = () => {
      db.close();
      reject(
        new Error("Import failed. Existing attempts were not overwritten."),
      );
    };
  });
}
