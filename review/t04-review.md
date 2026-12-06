# t04 author review: marks, encodings, and chart choice

Reviewed 2026-12-06. All questions are original practice; no actual-exam claims are made.

## Sources and coverage

Read the complete plan, content contract, and types. Read guide-01.md chapter 4 and relevant chapter 2-3 context, plus guide-06.md corrections. Reviewed W5 slides 3 and 8-44, W6 slides 2-20, W3 slides 5-9, and relevant W4/W8 task and evaluation text in sources/lectures.json. Read sources/selection.txt, sources/problems.txt, and relevant marks/channels passages of sources/munzner.txt.

Coverage spans marks, channels, idioms, identity/magnitude, expressiveness/effectiveness, channel priorities, separability, discriminability, automated recommendations, area scaling, baselines, mixed units, missingness, histogram bins, box summaries/whiskers, violin density, scatter/line/bar/heatmap choices, composition, stacking, normalization, small multiples, network connection marks, and integrated design critique.

Supplementary official documentation was opened and verified on 2026-12-06:

- https://vega.github.io/vega-lite/docs/density.html supports estimated density, bandwidth, and the distinction between probability density and smoothed counts. Added to 17 and 26 for precise conceptual support.
- https://vega.github.io/vega-lite/docs/boxplot.html supports observed-value whisker endpoints within stated IQR cutoffs. Added to 16. The question states its convention rather than relying on a software default.

These questions test stable concepts and do not require API syntax or a particular software version.

## Structural checks

- Exactly 40 questions, IDs t04-01 through t04-40.
- 28 MCQs + 12 written; exact foundation 8+2, intermediate 12+4, difficult 6+4, challenge 2+2 quotas.
- Correct keys a/b/c/d = 7 each.
- All 112 option explanations and all required concept/relatedTopics/explanation/source fields are present.
- Every written rubric has four 1-point criteria, 4 points total; total written maximum = 48.
- 11 meaningful stimuli: 5 tables, 1 scatterplot, 1 bar chart, 2 line charts, 1 heatmap, 1 network. Six actual chart/diagram questions across five kinds.
- 35 questions apply another topic, with substantive links to data semantics, tasks, perception, color, integrity, networks, time, or geography.
- All synthetic notes, matrix dimensions, graph node coordinates/edges, numeric time units, and MCQ IDs checked.
- No duplicate prompts, em dashes, or all/none-of-above choices.
- All lecture document/slide IDs were checked against the supplied original-source JSON. Source files are cited, not redistributed.

## Question-by-question semantic audit

Every answer key, distractor explanation, assumption, written model, and rubric was reviewed.

| ID | Key / type | Verification |
| --- | --- | --- |
| 01 | a | A small visible circle can instantiate a point mark; position is its channel. Visible footprint does not force area-mark classification. |
| 02 | b | Two independent positions plus area and hue. Renderer uses area for size; units and nominal region are specified. |
| 03 | c | Scatterplot is an idiom; position, point, and library belong to other categories. |
| 04 | d | The prompt explicitly interprets an arbitrary nominal sequence as progression, making the expressiveness violation unambiguous. |
| 05 | b | Three distinguishable categorical hues preserve unordered identity; other options introduce unsupported magnitude/order. |
| 06 | c | Corrected arbitrary department rates to nonnegative shares partitioning one total, so the pie is semantically legitimate before comparing effectiveness. |
| 07 | d | Quantitative intervals differ from nominal travel-mode categories; touching bars are not used as the definition. |
| 08 | a | Zero follows from length-based magnitude comparison; exceptions for position-only charts remain explicit. |
| 09 | written | Rubric requires one record per mark and four mappings, with identity/magnitude distinctions; justified channel alternatives allowed. |
| 10 | written | Meaningful whole stipulated. Rubric distinguishes semantic validity from fine-comparison difficulty and asks for a mechanism-based alternative. |
| 11 | c | Fourfold value/area requires twice the radius: 12 pixels. Distractors represent radius/area confusions. |
| 12 | d | Intentionally truncated 90 baseline yields lengths 5 and 10, while data ratio is 100/95. Horizontal labels match renderer. |
| 13 | a | Missing week 3 is not zero or evidence of linear daily change. Endpoints remain valid observations. |
| 14 | b | Paired quantitative attributes motivate scatterplot; unlike-unit totals do not form a meaningful whole. |
| 15 | d | Half-open bins give 2,4,2; repeated values at 5 and a value at 10 exercise the boundary rule. |
| 16 | a | IQR 8, fence 30, observed whisker 29; fence/whisker/outlier/Q3 alternatives are distinguished. |
| 17 | b | Density is estimated; bandwidth can alter apparent peaks without changed observations. Width need not encode sample count. |
| 18 | c | Overlapping respondent categories are not a partition. Share of selections is allowed only with an explicit changed denominator. |
| 19 | a | Nonbaseline stacked components can be compared better with aligned starts; totals remain valid in a stacked view. |
| 20 | b | Heatmap structure and fine ranking are different priorities. Exact labels are acknowledged rather than pretending values are inaccessible. |
| 21 | c | Height/width integration contrasts with size/hue separability; does not claim all channels are independent or hue encodes exact quantity. |
| 22 | d | Automated choice uses semantic constraints, attribute priority, and grayscale delivery, not speed or colorfulness alone. |
| 23 | written | L = 100/30% repairs; M = 200/60%. Rubric distinguishes totals, proportions, and a task-justified view. |
| 24 | written | Nodes/links represent teams/collaborations; schematic position and constant node area carry no strength mapping. Weight additions require actual data. |
| 25 | written | Missing is not measured zero; correction preserves unknown values and does not invent interpolation. |
| 26 | written | Box summaries, histogram bin sensitivity, and violin bandwidth tradeoffs are correctly distinguished; alternatives accepted. |
| 27 | b | Geographic task reserves position, so a secondary magnitude channel can be justified; arbitrary layouts cannot substitute for geography. |
| 28 | a | Equal coarse bin counts do not determine uniformity, exact values, or number of modes. |
| 29 | d | Restricted position-only axis can expose a 0.3-unit difference; no bars/stems encode lengths from its lower bound. |
| 30 | c | Matching five-number summaries can conceal concentration differences. Constructed distinct datasets to confirm feasibility. |
| 31 | c | Ordered labels permit order but not equal interval claims; textual storage does not make them nominal. |
| 32 | d | Both absolute changes equal 20, but relative growth is 20% versus 100%; normalized indexing is explicitly labeled. |
| 33 | written | Mixed kWh/count units require separate comparison scales; paired relationship can use separate scatter axes. No causal overclaim. |
| 34 | written | Equal panel fill is 0.9 each but actual count ratio is 10; common scale serves cross-panel magnitudes. |
| 35 | written | Addresses category discriminability and grayscale independently, with a pair-focused redesign. No universal maximum number of hues is asserted. |
| 36 | written | Totals 20/200 give identical 10/80/10 relative frequencies; normalization removes workload magnitude intentionally. |
| 37 | a | Only the keyed design jointly handles signed profit, fine comparison, nominal division identity, and grayscale. Hypothetical design, not a rendered signed chart. |
| 38 | b | Remaining units 20,15,10 directly answer the specified absolute-slack task; share of all usage is a different quantity. |
| 39 | written | Strict under-$1,000 and inclusive at-least-12-hour boundaries preserved. Nominal manufacturer and ordinal warranty mappings do not invent magnitude/gaps. |
| 40 | written | Matrix-structure and precision tasks justify conditional choices. Rubric asks for comparable task tests and a tradeoff, not universal rankings. |

## Independent arithmetic and feasibility checks

A separate Python pass recomputed saved-stimulus results and explicit hypothetical formulas:

- 11: 6 × sqrt(100/25) = 12 pixels.
- 12: 95-90 = 5; 100-90 = 10; length ratio = 2; actual count ratio = 1.0526315789473684.
- 15: [0,5) contains 2,4; [5,10) contains 5,5,7,9; [10,15) contains 10,12. Counts 2,4,2 sum to 8.
- 16: IQR = 18-10 = 8; upper fence = 18 + 1.5×8 = 30; max observed upper-tail value <=30 is 29; 32 is beyond it.
- 23: L total 30+70 = 100 and share 30%; M total 120+80 = 200 and share 60%.
- 29: 99.4-99.1 = 0.3 units.
- 30: A = [0,9,10,10,11,19,20,21,29,30,30,31,40], B = [0,1,2,10,19,20,20,20,21,30,38,39,40]. With quartiles at indices 3,6,9 of these sorted 13-item arrays, both have [0,10,20,30,40] summaries despite different concentrations.
- 32: (120-100)/100 = 20%; (40-20)/20 = 100%.
- 34: 90/9 = 10, while 90/100 = 9/10 = 0.9.
- 36: A total 20, B total 200; both normalized bin vectors are [10%,80%,10%].
- 38: 100-80 = 20; 60-45 = 15; 200-190 = 10.

## Renderer and release caveats

The rendered bar is horizontal with explicit baseline 90 solely for critique. Scatter size is proportional area; group hue is categorical. Lines have named series and labeled time units. Heatmap values share a sequential scale and include exact labels; no question relies on a literal red/blue palette. The network uses equal nodes and schematic positions. Unsupported chart forms such as pies, violins, box plots, stacked bars, and threshold-guide designs are explicitly described hypotheticals rather than falsely attributed to a displayed stimulus.

Notes identify synthetic data and necessary conventions; none gives the keyed interpretation or numerical conclusion. Browser visual QA, accessibility, and integration remain the main agent's responsibility. No application/config/type modifications, commits, or publishing occurred.
