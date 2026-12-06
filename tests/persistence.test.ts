import { describe, it, expect } from "vitest";
import { PersistenceQueue } from "../src/lib/persistence";
import { createAttempt } from "../src/lib/engine";
import { fixture, setup } from "./fixtures/questions";
import type { Attempt } from "../src/types";
const deferred = () => {
  let resolve!: () => void, reject!: (e: Error) => void;
  const promise = new Promise<void>((ok, no) => {
    resolve = ok;
    reject = no;
  });
  return { promise, resolve, reject };
};
describe("autosave recovery", () => {
  it("retains failed A and queued B, and reports saved only after both recover", async () => {
    const gate = deferred(),
      disk = new Map<string, Attempt>(),
      states: string[] = [];
    let first = true;
    const queue = new PersistenceQueue(
      async (a) => {
        if (first) {
          first = false;
          await gate.promise;
        }
        disk.set(a.id, a);
      },
      (s) => states.push(s),
    );
    const a = createAttempt([fixture[0]], setup, "v"),
      b = createAttempt([fixture[1]], setup, "v");
    queue.enqueue(a);
    queue.enqueue(b);
    gate.reject(new Error("Temporary storage failure"));
    await queue.flush();
    expect(queue.hasPending).toBe(true);
    expect(disk.size).toBe(0);
    expect(states.at(-1)).toBe("error");
    const latestB = { ...b, responses: { [b.questions[0].id]: "a" } };
    queue.enqueue(latestB);
    await queue.flush();
    expect(disk.get(a.id)).toEqual(a);
    expect(disk.get(b.id)).toEqual(latestB);
    expect(queue.hasPending).toBe(false);
    expect(states).toEqual(["saving", "error", "saving", "saved"]);
  });
  it("does not discard a newer edit when an older snapshot finishes saving", async () => {
    const gate = deferred(),
      written: Attempt[] = [];
    let first = true;
    const queue = new PersistenceQueue(
      async (a) => {
        if (first) {
          first = false;
          await gate.promise;
        }
        written.push(a);
      },
      () => {},
    );
    const a = createAttempt([fixture[0]], setup, "v"),
      latest = { ...a, responses: { [a.questions[0].id]: "b" } };
    queue.enqueue(a);
    queue.enqueue(latest);
    gate.resolve();
    await queue.flush();
    expect(written).toEqual([a, latest]);
    expect(queue.hasPending).toBe(false);
  });
  it("can explicitly retry without requiring another answer edit", async () => {
    let fail = true;
    const states: string[] = [];
    const queue = new PersistenceQueue(
      async () => {
        if (fail) throw new Error("Blocked");
      },
      (s) => states.push(s),
    );
    queue.enqueue(createAttempt([fixture[0]], setup, "v"));
    await queue.flush();
    expect(queue.hasPending).toBe(true);
    fail = false;
    await queue.flush();
    expect(queue.hasPending).toBe(false);
    expect(states.at(-1)).toBe("saved");
  });
});
