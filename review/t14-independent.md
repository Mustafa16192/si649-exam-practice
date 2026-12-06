# Independent semantic review: t14 optional tools

Status: complete. Reviewed 2026-12-06 by the t07/t08 worker independently of Peirce. No blocking content, answer-key, numerical or API issue remains.

## Scope and handoff

Read all 40 questions, every option and its feedback, all 12 model answers/rubrics, all 18 stimuli, all related-topic applications and all source URLs. The initial audit was read-only. Mutations began after the coordinating user explicitly confirmed Peirce's final handoff; the completed author review also records readiness for independent review.

An early patch did not match the author's final prompt wording and applied no changes. The final author version was reread before making the two corrections below. The author had already clarified t14-34's requested calculation, so that item was left unchanged.

## Corrections applied

1. **t14-09, prompt:** explicitly asks learners to calculate both service means. The rubric already assigns a point to North=8 and South=5, but the prompt previously requested the chart specification and baseline without expressly requesting those calculations.
2. **t14-18, explanation:** distinguishes incoming data order in the update selection from existing DOM order. A keyed `selection.data` does not itself reorder existing DOM nodes; `selection.join` or an explicit ordering operation can do so. Membership and key d are unchanged. This distinction is verified in the official [D3 joining documentation](https://d3js.org/d3-selection/joining).

No keys, IDs, options, criterion weights, source URLs, types, difficulty allocations or stimuli changed. Only src/content/topics/t14.json and this review note were edited.

## Sources and API verification

Read guide-04's tools chapter in full, the content contract, types and current Figure.tsx. Consulted all 23 unique linked official documentation pages, covering:

- Altair encodings; parameters, conditions and filters; aggregate, joinaggregate, calculate, fold and window transforms; composition; HTML export.
- D3 linear, band and ordinal scales; axes and number formatting; CSV parsing; joins, attribute modification and pointer coordinates; line generation; brush events; cumulative sums; browser/CDN deployment.

Documentation was checked against the exact question claims, rather than treating an accessible URL as sufficient support. Representative references include [Altair parameters](https://altair-viz.github.io/user_guide/interactions/parameters.html), [Altair window transforms](https://altair-viz.github.io/user_guide/transform/window.html), [Altair saving](https://altair-viz.github.io/user_guide/saving_charts.html), [D3 linear inversion](https://d3js.org/d3-scale/linear), [D3 band scales](https://d3js.org/d3-scale/band), and [D3 pointer coordinates](https://d3js.org/d3-selection/events).

The live Altair documentation currently describes a newer release, while version-sensitive prompts explicitly scope themselves to 5.5. Therefore syntax was also checked using the installed **Altair 5.5.0**, with **Vega-Lite 5.20** through vl-convert. Sixteen independently constructed representative specifications validated and compiled: point/nominal encoding, conditional opacity, bound cutoff, grouped mean, fold, joinaggregate, both denominator/filter orders, guarded division, deterministic row numbering, grouped cumulative windows, linked empty-false filtering, aggregate/divide, both cumulative/filter orders, and layered threshold composition.

The compiled specifications were inspected to verify that empty=False appears on the detail predicate and conditional opacity has no filter transform. Standalone inline HTML was generated in memory and checked for the embedded runtime without external script tags. No files, packages or environment configuration were created for these checks. An initial inspection assumed a dictionary where Altair emitted a condition list; the inspection was corrected and passed. This was a test-harness issue, not a question or API failure.

D3 API behavior was verified from official documentation and independently recomputed arithmetic. This pass does not claim a new D3 browser-interaction execution or rerun of the main application's browser tests.

## Per-question independent coverage

Every row includes examination of the correct answer, alternative options or rubric, source support, assumptions and any stimulus.

| ID | Key/type | Result |
| --- | --- | --- |
| 01 | b | Data, point marks and quantitative encodings establish the stated observation grain; titles alone do not bind fields. |
| 02 | d | Integer district identifiers are nominal under the explicit unordered semantics. |
| 03 | a | Scale maps values; axis renders the guide. Axis calls do not set arbitrary circle positions. |
| 04 | c | Band scale supplies category starts and bandwidth; ordinal colors and invented dates do not satisfy the task. |
| 05 | c | CSV fields remain strings without conversion; numeric conversion, validation and comparator are appropriate. |
| 06 | a | Conditional opacity retains rows; neither zero replacement, filtering nor positional domain changes follow. Syntax compiled in 5.5. |
| 07 | d | add_params registers the variable and binding. Bound parameter/filter specification compiled. |
| 08 | b | Stable unique patient IDs preserve identity across reorder; mutable scores and indices do not. |
| 09 | written | North=8 and South=5; nominal y, aggregate quantitative x and zero baseline. Prompt now expressly requests the scored means. |
| 10 | written | Author-time pandas does not imply viewer-time Python. Saved browser behavior and remaining assets must be checked. |
| 11 | d | Reserve width is 50/100 times400=200 pixels; hypothetical pixel geometry is separate from renderer dimensions. |
| 12 | b | Reversed y scale gives top180 and height120. Vertical bars are explicitly hypothetical. |
| 13 | c | Parsing and chronological sorting precede line generation; scale/tick order does not reorder records. |
| 14 | a | Folding two fields in two rows gives four date-by-sensor rows with default key/value fields. |
| 15 | a | Joinaggregate retains four trials and attaches means5,5,10,10; aggregate changes grain. |
| 16 | c | Directed pipeline branches yield20/50=.40 and20/100=.20; transformation order determines denominator. |
| 17 | b | Inclusive x-only interval[2,4] selects B,C irrespective of y. Brush is described, not falsely depicted. |
| 18 | d | Update A,C; enter D; exit B. Explanation corrected to separate selection order and DOM order. |
| 19 | b | .0% displays0.25 as25% without changing stored values/domain; formatter syntax supported. |
| 20 | a | Existing cx attributes remain old numbers until recomputed; scale changes are not live attribute formulas. |
| 21 | d | datum(rows) binds one entire series to a single path; line receives the array. |
| 22 | c | Subtract pixel origin50 and divide by10: selected data interval[10,30] minutes. |
| 23 | written | Prefix gaps+2,+1,-1; final ahead by1 second differs from lap-3 gain2 seconds. Sign and equal lap count explicit. |
| 24 | written | D remains1 second behind, having gained3 over laps2-3; prefix-difference invariant and scope limits correct. |
| 25 | written | Rates30,undefined,30; guarded Vega expression compiles. Undefined denominator is not an observed zero. |
| 26 | written | Coherent layered/faceted alternatives with shared comparison scales and labeled24°C reference. Layered example compiled. |
| 27 | c | rank/dense_rank can include excess ties; row_number with unique secondary ID gives reproducible exactly-two selection. |
| 28 | d | A's full-history cumulative day3 is14; filtering after the grouped window retains day1's contribution. |
| 29 | b | Pixel25 is a padding gap; explicit band interval testing returns no category. Band scales do not supply continuous invert. |
| 30 | a | Pointer is already group-local;200/5=40. Adding/subtracting the margin again is erroneous. |
| 31 | d | Explicit shared category domain/range prevents encounter-order color reassignment. |
| 32 | b | Estimated lap2 remains in every downstream prefix. cumsum is not an imputation algorithm. |
| 33 | written | Shared interval parameter with empty=False filters only detail; initial/cleared predicates match no rows. Compiled predicate verified. |
| 34 | written | Unweighted shift mean45.5556%, pooled10%, late-only1.1111%. Author's final prompt explicitly requests both calculations. |
| 35 | written | Reproducibility requires executable code/spec, fixed input and runtime context; screenshot alone cannot preserve interaction. |
| 36 | written | Preserve data interval[20,50], redraw pixels[200,500], update marks/axes and prevent recursive programmatic updates. |
| 37 | a | Independently invert x and reversed y, normalize bounds and intersect inclusively: A,B,C. |
| 38 | c | Reference algebra gives A-B gaps+2,-1; lap3 gain3. Display filtering does not reset cumulative history. |
| 39 | written | Window-before-filter gives10,14; filter-before-window gives2,6. Defined sorting, grouping and grain are necessary. |
| 40 | written | Stable-ID join, explicit missingness and pixel-to-data inversion each receive a concrete behavioral test. |

## Independent numerical record

A separate read-only Python pass used Fraction and the saved stimulus values. Rechecked:

- Service means8,5; interpolation200px; reversed-axis top180px/height120px.
- Group means5,10 and ungrouped7.5; shares.40/.20.
- Selection B,C; keyed membership A/C continuing, D entering, B exiting.
- Offset brush[10,30]; local pointer40; resize data[20,50] to pixels[200,500].
- Lap prefixes62,121,179 versus60,120,180; gaps2,1,-1; latest difference-2.
- Three-second gain from gap4 to1; guarded rates30 and30 with undefined zero denominator.
- Store A cumulative14; band-gap exclusion at25.
- Row-rate mean41/90=45.5556%, pooled1/10=10%, late1/90=1.1111%.
- Rectangular intersection A,B,C; reference differences[2,2,-1], so displayed[2,-1] and lap3 change-3.
- Full-history displayed totals10,14 versus selected-days2,6.

All numerical/predicate assertions passed. Ranking ties, date ordering, fold cardinality and cumulative missingness were also reviewed semantically against the explicit data and documented operations.

## Final invariants and limitations

Post-edit validation passed: **40 questions,28 MCQ,12 written; difficulties10/16/10/4 with the exact type subquotas; seven correct IDs each; four-point written rubrics;69 references across23 official URLs; all40 questions have cross-topic applications.**

There are18 synthetic stimuli:13 tables and5 actual charts/diagrams (one bars, one directed network, one scatterplot, two lines). Table dimensions and graph bounds are valid. Actual bars are horizontal with quantitative x labels. Hypothetical pixel dimensions, vertical bars and brush overlays are clearly described. Network arrows show transform order; line labels and explicit sign conventions support interpretation. No unsupported palette/shape or hidden-legend assumption is required.

No remaining semantic/API/math finding blocks publication. Main-agent application, accessibility and deployment checks are separate from this content sign-off.

Final reviewed JSON SHA-256: cee1f5cfcb7aa3f938a01bb6f4e2e3f5d0fdca300133cdd6d72e3225bb1b0340
