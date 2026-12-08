import { useEffect, useMemo, useRef, useState } from "react";
import type { Attempt, Difficulty, Question, Setup, TopicId } from "./types";
import {
  BANK,
  BANK_VERSION,
  FINAL_PREP,
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  TOPICS,
  topicName,
} from "./content";
import {
  createAttempt,
  getCandidates,
  getRetryIds,
  getTimerRemaining,
  isAnswered,
  isReviewed,
  scoreAttempt,
  selectQuestions,
  submitAttempt,
} from "./lib/engine";
import {
  exportBackup,
  importBackup,
  loadAttempts,
  saveAttempt,
} from "./lib/storage";
import { PersistenceQueue } from "./lib/persistence";
import Figure from "./components/Figure";

const courseQuestionIds = new Set(BANK.map((q) => q.id));
const defaults: Setup = {
  mode: "mock",
  topics: TOPICS.filter((t) => !t.optional).map((t) => t.id),
  difficulties: [...DIFFICULTIES],
  type: "all",
  count: 20,
  includeTools: false,
  timed: false,
};
const date = (ms: number) =>
  new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(ms);
const percent = (n: number, d: number) =>
  d ? Math.round((n / d) * 100) + "%" : "Not applicable";
function routeId(hash: string) {
  try {
    return hash.startsWith("#attempt/")
      ? decodeURIComponent(hash.slice(9))
      : null;
  } catch {
    return null;
  }
}
function Text({ children }: { children: string }) {
  return (
    <span className="rich-text">
      {children
        .split(/(`[^`]+`)/g)
        .map((s, i) =>
          s.startsWith("`") && s.endsWith("`") ? (
            <code key={i}>{s.slice(1, -1)}</code>
          ) : (
            s
          ),
        )}
    </span>
  );
}
function download(name: string, content: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function status(a: Attempt, q: Question) {
  if (q.type === "mcq")
    return !isAnswered(a, q)
      ? "Unanswered"
      : a.responses[q.id] === q.correctOptionId
        ? "Correct"
        : "Incorrect";
  if (!isAnswered(a, q)) return "Unanswered";
  if (!isReviewed(a, q)) return "Awaiting self-marking";
  return (
    "Self-assessed " +
    q.criteria.reduce(
      (n, c) => n + c.weight * (a.assessments[q.id]?.[c.id] ?? 0),
      0,
    ) +
    " / 4"
  );
}
function Badge({ q }: { q: Question }) {
  return (
    <div className="question-meta">
      <span>{topicName(q.topic)}</span>
      <span>{DIFFICULTY_LABELS[q.difficulty]}</span>
      <span>
        {q.type === "mcq"
          ? "Multiple choice · 1 point"
          : "Written answer · 4 points"}
      </span>
    </div>
  );
}
function QuestionBody({ q }: { q: Question }) {
  return (
    <>
      <p className="stem">
        <Text>{q.prompt}</Text>
      </p>
      {q.stimulus && <Figure data={q.stimulus} />}
    </>
  );
}

export default function App() {
  const [attempts, setAttempts] = useState<Attempt[]>([]),
    [hash, setHash] = useState(() => location.hash),
    [ready, setReady] = useState(false);
  const [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [saveState, setSaveState] = useState("Saved in this browser"),
    [printing, setPrinting] = useState(false);
  const attemptsRef = useRef(attempts),
    fileInput = useRef<HTMLInputElement>(null),
    saver = useRef<PersistenceQueue | null>(null);
  if (!saver.current)
    saver.current = new PersistenceQueue(saveAttempt, (state, failure) => {
      setSaveState(
        state === "saving"
          ? "Saving…"
          : state === "saved"
            ? "Saved in this browser"
            : "Not saved",
      );
      if (failure) setError(failure.message);
      else if (state === "saved") setError("");
    });
  attemptsRef.current = attempts;
  useEffect(() => {
    let live = true;
    loadAttempts()
      .then((items) => {
        if (live) {
          attemptsRef.current = items;
          setAttempts(items);
        }
      })
      .catch((e) => live && setError(String(e.message)))
      .finally(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    const route = () => {
      if (location.hash === "#main-content") return;
      setHash(location.hash);
      if (location.hash === "#final-prep") window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (saver.current!.hasPending) {
        e.preventDefault();
        e.returnValue = "Your changes have not all been saved.";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  const activeId = routeId(hash);
  const active = attempts.find((a) => a.id === activeId);
  const finalPrep = hash === "#final-prep";
  function update(a: Attempt) {
    const next = { ...a, updatedAt: Math.max(Date.now(), a.updatedAt + 1) };
    const items = [
      next,
      ...attemptsRef.current.filter((x) => x.id !== next.id),
    ];
    attemptsRef.current = items;
    setAttempts(items);
    saver.current!.enqueue(next);
  }
  function open(a: Attempt) {
    location.hash = "attempt/" + a.id;
    window.scrollTo(0, 0);
  }
  function home() {
    location.hash = "";
    setNotice("");
    window.scrollTo(0, 0);
  }
  function start(setup: Setup, retry?: Attempt) {
    try {
      const seed = crypto.getRandomValues(new Uint32Array(1))[0];
      const selected = selectQuestions(
        retry?.questions ?? (setup.mode === "final-prep" ? FINAL_PREP : BANK),
        setup,
        seed,
        retry ? getRetryIds(retry) : undefined,
      );
      const a = createAttempt(
        selected,
        setup,
        retry?.bankVersion ?? BANK_VERSION,
        seed,
      );
      update(a);
      open(a);
      setNotice("");
    } catch (e) {
      setError((e as Error).message);
    }
  }
  const backup = (attempt?: Attempt) => {
    try {
      download(
        "si649-" +
          (attempt ? "attempt-" + attempt.id : "progress") +
          "-" +
          new Date().toISOString().slice(0, 10) +
          ".json",
        exportBackup(attempt ? [attempt] : attemptsRef.current),
      );
      setNotice(
        "Backup downloaded. It contains your responses and can be imported on another device.",
      );
    } catch (e) {
      setError((e as Error).message);
    }
  };
  async function restore(file?: File) {
    if (!file) return;
    try {
      if (file.size > 25 * 1024 * 1024)
        throw new Error("Backup exceeds the 25 MB limit.");
      const result = await importBackup(await file.text());
      const loaded = await loadAttempts();
      const inMemory = attemptsRef.current;
      const merged = [
        ...inMemory,
        ...loaded.filter((x) => !inMemory.some((a) => a.id === x.id)),
      ].sort((a, b) => b.updatedAt - a.updatedAt);
      attemptsRef.current = merged;
      setAttempts(merged);
      setNotice(
        "Imported " +
          result.imported +
          " attempts; " +
          result.skipped +
          " existing attempts kept unchanged.",
      );
      setError("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }
  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done);
    const frame = requestAnimationFrame(() => window.print());
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("afterprint", done);
    };
  }, [printing]);
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="screen-only">
        <header className="site-header">
          <button
            className="brand"
            onClick={home}
            title="Return to study sessions"
          >
            <span className="brand-icon" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>
              Study Room<small>SI 649 · INFORMATION VISUALIZATION</small>
            </span>
          </button>
          <nav aria-label="Main navigation">
            <button className="text-button" onClick={home}>
              Practice
            </button>
            <a className="text-button" href="#final-prep" aria-current={finalPrep ? "page" : undefined}>
              Final Prep
            </a>
            <button
              className="text-button"
              onClick={() => backup()}
              disabled={!attempts.length}
            >
              Export progress
            </button>
            <button
              className="text-button"
              onClick={() => fileInput.current?.click()}
            >
              Import
            </button>
          </nav>
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            onChange={(e) => void restore(e.target.files?.[0])}
            className="sr-only"
            aria-label="Import progress backup"
          />
        </header>
        {error && (
          <div className="banner error" role="alert">
            <strong>Something needs attention.</strong> {error}{" "}
            {attempts.length > 0 && (
              <button onClick={() => backup()}>Download backup</button>
            )}
            {saver.current!.hasPending && (
              <button onClick={() => void saver.current!.flush()}>
                Try saving again
              </button>
            )}
            <button onClick={() => setError("")} aria-label="Dismiss error">
              Dismiss
            </button>
          </div>
        )}
        {notice && (
          <div className="banner" role="status">
            {notice}
            <button onClick={() => setNotice("")} aria-label="Dismiss notice">
              Dismiss
            </button>
          </div>
        )}
        <main id="main-content" tabIndex={-1}>
          {!ready ? (
            <div className="loading">Opening your study room…</div>
          ) : active ? (
            <Exam
              attempt={active}
              update={update}
              goHome={home}
              retry={() =>
                start({ ...defaults, mode: "retry", count: "all" }, active)
              }
              saveState={saveState}
              print={() => setPrinting(true)}
              exportAttempt={() => backup(active)}
            />
          ) : finalPrep ? (
            <FinalPrepSection
              attempts={attempts.filter((a) => a.mode === "final-prep")}
              start={() => start({ ...defaults, mode: "final-prep", count: "all" })}
              open={open}
            />
          ) : (
            <Home attempts={attempts} start={start} open={open} />
          )}
        </main>
        <footer className="site-footer">
          <div>
            <strong>Built for practice, not prediction.</strong>
            <p>
              Independent, AI-assisted practice based on the available SI 649
              course materials. Not an official question bank or grading rubric.
            </p>
          </div>
          <details>
            <summary>Privacy, sources & limitations</summary>
            <p>
              Your responses and self-marks stay in this browser. No accounts,
              analytics or AI grading service. Export a backup before clearing
              browser data; other devices do not sync automatically. GitHub
              hosts the public site and may keep standard service logs.
            </p>
            <p>
              Source references appear after submission. Full lecture PDFs and
              textbook pages are not published here. The bank uses the December
              3 course-material snapshot, including documented terminology
              corrections. The tools section is optional because the stated exam
              emphasis is theory.
            </p>
            <p>
              You can check a multiple-choice answer during practice. Submit
              your session to review all answers and see your practice score.
            </p>
          </details>
        </footer>
      </div>
      {printing && active && <PrintReport a={active} />}
    </>
  );
}

function FinalPrepSection({
  attempts,
  start,
  open,
}: {
  attempts: Attempt[];
  start: () => void;
  open: (a: Attempt) => void;
}) {
  const latest = attempts.find((a) => a.submittedAt === undefined);
  const reviewed = attempts.find((a) => a.submittedAt !== undefined);
  const mcqs = FINAL_PREP.filter((q) => q.type === "mcq").length;
  return (
    <section className="prep-module" aria-labelledby="prep-heading">
      <h1 id="prep-heading">Final Prep</h1>
      <p className="prep-intro">
        Practice the questions from the Final Prep Google Doc in document order,
        from choosing a visual encoding to explaining Weber’s and Stevens’ laws.
      </p>
      <p>{mcqs} multiple choice · {FINAL_PREP.length - mcqs} written answers</p>
      {latest && (
        <p>Current session · {latest.questions.filter((q) => isAnswered(latest, q)).length} of {latest.questions.length} answered</p>
      )}
      <div className="prep-actions">
        {latest && <button className="button primary" onClick={() => open(latest)}>Resume Final Prep</button>}
        <button className={latest ? "button secondary" : "button primary"} onClick={start}>
          {latest ? "Start a new attempt" : "Start Final Prep"}
        </button>
        {reviewed && <button className="text-button" onClick={() => open(reviewed)}>Review last submission</button>}
      </div>
      <details>
        <summary>Questions in this module ({FINAL_PREP.length})</summary>
        <ol>{FINAL_PREP.map((q) => <li key={q.id}>{q.concept}</li>)}</ol>
      </details>
    </section>
  );
}

function Home({
  attempts,
  start,
  open,
}: {
  attempts: Attempt[];
  start: (s: Setup) => void;
  open: (a: Attempt) => void;
}) {
  const [setup, setSetup] = useState<Setup>({ ...defaults });
  const pool = getCandidates(BANK, setup);
  const size =
    setup.mode === "mock"
      ? 52
      : setup.mode === "bank" || setup.count === "all"
        ? pool.length
        : Math.min(setup.count, pool.length);
  const underway = attempts.find((a) => a.submittedAt === undefined);
  const answeredIds = new Set(
    attempts.flatMap((a) =>
      a.questions.filter((q) => courseQuestionIds.has(q.id) && isAnswered(a, q)).map((q) => q.id),
    ),
  );
  const toggleTopic = (id: TopicId) =>
    setSetup((s) => ({
      ...s,
      topics: s.topics.includes(id)
        ? s.topics.filter((t) => t !== id)
        : [...s.topics, id],
    }));
  const toggleDifficulty = (d: Difficulty) =>
    setSetup((s) => ({
      ...s,
      difficulties: s.difficulties.includes(d)
        ? s.difficulties.filter((x) => x !== d)
        : [...s.difficulties, d],
    }));
  const valid = setup.mode === "mock" ? BANK.length >= 520 : size > 0;
  return (
    <div className="home-wrap">
      <section className="hero">
        <div>
          <p className="eyebrow">
            YOUR VISUALIZATION FINAL, ONE CONCEPT AT A TIME
          </p>
          <h1>
            Practice the thinking.
            <br />
            <em>Not just the answers.</em>
          </h1>
          <p className="hero-intro">
            Read a chart. Explain a choice. Spot the assumption. Work through
            the course with questions that go from first principles to
            unfamiliar problems.
          </p>
          <div className="hero-features">
            <span>✓ MCQs checked automatically</span>
            <span>✓ Written answers with marking rubrics</span>
            <span>✓ Progress saved on this device</span>
          </div>
        </div>
        <aside className="bank-card">
          <div className="bank-number">
            {BANK.length || 560}
            <span>original practice questions</span>
          </div>
          <div className="bank-facts">
            <div>
              <strong>13</strong>
              <span>core topics</span>
            </div>
            <div>
              <strong>4</strong>
              <span>difficulty levels</span>
            </div>
          </div>
          <p>
            Plus an optional tools section.
            <br />
            No account. No paid grading.
          </p>
          <div className="coverage-line">
            <span>{answeredIds.size} unique questions attempted</span>
            <strong>{percent(answeredIds.size, BANK.length)}</strong>
          </div>
          <progress
            value={answeredIds.size}
            max={BANK.length || 560}
            aria-label="Question bank coverage"
          />
        </aside>
      </section>
      <section className="resume-banner" aria-labelledby="final-prep-title">
        <div>
          <h2 id="final-prep-title">Final Prep question bank</h2>
          <p>{FINAL_PREP.length} practice questions based on the Final Prep Google Doc, in document order.</p>
        </div>
        <a className="button secondary" href="#final-prep">Open Final Prep</a>
      </section>
      {underway && (
        <section className="resume-banner">
          <div>
            <span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span>
            <h2>{underway.title}</h2>
            <p>
              {underway.questions.filter((q) => isAnswered(underway, q)).length}{" "}
              of {underway.questions.length} answered · Last saved{" "}
              {date(underway.updatedAt)}
            </p>
          </div>
          <button className="button primary" onClick={() => open(underway)}>
            Resume attempt <span aria-hidden="true">↗</span>
          </button>
        </section>
      )}
      <section className="setup-section" aria-labelledby="setup-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CHOOSE YOUR SESSION</p>
            <h2 id="setup-heading">A full rehearsal or a focused reset.</h2>
          </div>
          <p>Check answers as you go or save them for review.</p>
        </div>
        <div className="mode-grid">
          {[
            {
              id: "mock",
              number: "01",
              name: "Full-course mock",
              detail: "52 questions spanning every core topic.",
              meta: "39 multiple choice + 13 written",
            },
            {
              id: "practice",
              number: "02",
              name: "Topic practice",
              detail: "Focus on the concepts you want to strengthen.",
              meta: "Choose topics, difficulty and length",
            },
            {
              id: "bank",
              number: "03",
              name: "Entire question bank",
              detail: "Work through everything, at your own pace.",
              meta: "Save and resume across sessions",
            },
          ].map((m) => (
            <button
              key={m.id}
              className={"mode-card " + (setup.mode === m.id ? "selected" : "")}
              aria-pressed={setup.mode === m.id}
              onClick={() =>
                setSetup((s) => ({ ...s, mode: m.id as Setup["mode"] }))
              }
            >
              <span className="mode-number">{m.number}</span>
              <strong>{m.name}</strong>
              <span>{m.detail}</span>
              <small>{m.meta}</small>
            </button>
          ))}
        </div>
        <div className="session-settings">
          {setup.mode === "practice" && (
            <>
              <div className="field-heading">
                <h3>Topics</h3>
                <button
                  className="text-button"
                  onClick={() =>
                    setSetup((s) => ({
                      ...s,
                      topics: TOPICS.filter(
                        (t) => !t.optional || s.includeTools,
                      ).map((t) => t.id),
                    }))
                  }
                >
                  Select all
                </button>
                <button
                  className="text-button"
                  onClick={() => setSetup((s) => ({ ...s, topics: [] }))}
                >
                  Clear
                </button>
              </div>
              <div className="topic-grid">
                {TOPICS.filter((t) => !t.optional || setup.includeTools).map(
                  (t) => (
                    <label
                      key={t.id}
                      className={
                        "topic-choice " +
                        (setup.topics.includes(t.id) ? "checked" : "")
                      }
                    >
                      <input
                        type="checkbox"
                        checked={setup.topics.includes(t.id)}
                        onChange={() => toggleTopic(t.id)}
                      />
                      <span>
                        {t.title}
                        <small>
                          {BANK.filter((q) => q.topic === t.id).length}{" "}
                          questions
                        </small>
                      </span>
                    </label>
                  ),
                )}
              </div>
              <fieldset className="difficulty-picker">
                <legend>Difficulty</legend>
                {DIFFICULTIES.map((d) => (
                  <label key={d}>
                    <input
                      type="checkbox"
                      checked={setup.difficulties.includes(d)}
                      onChange={() => toggleDifficulty(d)}
                    />
                    {DIFFICULTY_LABELS[d]}
                  </label>
                ))}
              </fieldset>
              <div className="select-row">
                <label>
                  Question types
                  <select
                    value={setup.type}
                    onChange={(e) =>
                      setSetup((s) => ({
                        ...s,
                        type: e.target.value as Setup["type"],
                      }))
                    }
                  >
                    <option value="all">Multiple choice & written</option>
                    <option value="mcq">Multiple choice only</option>
                    <option value="written">Written answers only</option>
                  </select>
                </label>
                <label>
                  Session length
                  <select
                    value={setup.count}
                    onChange={(e) =>
                      setSetup((s) => ({
                        ...s,
                        count:
                          e.target.value === "all"
                            ? "all"
                            : Number(e.target.value),
                      }))
                    }
                  >
                    <option value="10">10 questions</option>
                    <option value="20">20 questions</option>
                    <option value="40">40 questions</option>
                    <option value="all">All matching questions</option>
                  </select>
                </label>
              </div>
            </>
          )}
          {setup.mode === "mock" && (
            <div className="session-explainer">
              <h3>A balanced pass through the whole course.</h3>
              <p>
                Three MCQs and one written question from each theory topic.
                Different questions and option order each time. Includes
                foundational, intermediate, difficult and challenge problems.
              </p>
            </div>
          )}
          {setup.mode === "bank" && (
            <div className="session-explainer">
              <h3>Comprehensive, not a sprint.</h3>
              <p>
                Theory questions cover all 13 topics. You can navigate freely,
                flag questions and resume later. Submit when you are ready to
                review your answers.
              </p>
            </div>
          )}
          <div className="settings-bottom">
            <div>
              {setup.mode !== "mock" && (
                <label className="switch-label">
                  <input
                    type="checkbox"
                    checked={setup.includeTools}
                    onChange={(e) => {
                      const on = e.target.checked;
                      setSetup((s) => ({
                        ...s,
                        includeTools: on,
                        topics: on
                          ? [...new Set([...s.topics, "t14" as TopicId])]
                          : s.topics.filter((t) => t !== "t14"),
                      }));
                    }}
                  />
                  Include optional Altair & D3 tools
                </label>
              )}
              <label className="switch-label">
                <input
                  type="checkbox"
                  checked={setup.timed}
                  onChange={(e) =>
                    setSetup((s) => ({ ...s, timed: e.target.checked }))
                  }
                />
                Add a 90-minute warning timer
              </label>
              <p className="microcopy">
                No forced submission. This is a practice setting, not the
                professor’s announced format.
              </p>
            </div>
            <div className="start-block">
              <strong>{size} questions</strong>
              {setup.mode === "practice" && (
                <span>{pool.length} available with these filters</span>
              )}
              <button
                className="button primary"
                disabled={!valid}
                onClick={() => start(setup)}
              >
                Start{" "}
                {setup.mode === "mock"
                  ? "full-course mock"
                  : setup.mode === "bank"
                    ? "entire bank"
                    : "topic practice"}{" "}
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="history-section" aria-labelledby="history-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR WORK, ON THIS DEVICE</p>
            <h2 id="history-heading">Attempt history</h2>
          </div>
          <span className="microcopy">
            Export progress to keep a portable backup.
          </span>
        </div>
        {!attempts.length ? (
          <div className="empty-state">
            <strong>Your first attempt starts here.</strong>
            <p>
              Nothing to sign up for. Once you start a session, it will appear
              here.
            </p>
          </div>
        ) : (
          <div className="history-list">
            {attempts.map((a) => {
              const score = scoreAttempt(a),
                submitted = a.submittedAt !== undefined;
              return (
                <button
                  key={a.id}
                  className="history-row"
                  onClick={() => open(a)}
                >
                  <span>
                    <strong>{a.title}</strong>
                    <small>
                      {date(a.createdAt)} · {a.questions.length} questions
                    </small>
                  </span>
                  <span className="history-summary">
                    {submitted
                      ? "MCQ " + score.mcq.earned + "/" + score.mcq.possible
                      : a.questions.filter((q) => isAnswered(a, q)).length +
                        " answered"}
                    <small>
                      {submitted
                        ? score.written.reviewed +
                          "/" +
                          score.written.total +
                          " written reviewed"
                        : "In progress"}
                    </small>
                  </span>
                  <span>
                    {submitted ? "Review" : "Resume"}{" "}
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>
      <section className="how-section">
        <div>
          <span className="step">1</span>
          <h3>Answer before you peek.</h3>
          <p>
            Choose an option or write your explanation. Flag uncertain questions
            and return before submission.
          </p>
        </div>
        <div>
          <span className="step">2</span>
          <h3>Check the reasoning.</h3>
          <p>
            MCQs include explanations for every option. Written answers include
            a model response and a weighted rubric.
          </p>
        </div>
        <div>
          <span className="step">3</span>
          <h3>Practice what needs work.</h3>
          <p>
            Review your topic breakdown and retry missed, partially credited or
            flagged questions in a fresh attempt.
          </p>
        </div>
      </section>
    </div>
  );
}

function Exam({
  attempt: a,
  update,
  goHome,
  retry,
  saveState,
  print,
  exportAttempt,
}: {
  attempt: Attempt;
  update: (a: Attempt) => void;
  goHome: () => void;
  retry: () => void;
  saveState: string;
  print: () => void;
  exportAttempt: () => void;
}) {
  const [confirm, setConfirm] = useState(false),
    [now, setNow] = useState(Date.now()),
    [navOpen, setNavOpen] = useState(false);
  const title = useRef<HTMLHeadingElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const q = a.questions[a.currentIndex],
    submitted = a.submittedAt !== undefined;
  useEffect(() => {
    setConfirm(false);
    setNavOpen(false);
    title.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [q.id, a.id]);
  useEffect(() => {
    if (a.deadline === undefined || submitted) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [a.deadline, submitted]);
  useEffect(() => {
    if (confirm) dialog.current?.showModal();
    else dialog.current?.close();
  }, [confirm]);
  const answered = a.questions.filter((q) => isAnswered(a, q)).length,
    remaining = getTimerRemaining(a, now),
    score = scoreAttempt(a);
  const navigate = (index: number) => update({ ...a, currentIndex: index });
  const flag = () =>
    update({
      ...a,
      flags: a.flags.includes(q.id)
        ? a.flags.filter((id) => id !== q.id)
        : [...a.flags, q.id],
    });
  const nextUnanswered = () => {
    const idx = a.questions.findIndex((q) => !isAnswered(a, q));
    if (idx >= 0) navigate(idx);
  };
  const nextReview = () => {
    const idx = a.questions.findIndex(
      (q) => q.type === "written" && !isReviewed(a, q),
    );
    if (idx >= 0) navigate(idx);
  };
  const response = (value: string) => {
    if (!submitted)
      update({ ...a, responses: { ...a.responses, [q.id]: value } });
  };
  const mark = (cid: string, value: string) => {
    const ratings = { ...a.assessments[q.id] };
    if (value === "") delete ratings[cid];
    else ratings[cid] = Number(value);
    update({ ...a, assessments: { ...a.assessments, [q.id]: ratings } });
  };
  return (
    <div className="exam-wrap">
      <div className="exam-topline">
        <button className="text-button" onClick={goHome}>
          ← All sessions
        </button>
        <button className="text-button" onClick={exportAttempt}>
          Export this attempt
        </button>
        <span
          className={
            "save-status " + (saveState === "Not saved" ? "unsaved" : "")
          }
          role="status"
        >
          {saveState}
        </span>
      </div>
      <div className="exam-title-row">
        <div>
          <p className="eyebrow">
            {submitted ? "ATTEMPT REVIEW" : "YOUR PRACTICE SESSION"}
          </p>
          <h1>{a.title}</h1>
          <p>
            {submitted
              ? "Submitted " + date(a.submittedAt!)
              : answered + " of " + a.questions.length + " answered"}{" "}
            · {a.questions.length} questions
          </p>
        </div>
        {!submitted && remaining !== null && (
          <div className={"timer " + (remaining === 0 ? "expired" : "")}>
            <span>
              {remaining === 0 ? "Practice time elapsed" : "Time remaining"}
            </span>
            <strong>
              {Math.floor(remaining / 60000)}:
              {String(Math.floor(remaining / 1000) % 60).padStart(2, "0")}
            </strong>
          </div>
        )}
      </div>
      {!submitted && remaining === 0 && (
        <div className="banner timer-warning" role="alert">
          Your 90-minute practice window has ended. Your work is safe, and you
          can continue or submit whenever you are ready.
        </div>
      )}
      {submitted && (
        <>
          <div className="score-grid">
            <div className="score-card">
              <span>Automatic MCQ score</span>
              <strong>
                {score.mcq.earned}
                <small> / {score.mcq.possible}</small>
              </strong>
              <p>
                {percent(score.mcq.earned, score.mcq.possible)} ·{" "}
                {score.mcq.unanswered} unanswered
              </p>
            </div>
            <div className="score-card">
              <span>Written self-assessment</span>
              <strong>
                {score.written.earned}
                <small> / {score.written.possible}</small>
              </strong>
              <p>
                {score.written.reviewed} of {score.written.total} reviewed
                {score.written.reviewed < score.written.total
                  ? " · Not final"
                  : ""}
              </p>
            </div>
            <div className="score-card combined">
              <span>Combined practice score</span>
              <strong>
                {score.combined
                  ? percent(score.combined.earned, score.combined.possible)
                  : "Pending"}
              </strong>
              <p>
                {score.combined
                  ? "Includes your self-assessment. Not an instructor grade."
                  : "Review all written answers to complete this score."}
              </p>
            </div>
          </div>
          <div className="results-actions">
            {score.written.reviewed < score.written.total && (
              <button className="button primary" onClick={nextReview}>
                Review next written answer
              </button>
            )}
            <button
              className="button secondary"
              disabled={!getRetryIds(a).length}
              onClick={retry}
            >
              Retry missed & flagged ({getRetryIds(a).length})
            </button>
            <button className="text-button" onClick={print}>
              Print review
            </button>
          </div>
          <details className="breakdown">
            <summary>View results by topic and difficulty</summary>
            <Breakdown a={a} />
          </details>
        </>
      )}
      <div className="exam-layout">
        <aside className={"question-sidebar " + (navOpen ? "open" : "")}>
          <button
            className="nav-toggle"
            aria-expanded={navOpen}
            onClick={() => setNavOpen(!navOpen)}
          >
            Question navigator · {a.currentIndex + 1}/{a.questions.length}
          </button>
          <div className="navigator-inner">
            <div className="sidebar-heading">
              <h2>Questions</h2>
              <span>
                {a.currentIndex + 1} / {a.questions.length}
              </span>
            </div>
            <progress
              value={answered}
              max={a.questions.length}
              aria-label="Answered questions"
            />
            <div className="nav-legend">
              <span>● Answered</span>
              <span>⚑ Flagged</span>
              <span>○ Unanswered</span>
            </div>
            <div
              className="question-grid"
              role="navigation"
              aria-label="Question navigator"
            >
              {a.questions.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => navigate(i)}
                  aria-current={i === a.currentIndex ? "step" : undefined}
                  aria-label={
                    "Question " +
                    (i + 1) +
                    ", " +
                    topicName(item.topic) +
                    ", " +
                    (isAnswered(a, item) ? "answered" : "unanswered") +
                    (a.flags.includes(item.id) ? ", flagged" : "")
                  }
                  className={
                    (isAnswered(a, item) ? "answered " : "") +
                    (i === a.currentIndex ? "current " : "") +
                    (a.flags.includes(item.id) ? "flagged" : "")
                  }
                >
                  {i + 1}
                  {a.flags.includes(item.id) && (
                    <small aria-hidden="true">⚑</small>
                  )}
                </button>
              ))}
            </div>
            {!submitted && (
              <>
                <button
                  className="text-button"
                  onClick={nextUnanswered}
                  disabled={answered === a.questions.length}
                >
                  Jump to unanswered
                </button>
                <button
                  className="button primary submit-side"
                  onClick={() => setConfirm(true)}
                >
                  Submit & check
                </button>
              </>
            )}
            <p className="sidebar-note">
              {submitted
                ? "Your original responses are preserved. Start a retry to answer again."
                : "Check an MCQ as you go. Submit the session for scores and written-answer rubrics."}
            </p>
          </div>
        </aside>
        <section className="question-panel" aria-labelledby="question-heading">
          <div className="question-heading-row">
            <h2 id="question-heading" ref={title} tabIndex={-1}>
              Question {a.currentIndex + 1}
              <span> of {a.questions.length}</span>
            </h2>
            <button
              className={
                "flag-button " + (a.flags.includes(q.id) ? "is-flagged" : "")
              }
              aria-pressed={a.flags.includes(q.id)}
              onClick={flag}
            >
              {a.flags.includes(q.id) ? "⚑ Flagged" : "⚐ Flag for review"}
            </button>
          </div>
          <Badge q={q} />
          <QuestionBody q={q} />
          {!submitted ? (
            q.type === "mcq" ? (
              <McqChoices
                key={a.id + q.id}
                q={q}
                value={a.responses[q.id] ?? ""}
                onChange={response}
              />
            ) : (
              <div className="written-input">
                <label htmlFor={"answer-" + q.id}>Your written answer</label>
                <p id="written-hint">
                  Explain your reasoning. Equivalent correct explanations are
                  welcome; exact wording is not required.
                </p>
                <textarea
                  id={"answer-" + q.id}
                  aria-describedby="written-hint"
                  rows={8}
                  value={a.responses[q.id] ?? ""}
                  onChange={(e) => response(e.target.value)}
                  maxLength={12000}
                  placeholder="Write your answer here…"
                />
                <span className="microcopy">
                  {(a.responses[q.id] ?? "").length.toLocaleString()} / 12,000
                  characters
                </span>
              </div>
            )
          ) : (
            <Feedback a={a} q={q} mark={mark} />
          )}
          <div className="question-controls">
            <button
              className="button secondary"
              disabled={a.currentIndex === 0}
              onClick={() => navigate(a.currentIndex - 1)}
            >
              ← Previous
            </button>
            <span>{q.id}</span>
            {a.currentIndex < a.questions.length - 1 ? (
              <button
                className="button primary"
                onClick={() => navigate(a.currentIndex + 1)}
              >
                Next question →
              </button>
            ) : submitted ? (
              <button className="button primary" onClick={goHome}>
                Back to sessions
              </button>
            ) : (
              <button
                className="button primary"
                onClick={() => setConfirm(true)}
              >
                Submit & check
              </button>
            )}
          </div>
        </section>
      </div>
      <dialog
        ref={dialog}
        className="submit-dialog"
        onCancel={() => setConfirm(false)}
        aria-labelledby="submit-title"
      >
        <h2 id="submit-title">Ready to check your work?</h2>
        <p>
          {answered} of {a.questions.length} answered.{" "}
          {a.questions.length - answered > 0 ? (
            <strong>
              {a.questions.length - answered} unanswered questions will receive
              zero.
            </strong>
          ) : (
            "Every question has a response."
          )}
        </p>
        <p>
          Submission reveals solutions and locks your original answers. You will
          then self-mark written responses using the rubrics.
        </p>
        <div className="dialog-actions">
          <button
            className="button secondary"
            onClick={() => {
              setConfirm(false);
              nextUnanswered();
            }}
          >
            Return to questions
          </button>
          <button
            className="button primary"
            onClick={() => {
              setConfirm(false);
              update(submitAttempt(a));
              window.scrollTo(0, 0);
            }}
          >
            Submit attempt
          </button>
        </div>
      </dialog>
    </div>
  );
}

function McqChoices({
  q,
  value,
  onChange,
}: {
  q: Extract<Question, { type: "mcq" }>;
  value: string;
  onChange: (value: string) => void;
}) {
  const [checked, setChecked] = useState(false);
  const selected = q.options.find((option) => option.id === value);
  const correctIndex = q.options.findIndex(
    (option) => option.id === q.correctOptionId,
  );
  const correct = q.options[correctIndex];
  function choose(next: string) {
    setChecked(false);
    onChange(next);
  }
  return (
    <fieldset className="choices">
      <legend>Choose one answer</legend>
      {q.options.map((o, i) => (
        <label
          key={o.id}
          className={"choice " + (value === o.id ? "chosen" : "")}
        >
          <input
            type="radio"
            name={q.id}
            value={o.id}
            checked={value === o.id}
            onChange={() => choose(o.id)}
          />
          <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
          <span>
            <Text>{o.text}</Text>
          </span>
        </label>
      ))}
      <div className="choice-actions">
        <button
          type="button"
          className="button secondary"
          disabled={!value}
          onClick={() => setChecked(true)}
        >
          Check answer
        </button>
        <button
          className="text-button clear-answer"
          disabled={!value}
          onClick={() => choose("")}
        >
          Clear answer
        </button>
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        {checked && selected && correct && (
          <div className="inline-result">
            <strong>
              {selected.id === correct.id ? "Correct." : "Incorrect."}
            </strong>
            {selected.id !== correct.id && (
              <>
                <p>
                  <Text>{selected.explanation}</Text>
                </p>
                <p>
                  <b>Correct answer</b> ·{" "}
                  {String.fromCharCode(65 + correctIndex)}.{" "}
                  <Text>{correct.text}</Text>
                </p>
              </>
            )}
            <p>
              <Text>{correct.explanation}</Text>
            </p>
          </div>
        )}
      </div>
    </fieldset>
  );
}

function Feedback({
  a,
  q,
  mark,
}: {
  a: Attempt;
  q: Question;
  mark: (id: string, value: string) => void;
}) {
  const answer = a.responses[q.id];
  return (
    <div className="feedback">
      <div
        className={
          "feedback-status " +
          (q.type === "mcq" && answer !== q.correctOptionId
            ? "needs-work"
            : !isReviewed(a, q)
              ? "pending"
              : "")
        }
      >
        {status(a, q)}
      </div>
      {q.type === "mcq" ? (
        <div className="answer-review">
          {q.options.map((o, i) => (
            <div
              key={o.id}
              className={
                "review-option " +
                (o.id === q.correctOptionId ? "correct-option" : "") +
                (answer === o.id ? " selected-option" : "")
              }
            >
              <strong>
                {String.fromCharCode(65 + i)}. <Text>{o.text}</Text>
              </strong>
              <div className="option-tags">
                {o.id === q.correctOptionId && <span>✓ Correct answer</span>}
                {answer === o.id && <span>Your choice</span>}
              </div>
              <p>
                <Text>{o.explanation}</Text>
              </p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="your-response">
            <h3>Your submitted answer</h3>
            <p>
              <Text>{answer?.trim() ? answer : "No response submitted."}</Text>
            </p>
          </div>
          <div className="model-response">
            <h3>One strong answer</h3>
            <p>
              <Text>{q.modelAnswer}</Text>
            </p>
          </div>
          {isAnswered(a, q) ? (
            <fieldset className="rubric">
              <legend>Self-mark your answer</legend>
              <p>
                Judge your original response, not how well you understand the
                model answer now. Credit equivalent correct reasoning.
              </p>
              {q.criteria.map((c) => (
                <label key={c.id} className="criterion">
                  <span>
                    <Text>{c.text}</Text>
                    <small>
                      {c.weight} {c.weight === 1 ? "point" : "points"}
                    </small>
                  </span>
                  <select
                    aria-label={"Mark: " + c.text}
                    value={
                      a.assessments[q.id]?.[c.id] === undefined
                        ? ""
                        : String(a.assessments[q.id][c.id])
                    }
                    onChange={(e) => mark(c.id, e.target.value)}
                  >
                    <option value="">Not marked</option>
                    <option value="0">Not met · 0</option>
                    <option value="0.5">Partly met · {c.weight * 0.5}</option>
                    <option value="1">Met · {c.weight}</option>
                  </select>
                </label>
              ))}
            </fieldset>
          ) : (
            <p className="marking-note">
              An unanswered written question receives 0/4. No self-marking is
              needed.
            </p>
          )}
        </>
      )}
      <div className="reasoning">
        <h3>Why this matters</h3>
        <p>
          <Text>{q.explanation}</Text>
        </p>
      </div>
      <div className="sources">
        <h3>Revisit the source</h3>
        <ul>
          {q.sources.map((s, i) => (
            <li key={i}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="microcopy">
          Course links may require your university access. Source references do
          not imply instructor endorsement.
        </p>
      </div>
    </div>
  );
}

function Breakdown({ a }: { a: Attempt }) {
  const rows = (by: "topic" | "difficulty") =>
    [...new Set(a.questions.map((q) => q[by]))].map((key) => {
      const subset = {
          ...a,
          questions: a.questions.filter((q) => q[by] === key),
        },
        s = scoreAttempt(subset);
      return (
        <tr key={key}>
          <th scope="row">
            {by === "topic"
              ? topicName(key)
              : DIFFICULTY_LABELS[key as Difficulty]}
          </th>
          <td>
            {s.mcq.earned} / {s.mcq.possible}
          </td>
          <td>
            {s.written.earned} / {s.written.possible}
          </td>
          <td>
            {s.written.reviewed} / {s.written.total}
          </td>
        </tr>
      );
    });
  return (
    <div className="breakdown-tables">
      {(["topic", "difficulty"] as const).map((by) => (
        <div className="table-scroll" key={by}>
          <table>
            <caption>By {by}</caption>
            <thead>
              <tr>
                <th scope="col">{by === "topic" ? "Topic" : "Difficulty"}</th>
                <th scope="col">MCQ points</th>
                <th scope="col">Self-marked points</th>
                <th scope="col">Written reviewed</th>
              </tr>
            </thead>
            <tbody>{rows(by)}</tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
function PrintReport({ a }: { a: Attempt }) {
  const s = scoreAttempt(a);
  return (
    <article className="print-report">
      <h1>SI 649 Study Room: {a.title}</h1>
      <p>
        Submitted {date(a.submittedAt!)}. Automatic MCQ: {s.mcq.earned}/
        {s.mcq.possible}. Self-marked written: {s.written.earned}/
        {s.written.possible}, {s.written.reviewed}/{s.written.total} reviewed.
      </p>
      <p>
        Independent practice, not an instructor grade. Bank {a.bankVersion}.
      </p>
      {a.questions.map((q, i) => (
        <section key={q.id}>
          <h2>
            {i + 1}. {topicName(q.topic)} · {status(a, q)}
          </h2>
          <QuestionBody q={q} />
          <h3>Your answer</h3>
          <p>
            {q.type === "mcq"
              ? (q.options.find((o) => o.id === a.responses[q.id])?.text ??
                "Unanswered")
              : a.responses[q.id] || "Unanswered"}
          </p>
          <h3>{q.type === "mcq" ? "Correct answer" : "Model answer"}</h3>
          <p>
            {q.type === "mcq"
              ? q.options.find((o) => o.id === q.correctOptionId)!.text
              : q.modelAnswer}
          </p>
          <p>{q.explanation}</p>
          {q.type === "written" && (
            <ul>
              {q.criteria.map((c) => (
                <li key={c.id}>
                  {c.text} (
                  {a.assessments[q.id]?.[c.id] === undefined
                    ? "Not marked"
                    : c.weight * a.assessments[q.id][c.id] + " / " + c.weight}
                  )
                </li>
              ))}
            </ul>
          )}
          <p>Sources: {q.sources.map((x) => x.label).join("; ")}</p>
        </section>
      ))}
    </article>
  );
}
