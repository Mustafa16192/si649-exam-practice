# Independent semantic review: t09

Reviewed 2026-12-06 by the t11/t12 author, independently of t09's author. Read all 40 questions, all 112 choices and their feedback, general explanations, source links, 12 model answers and rubrics, and all 11 stimuli. Reopened guide-03 chapter 9 and the original W10 lecture text, plus relevant W11 5-16/29/54, W9 46-47, and W8 10/16. Review did not rely on the author's correctness claims: computations and graph traversals were rerun from the JSON inputs.

## Author completion and edit boundary

The author's review explicitly marked authorship and self-review complete. Both assigned files contained 40 questions. The t09 hash remained `103275e423ca62d567a78a45eac0b35d3003aaf76fefb24c27853c6676303780` across two reads before mutation, while the separate content review was performed. Only the two changes below were made to this JSON; IDs, keys, option order, topic links, stimuli, quotas, and rubrics were preserved. No app or build files changed.

## Concrete corrections

1. **t09-12, option d:** replaced the claim that merging the $900 and $1,100 result sets is necessarily problematic. On a fixed dataset, a deduplicated union of the nested result sets can equal the correct $1,100 result, making the old distractor defensible under a reasonable interpretation. The replacement proposes automatically restoring the older $900 control value. Its feedback explains that this discards the user's latest choice. Key b remains uniquely justified without depending on merge implementation details.
2. **t09-36, prompt:** replaced “a complete undirected network” with “every node and edge in an undirected network.” The original meant dataset completeness, but “complete” also names a graph in which every pair is connected, inconsistent with the displayed chain. The graph and four-point rubric remain unchanged.

No incorrect keyed answer or incorrect numeric rubric was found. Remaining items were retained after the independent checks below.

## Item-level verification

Each MCQ row covers its key and the exclusion of its alternatives. Written rows cover agreement of prompt, model answer, and concrete four-point rubric, including equivalent valid designs.

| Item | Result | Independent check |
| --- | --- | --- |
| 01 | a retained | Sorting is reconfigure; goal and input technique stay separate. |
| 02 | c retained | All five points remain; hypothetical highlighting is clearly distinguished from the supplied pre-brush graphic. |
| 03 | b retained | Same-book identity connects views; no filter or axis change is asserted. |
| 04 | d retained | Aggregate-to-record change is semantic, unlike mere magnification or viewport change. |
| 05 | b retained | Same records and values with a different order means reconfigure. |
| 06 | a retained | New mapping is encode; redundant shape/color cue is described hypothetically. |
| 07 | d retained | Result response defines dynamic querying, not slider shape or motion. |
| 08 | c retained | Panning is explore; overview preserves geographic orientation. |
| 09 | c retained | Executed all three predicates independently; only L and O pass. Strict walk boundary rejects M. |
| 10 | d retained | Horizontal bars count bands; detail points represent individual packages. Axes match renderer. |
| 11 | a retained | Program-year key is stable across sorts; repeated name and row positions are not unique identities. |
| 12 | b retained; d revised | Current request must remain authoritative; old union distractor was not necessarily wrong for nested queries. |
| 13 | d retained | Distribution reveals empty threshold intervals; movement alone cannot explain unchanged membership. |
| 14 | b retained | Search/list addresses target acquisition before details on demand. |
| 15 | c retained | Comparable lengths require shared scale factors and origin, with scope visible. No actual vertical stimulus is claimed. |
| 16 | a retained | 12/20=60%, 32/80=40%, and 12/32=37.5% use different denominators. |
| 17 | a retained | Four editable endpoints plus AND reproduce the axis-aligned brush exactly. |
| 18 | c retained | W10:26 explicitly supports persistence, focus access, and dismissal without focus movement. |
| 19 | d retained | Clear-selection label does not authorize resetting filter and sort state. |
| 20 | b retained | Reproducibility needs analytical state, not more screenshot pixels or a new palette. |
| 21 | c retained | Different units require division-to-employee membership, not equality of unrelated IDs. |
| 22 | b retained | A highlights and B filters; one input can cause different per-view operations. |
| 23 | a retained | Linear scale yields 80 then 160 pixels for the same $40. This is a table describing hypothetical vertical bars. |
| 24 | d retained | Simultaneous stable reference addresses memory; speed and unstable positions do not. |
| 25 | b retained | Failed query is unavailable evidence, not a successful empty set. |
| 26 | d retained | Visible default scope and aligned claim preserve useful guidance without hidden population restrictions. |
| 27 | c retained | Executed global-top-two then East versus East then top-two; outputs E1 versus E1/E2. |
| 28 | a retained | Correct computation and lookup do not validate denominator interpretation/recovery; original nested-model sources match. |
| 29 | rubric retained | Inspection versus maintained selection is distinguished; persistent comparison alternatives are accepted. |
| 30 | rubric retained | Explore/filter are keyed to state changes; dragging is technique, not analytical meaning. |
| 31 | rubric retained | Ancestry, mark unit, subset scope, and recovery are four separable concrete criteria. |
| 32 | rubric retained | Missing pet values are intentional; task asks for a design, not a classification unsupported by the scatter. |
| 33 | rubric retained | Pending, successful empty, failed, and stale-context handling are correctly distinguished. |
| 34 | rubric retained | Interpretation and reproducible evidence state are distinct; identities and representation settings are included. |
| 35 | rubric retained | Selected participant rate is 58/90=64.444...%, not the 45% unweighted site mean. |
| 36 | rubric retained; prompt revised | Full chain A-B-C-D exists; removing B isolates A. “Every node and edge” now avoids graph-theoretic ambiguity. |
| 37 | rubric retained | West is higher at exactly days 2,3,4; days 1 and 5 refute the full-period claim. |
| 38 | rubric retained | Equivalent predicates, non-color output, shared IDs, and clear-selection scope all address stated barriers. |
| 39 | rubric retained | Alpha overall 37/45, Beta 16/25; complex-only 1/5 versus 3/5. A filter changes the summarized group, not outcomes. |
| 40 | rubric retained | Department membership plus monthly loans yields deduplicated object IDs; heterogeneous units and saved state are explicit. |

## Recalculation evidence

Read-only Python used Fraction arithmetic, explicit predicate evaluation, sorting, and breadth-first reachability from the actual JSON stimuli:

- 09: L passes (1150<=1200,12<15,2>=2); O passes (1200<=1200,14<15,2>=2). Each of M/N/P fails a different condition.
- 16: 3/5, 2/5, and 3/8 match the three distinct rates stated in feedback.
- 23: 40/100×200=80 and 40/50×200=160 pixels.
- 27: global top-two is W1,E1; restricting to East leaves E1. East's top-two is E1,E2.
- 35: pooled=58/90=29/45=64.444...%; equal-site average=(20%+70%)/2=45%.
- 36: full BFS finds A-B-C-D; removing B and incident edges produces no A-to-D path.
- 37: independently compared all five observed pairs; West wins only [2,3,4].
- 39: Alpha=(72+2)/(80+10)=37/45; Beta=(8+24)/(10+40)=16/25. Complex rates are 2/10=1/5 and 24/40=3/5. All rounding in the model is correct.

## Sources, graphics, and invariants

Every source URL was matched to lectures.json, including actual week and slide label, not merely existence of the anchor. Source content supports the relevant principles; derived examples are original applications, not claims of quoted lecture arithmetic. W9:47 specifically supports visible primary evidence with tooltip-only secondary detail; W8:10/16 supports task-based validation; W10 supplies the detailed interaction/accessibility principles.

All 11 synthetic stimuli match prompts: 2 scatterplots, 1 horizontal bar chart, 1 network, 1 line chart, 6 tables. Time units, pre-interaction states, geometry assumptions, and absent pet-policy values are disclosed. Unsupported outlines, shapes, and interactions are hypothetical designs, not claims about rendered graphics. Stimulus notes do not reveal the required computed answers.

After edits: 40 questions, 28 MCQs/12 written; foundation 8+2, intermediate 12+4, difficult 6+4, challenge 2+2; keys a/b/c/d each 7; 29 cross-topic applications; all rubrics total 4. Every item passed the actual `validateQuestion` function, run read-only with Node type stripping. No global validator that writes files was invoked. Final JSON SHA-256: `f924afd0d7982921bfc1e514c628dfab2c9bd85d8baed7f6eef99ca9a238dbbd`.

No unresolved semantic blocker found. This review checks content and the documented renderer contract, not browser rendering or public access to course links. Difficulty remains an instructional judgment, not empirical calibration.
