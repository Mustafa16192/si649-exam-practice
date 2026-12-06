# t09 author review: Interaction and coordinated views

Author review and independent numerical/graph recomputation completed on 2026-12-06. This is an author self-review, not a claim that a second human reviewer approved the bank.

## Files and scope

The deliverable is `src/content/topics/t09.json`, a literal JSON array with IDs t09-01 through t09-40. Only this topic bank and its review note were authored for this topic. No application, configuration, publication, or commit action was performed.

## Contract and source review

Read PLAN.md, CONTENT-CONTRACT.md, and src/types.ts fully. Read guide-03.md chapters 9 and 10, guide-04.md chapter 9/10 answers and the practice-answer explanations, and guide-06.md source/correction notes. Checked the relevant original lecture text and slide IDs in sources/lectures.json: W10 slides 2-29; W11 slides 3-16,29,54,55; W9 slides 46-47; W8 slides 10 and16 for validation. The W12 slide60 link was inspected as source metadata; no claim about the external interactive article's behavior or figures is made.

Sources in the bank point to exact original lecture slide anchors. A read-only check matched every source URL to the original deck ID and slide ID in lectures.json. Synthetic examples, formulas supplied in prompts, and derived graph operations apply the lecture concepts; they are not represented as quotations or actual exam items. No copyrighted slide images or source-text blocks are reproduced.

## Counts and coverage

- Exactly40 questions:28 MCQs and12 written.
- Foundation:8 MCQs+2 written; intermediate:12+4; difficult:6+4; challenge:2+2.
- Correct option IDs:a=7,b=7,c=7,d=7. Stable option IDs remain a/b/c/d.
- 11 meaningful synthetic stimuli, including 5 actual chart/diagram stimuli and 6 tables.
- 29 questions use genuine cross-topic applications. No question links to its own topic.
- Every question has concept, relatedTopics, explanation, and supported sources. Every option has misconception-specific feedback. Every written rubric has2-4 criteria with positive integer weights totaling4.

Coverage includes all seven interaction intents; task/intent/technique; selection, highlighting, and filtering; inspection and target findability; geometric versus semantic zoom; aggregation and units; stable identity and different-unit linking; dynamic query feedback; asynchronous stale results; explicit scope and denominators; scales across states; animation and memory; keyboard/non-color alternatives; accessible tooltips; recovery; recording, annotation, sharing, guided entry, and task-based validation.

Stimulus kinds:2 scatterplots,1 horizontal bar chart,1 network,1 line chart,6 tables. The scatter selections, outlines, shapes, and transitions discussed in questions are explicitly hypothetical or proposed, not unsupported claims about the rendered stimulus. The line time axis states days. The horizontal bar's x-axis is quantitative. Notes identify synthetic data and state only necessary data/representation assumptions.

## Question-by-question semantic audit

Each row records the checked key or written rubric, the relevant assumption, and the main misconception or calculation. All four options were read for every MCQ; written model answers were checked against every criterion, accepting equivalent correct reasoning.

| ID | Key/type | Concept | Audit |
| --- | --- | --- | --- |
| t09-01 | a | Analytical task, intent, and technique | Task/intent/technique are distinct; sorting is reconfigure. All three wrong choices mix layers or invent filtering. |
| t09-02 | c | Highlighting without filtering | Pre-brush scatter is explicitly identified. All five records remain represented after the hypothetical outline/dimming, so no filtering occurs. |
| t09-03 | b | Connect intent | Same-book linkage is connect; no subset, encoding, or navigation change is asserted. |
| t09-04 | d | Semantic zoom | Group-to-record mark meaning defines semantic zoom; alternatives describe scale, gesture, or viewport only. |
| t09-05 | b | Reconfiguration preserves data membership | Same records and values rule out filtering and abstraction changes; sorting changes arrangement. |
| t09-06 | a | Interactive encoding and redundant cues | Position is fixed; the hypothetical new color/shape mapping is encoding, not a rendered feature claim. |
| t09-07 | d | Dynamic queries | Dynamic response, not slider form or animation, defines the query behavior. |
| t09-08 | c | Explore intent and orientation | Navigation preserves mapping and data; explore plus an overview addresses spatial orientation. |
| t09-09 | c | Conjunctive filters and boundary conditions | Recomputed each AND predicate: L and O only. Strict walk boundary rejects M; N fails rent; P fails bedrooms. |
| t09-10 | d | Aggregation changes the mark unit | Horizontal bar labels use quantitative x and categorical y. The prompt explicitly changes the mark unit from bands to records. |
| t09-11 | a | Stable identifiers in linked views | Program-year IDs distinguish the repeated Design label; row order, name, and screen position are invalid joins. |
| t09-12 | b | Asynchronous query feedback | Late completion order cannot override the currently requested query. Empty and merged-result alternatives are unsupported. |
| t09-13 | d | Informative query controls | Distribution context explains empty score intervals; additional animation cannot do so. |
| t09-14 | b | Details on demand depend on findability | The obstacle precedes tooltip inspection, so search/list is the direct remedy. |
| t09-15 | c | Preserving scale across filter states | Common domain and zero origin support direct length comparison. Independent stretching and identical colors cannot preserve the scale. |
| t09-16 | a | Selection changes percentage denominators | Independent fractions: selected 12/20=60%, overall 32/80=40%, share of approvals 12/32=37.5%; causation is unsupported. |
| t09-17 | a | Accessible multidimensional selection | Two endpoint pairs with AND exactly express the stated axis-aligned brush. Other alternatives omit an attribute or input route. |
| t09-18 | c | Readable and dismissible tooltips | Focus availability alone is insufficient: persistence and independent dismissal remain necessary. |
| t09-19 | d | Distinct recovery actions | Clear selection must not silently clear unrelated filters and sorting; the distractors falsely equate independent state. |
| t09-20 | b | Recording reproducible analysis state | Saved predicates and identities reproduce analytical state; resolution, palette, and generic interactivity do not. |
| t09-21 | c | Linking aggregate and record selections | Division and employee are different units; an explicit membership relation, rather than key equality, performs the linkage. |
| t09-22 | b | Different effects of one brush across views | The single technique has different per-view effects: A highlights, B filters; recorded measurements stay fixed. |
| t09-23 | a | Rescaling can imitate growth | Independent linear-scale computation gives 80 then 160 pixels for unchanged $40; zero baseline alone is insufficient. |
| t09-24 | d | Playback versus simultaneous comparison | The task is exact cross-state comparison, making a stable simultaneous reference relevant; animation controls alone do not create it. |
| t09-25 | b | Zero matches, missing data, and errors | An error provides no evidence of an empty matching set. Prior results cannot establish the current result. |
| t09-26 | d | Guided defaults without hidden scope | Visible defaults and scoped claims preserve guidance while fixing the national/subset mismatch. |
| t09-27 | c | Query order and conditional reference sets | Executed both workflows: global top-two then East gives E1; East then top-two gives E1,E2. Distinct scores eliminate ties. |
| t09-28 | a | Evaluating interaction by the analytical task | Revised to require nested validation reasoning: computation/benchmark/lookup success do not validate scope interpretation and recovery. |
| t09-29 | written, 4 points | Inspection is distinct from persistent selection | Rubric separates persistent selection from inspection and accepts a comparison table or persistent panel. |
| t09-30 | written, 4 points | One gesture can support different intents | Rubric scores both intents and the technique-versus-purpose distinction, without requiring the same wording. |
| t09-31 | written, 4 points | Orientation during semantic drill-down | Four rubric criteria cover ancestry context, mark unit, subset scope, and recovery independently. |
| t09-32 | written, 4 points | Essential evidence should not depend on hover | Scatter supplies rent/commute only; pet data are intentionally unavailable. Rubric asks for a design, never an unsupported eligibility classification. |
| t09-33 | written, 4 points | Designing query feedback as distinct states | Rubric distinguishes pending, empty, and failed queries and requires stale-result handling rather than a specific implementation. |
| t09-34 | written, 4 points | Annotation and recorded views | Rubric separates interpretation from saved evidence and allows equivalent reproducible view state. |
| t09-35 | written, 4 points | Filtered summaries require weighted denominators | Recomputed 58/90=64.444...%, versus equal-site mean 45%; rubric explicitly requires participant denominator and selected scope. |
| t09-36 | written, 4 points | Filtering connectivity and preserving context | BFS confirms A-B-C-D in full graph. Excluding B isolates A; rubric limits the absence claim to the filtered graph. |
| t09-37 | written, 4 points | Time-window feedback and comparison | Compared all five paired observations: West wins only days 2,3,4; East wins days 1,5. Time axis explicitly uses days. |
| t09-38 | written, 4 points | Accessible linked selection without color dependence | Rubric requires equivalent predicates, non-color feedback, shared IDs, and clear recovery; no actual unsupported chart shape is asserted. |
| t09-39 | written, 4 points | Interaction-induced reversals and fair comparison | Recomputed overall Alpha 74/90=82.222...%, Beta 32/50=64%; complex Alpha20%, Beta60%. Rubric scores the reversal and noncausal interpretation. |
| t09-40 | written, 4 points | A coherent state model across heterogeneous views | Rubric handles distinct department/object/loan units, deduplication, visible state, and recorded annotation; no invented record count is required. |

## Independent calculation and verification method

A separate read-only Python pass loaded the written JSON and recalculated numerical results from stimulus values. It used predicate evaluation and sorting for query cases, summation and explicit denominator arithmetic for rates and hierarchy totals, breadth-first traversal for unweighted paths/components, neighbor-set intersections for matrices, and enumeration of every simple directed route for the weighted routing cases. The sunburst sector formula was separately evaluated numerically. Exact results and relevant rounding are recorded in the audit rows above. Checks passed.

A separate structural pass confirmed counts, per-type/per-difficulty quotas, IDs, option balance, nonempty explanations, valid cross-links, rubric totals, synthetic notes, table dimensions, matrix dimensions, valid network endpoints and coordinate bounds, and no em dashes. Both topic banks also passed the application's actual `validateQuestion` function from src/validation.ts, invoked read-only through Node type stripping. The global validator script was not run because it writes outside this worker's permitted scope.

## Caveats and handoff

Browser rendering, integrated full-bank checks, independent reviewer approval, and deployment remain with the main agent. Original lecture links may require course access; this review verified local source identities and content rather than public sharing permissions. No actual-exam prediction is made. Difficulty is an authored reasoning-burden classification, not an empirical item calibration.
