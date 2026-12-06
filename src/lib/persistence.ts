import type { Attempt } from "../types";

type SaveStatus = "saving" | "saved" | "error";

/** Keep the newest snapshot dirty until that exact snapshot has been stored. */
export class PersistenceQueue {
  private dirty = new Map<string, Attempt>();
  private inFlight: Promise<void> | null = null;

  constructor(
    private save: (attempt: Attempt) => Promise<void>,
    private observe: (status: SaveStatus, error?: Error) => void,
  ) {}

  get hasPending() {
    return this.dirty.size > 0;
  }

  enqueue(attempt: Attempt) {
    this.dirty.set(attempt.id, attempt);
    void this.flush();
  }

  flush(): Promise<void> {
    if (this.inFlight) return this.inFlight;
    if (!this.dirty.size) return Promise.resolve();
    this.inFlight = this.drain().finally(() => {
      this.inFlight = null;
    });
    return this.inFlight;
  }

  private async drain() {
    this.observe("saving");
    while (this.dirty.size) {
      const [id, snapshot] = this.dirty.entries().next().value!;
      try {
        await this.save(snapshot);
        // A more recent edit may have arrived while this write was pending.
        if (this.dirty.get(id) === snapshot) this.dirty.delete(id);
      } catch (error) {
        // Preserve all dirty attempts, including edits queued during the failed write.
        this.observe(
          "error",
          error instanceof Error ? error : new Error(String(error)),
        );
        return;
      }
    }
    this.observe("saved");
  }
}
