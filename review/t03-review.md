# t03 author review: task abstraction

Reviewed 2026-12-06. This is original practice content, not an official exam bank or prediction.

## Sources and coverage

Read PLAN.md, CONTENT-CONTRACT.md, and src/types.ts in full. Read guide-01.md, including chapter 3 and its neighboring data/encoding context, and guide-06.md corrections. Checked original W4 slides 7 and 9-55 and W8 slides 2, 9-10, 13-15 in sources/lectures.json. Read sources/problems.txt and sources/selection.txt, plus relevant task-taxonomy passages in sources/munzner.txt.

Coverage includes action/target abstraction; analyze/search/query levels; all consume and produce actions; all four search states; identify/compare/summarize; extremes, distributions, relationships, similarity, trends, anomalies, topology, paths, and spatial targets; descriptive/comparison/predictive/exploratory problem types; data requirements; task-to-design reasoning; and task-aligned evaluation.

Formal terminology follows W4: discover and present are consume, while annotate/record/derive are produce. Dependency or correlation is not treated as causal proof. Search location means an information/display region, not necessarily geography. Numerical and domain scenarios are synthetic.

## Structural checks

- Exactly 40 questions, IDs t03-01 through t03-40.
- 28 MCQs, 12 written.
- Foundation: 8 MCQ + 2 written; intermediate: 12 + 4; difficult: 6 + 4; challenge: 2 + 2.
- Correct keys: a = 7, b = 7, c = 7, d = 7.
- All 112 options have explanations. All questions have concept, relatedTopics, general explanation, and source references.
- Every written item has four concrete 1-point criteria, totaling 4; total written maximum = 48 points.
- 11 meaningful stimuli: 4 tables, 1 heatmap, 1 bar chart, 1 scatterplot, 1 line chart, 2 networks, 1 timeline. Seven are chart/diagram stimuli across six kinds.
- 30 questions explicitly apply another topic. Cross-links concern actual concepts such as data granularity, interaction state, evaluation, encoding, networks, time, geography, or narrative.
- Original synthetic notes, valid matrix dimensions and edges, graph coordinates in 0-100, and identified temporal units were checked.
- No duplicate prompts, no em dashes, no all/none-of-above choices.
- Lecture URLs resolve to the document and slide IDs in the supplied original-source JSON; access permissions for an anonymous reader are not guaranteed.

## Question-by-question semantic audit

Every row includes review of the keyed answer or written model, alternative-option feedback, assumptions, and rubric where applicable.

| ID | Key / type | Verification |
| --- | --- | --- |
| 01 | a | Separates compare from counts by category. Other choices reverse action/target or substitute an encoding/legend. |
| 02 | b | Interface controls are distinguished from an actual analytical goal; typical wait need not be numerically defined to identify the goal here. |
| 03 | c | Known finding implies present under consume. Does not classify authoring a slide file as the analytical purpose. |
| 04 | d | Calculating a new ratio is derive, not annotation or persistence. |
| 05 | b | Identity and exact cell are both known before search, uniquely lookup. |
| 06 | c | Named record but unknown position is locate. |
| 07 | d | Known Tuesday region but unknown interesting hour is browse. Removed an unsupported reference to a highlighted region. |
| 08 | a | Reading several properties of one target is identify; attribute count is not query-target count. |
| 09 | written | Rubric separately requires action, target, measure definition, and comparable periods/sampling. Accepts different consistent queue measures. |
| 10 | written | Derive, annotate, and record each match a distinct stated step; fourth point explains the distinction. |
| 11 | c | No initial identity or region is explore; distinguishes search level from discover. |
| 12 | d | A is the minimum at 18, but no anomaly reference is supplied. No claim of significance. |
| 13 | a | Tail and concentration are distribution targets, not one extreme or a network. |
| 14 | b | Negative observational association is visible; no causal or independence inference is warranted. |
| 15 | d | Endpoint changes are -10 and -2 requests. The prompt explicitly requests absolute change. |
| 16 | a | Enumerated directed paths have 2 versus 3 links; reverse edges and a nonexistent A-D edge are invalid. |
| 17 | b | Boundary overlap requires compatible geometry; totals, ranks, and styling cannot provide it. |
| 18 | c | Accuracy/time on identifying the intended two categories is direct task evidence; aesthetics and speed alone are not. |
| 19 | a | Persisted filter parameters are record; transient filtering and new data derivation are distinguished. |
| 20 | b | Explicit curiosity-only motivation is enjoy; the same interface could serve another goal in another context. |
| 21 | c | Attributes, units, scaling, and metric must be specified before interpreting similarity. |
| 22 | d | Forecasting adds model, historical evidence, validation, and uncertainty requirements; a cross-section is insufficient. |
| 23 | written | Rates are 90% and 80%; lower rate is Oak despite its greater count. Rubric accepts a justified aligned equivalent view. |
| 24 | written | Locate transitions to browse as identity/location knowledge changes; labels and reasons are separately scored. |
| 25 | written | Agent means cannot reconstruct call-level tails. Rubric requires adequate data and a distribution view, not one mandatory chart. |
| 26 | written | Hypothesis examination and known-finding communication are both consume; valid produce examples remain allowed. |
| 27 | b | A threshold is a selection condition, not a known item identity. Search is global with neither target identity nor location known. |
| 28 | a | Peer changes -4/-5/-4 versus -16 justify Harbor as a candidate deviation, not a statistical finding. |
| 29 | d | Program-level observational association cannot verify an individual causal effect; units/color do not repair this. |
| 30 | c | Marginal transfer counts do not identify links or complete sequences; required transition evidence is explicit. |
| 31 | c | Distances reverse when revenue is rescaled: P/Q = 10/4, then 1/4. No invariant-neighbor assumption. |
| 32 | d | All directed routes enumerated: 6 versus 12 minutes. The alternative naming the same route gives a false universal rationale. |
| 33 | written | Separates forecast-display comprehension from held-out model validation; rubric accepts reasonable task/quality metrics. |
| 34 | written | Interval intersection is [10,15), with half-open boundaries explicitly stated. Starts per hour are distinct from concurrency. |
| 35 | written | Correct reading of totals does not validate a rate task. Rubric covers compatible denominators and a verifiable task test. |
| 36 | written | One/some/full selected-set scopes give identify/compare/summarize; spoken conclusions do not automatically derive new data. |
| 37 | a | Within-group ordering and pooled reversal both checked. Observational case mix is not a causal explanation by itself. |
| 38 | b | Discover at high level, explore then locate at search level, identify at query level. Detail-view location is explicitly unknown. |
| 39 | written | East and Central tie at 30%, West is 15%. Rubric preserves ties, denominator context, recorded state, and inferential limits. |
| 40 | written | Fairness and movement require distinct evidence. Rubric accepts multiple defensible equity definitions and rejects fabricated proximity-based links. |

## Independent arithmetic checks

A separate Python read of the saved JSON recalculated stimulus-based results without reusing the authored answer strings:

- 12: min(18,20,22,21) = 18 at A.
- 15: Birch 20-30 = -10; Cedar 13-15 = -2.
- 16: A-C-D = 2 links; A-B-C-D = 3; no other directed A-D paths.
- 23: 45/50 = 0.9; 160/200 = 0.8.
- 28: 66-70 = -4; 85-90 = -5; 85-89 = -4; 80-96 = -16 percentage points.
- 31: raw absolute-difference sums P = 10 and Q = 4; rescaled P = 1 and Q = 4.
- 32: S-U-V-T = 2+2+2 = 6 minutes; S-T = 12.
- 34: max(starts) = 10; min(ends) = 15; therefore [10,15).
- 37: subgroup rates A easy 90%, A hard 30%, B easy 80%, B hard 20%; pooled A = (9+27)/100 = 36%, B = (72+2)/100 = 74%.
- 39: 12/40 = 30%; 18/120 = 15%; 9/30 = 30%.

## Renderer and release caveats

Bar axis labels use the supplied horizontal convention. No question depends on literal hues, unsupported shapes, hidden labels, a geographic network layout, or numerical meaning in timeline colors. Network edge labels and directions are explicitly used; timeline intervals and units are explicit. Stimulus notes supply assumptions and data definitions, not keyed conclusions.

This pass is source/text/schema/arithmetic QA, not a browser screenshot or accessibility audit. Those integration checks remain with the main agent. No app/config/type changes, commits, or publication were performed.
