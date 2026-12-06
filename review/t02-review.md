# t02 data abstraction: author review

Reviewed 2026-12-06. This is an author second-pass audit with a separate numerical calculation pass, not instructor approval or a claim of an independent reviewer.

## Scope and contract

- 40 original questions: 28 MCQ and 12 written.
- Foundation 8 MCQ + 2 written; intermediate 12 + 4; difficult 6 + 4; challenge 2 + 2.
- Seven correct keys each for a/b/c/d. Every MCQ option has misconception-specific feedback.
- Every written item has four one-point criteria, totaling four points. Equivalent correct descriptions/schema choices are allowed.
- Every item includes concept, relatedTopics, explanation and source references; 40 distinct concepts and prompts.
- 30 questions apply another topic. Examples: t02-07 directed links (t10), t02-17 sampling and spatial fields (t12), t02-22 temporal occupancy (t11), t02-27 aggregation bounds (t04/t07), t02-39 weighting and comparison validity (t07).
- 16 stimuli: ten tables and six actual charts/diagrams (two networks, one heatmap, one timeline, one bar chart, one scatter). All examples are synthetic.
- Only the assigned topic JSON/review paths are authored. No build, configuration, type, commit or publication changes.

## Sources and coverage

Read PLAN.md, CONTENT-CONTRACT.md and src/types.ts fully. Read guide-01 chapter 2, adjacent foundational material and guide-06 corrections/source notes. Read original W2:17-30,37-38; W3:5-9,14-47; W6:4. Inspected the original W3 PDF images for slides 21-28,40,47, including dataset structures, availability, attribute types and salary-table semantics. Read W8:8-15 for aggregation/evidence cross-applications.

Sources cover unit of analysis, semantics versus syntax, items/attributes/links/positions/grids, tables/networks/trees/fields/geometry, sets/lists/clusters, keys, nominal/ordinal/interval/ratio operations, transformations, cyclic time, static/dynamic availability and mixed units. Item/attribute distinctions are tested in the schema questions; t02-06 tests collection structure.

All source URLs and slide IDs were checked against sources/lectures.json. Source concepts are applied to original scenarios; the lectures are not represented as containing the synthetic numbers. The exercise-only currency conversion is supplied in the prompt, not a current exchange rate. No software-version claim is made.

Clarifications: alphabetic sorting creates a chosen display/index order, not intrinsic quality; graduate status does not automatically extend the undergraduate ladder; event rates are not necessarily participant proportions; storage as CSV does not preclude graph/field meaning.

## Per-question audit

Every key, all three distractors, the general explanation and each written criterion were reviewed under the stated assumptions.

| ID | Key / expected answer | Review and assumptions |
| --- | --- | --- |
| 01 | b: three visits, two students | Repeated people are valid events, not automatically duplicate rows. Item identity is explicit. |
| 02 | d: nominal identifier | Numeric syntax does not justify arithmetic or a quality ranking. |
| 03 | a: ordered responses | Equal distances and ratios of arbitrary codes are not supported. |
| 04 | c: 10°C difference | Celsius zero is a reference point, not absence; no absolute heat ratio claimed. |
| 05 | d: duration ratio three | Meaningful elapsed-time zero; common seconds conversion preserves the ratio. |
| 06 | a: set, list, clusters | Selection needs membership, itinerary needs order and revisits, and profile groups express similarity. Co-membership is not direct-service linkage or geometry. |
| 07 | b: direct B-to-C service | Direction follows the displayed arrow. Equal node sizes and schematic distances encode no counts/geography. |
| 08 | c: polygon geometry, temperature field | Mapping and numeric coordinates alone do not change these meanings. |
| 09 | c: region-month composite key | Neither field alone is unique; count is a value, not a guaranteed key. |
| 10 | a: parsed temporal differences | Time-zone/date semantics matter. String lengths and arbitrary codes do not measure elapsed time. |
| 11 | d: order, no equal-size-gap inference | Equal screen spacing does not upgrade an ordinal measurement. |
| 12 | b: ordinal bands and detail loss | Explicit half-open bands; words can be ordered and final open-ended band is not equal width. |
| 13 | a: alphabetic display order only | Corrects overly broad interpretations of nominal-to-ordinal sorting. No quality evidence exists. |
| 14 | c: static collection | Animation, temporal meaning and availability are separate distinctions. |
| 15 | b: directed edge-list network | CSV syntax does not remove links; geography and hierarchy constraints are not supplied. |
| 16 | d: scalar versus vector | Temperature is one value; velocity has magnitude and direction. Drawn arrows need not be graph links. |
| 17 | d: sampled scalar field | Grid positions are spatial. Point samples do not establish constant square interiors. |
| 18 | b: cyclic weekly order | Day of week repeats and is not a unique full date or ratio measurement. |
| 19 | c: B=$60,000, difference $5,000 | Fixed supplied conversion; nominal-pay conclusion only, not purchasing power. |
| 20 | a: 0.15 events/resident | Distinct complainants are unknown; repeated events prevent a direct 15% participation inference. |
| 21 | b: 70 versus 40 minutes | Two matches for each S1 visit and one for S2. No unmatched records; multiplicity is fully specified. |
| 22 | a: three started, one present | At 25, A and C have left under [start,end); B remains. |
| 23 | d: $20/transaction, $30/customer | Complete records and customer set provided; different units imply different denominators. |
| 24 | c: linked boundary geometry | IDs and totals alone contain no shapes. Sort/order/arbitrary links cannot recover them. |
| 25 | c: obtain semantics | Codes 0,1,2 might be labels, ordered levels or counts. Type cannot be inferred from column name alone. |
| 26 | d: station-month summary | Year included in month key. Aggregation loses the hourly sequence and changes the item. |
| 27 | a: 75%; mean in [2.5,12.5) | Lower bound attained; upper excluded. Midpoints are assumptions; majority below threshold does not bound mean below it. |
| 28 | b: 3 to 6 endpoint transitions | Counts bound but do not identify links. Prompt excludes intermediate-trip counts to prevent an unbounded-flow interpretation. |
| 29 | written: ID/rating/duration | Four criteria check types, permitted operations and why averaging identifier codes is meaningless. |
| 30 | written: table/field/geometry | Multiple compatible structures; boundary data must be additional. A CSV is not a semantic restriction. |
| 31 | written: 0.5 and 37.5% | Distinct-unit numerator is three; repeated U1 event only changes event rate. |
| 32 | written: 50°F,68°F; differences and ratios | Formula supplied. 10°C/18°F differences versus raw ratios 2/1.36 illustrate interval-scale limitations. |
| 33 | written: exits 25,35; occupancy one | Complete uninterrupted durations justify addition. Criterion explicitly checks this assumption. |
| 34 | written: date key, weekday cycle | One library and one observation/day specified. Grouped weekday summaries cannot reconstruct exact Mondays. |
| 35 | written: conditional ordering | Undergraduate ordering and equal time gaps are distinct assumptions; program level/stage alternative permitted. |
| 36 | written: network not stated tree | D has parents B and C. Directed tree constraint is provided, so no unstated graph-theory definition is required. |
| 37 | written: irregular field samples | Points show coordinates, labels show temperature. No claim relies on unseen surface/color interpolation. |
| 38 | written: 40 versus 50 and 30 | Visit ID distinguishes equal-duration visits. Correct repair retains one consistent duration per ID. |
| 39 | written: pooled 54.44%,77.78%; equal means 70% | Group means weight categories, pooled rates weight cases. Case mix and opposing category rankings qualify comparisons. |
| 40 | written: preserve movements and trip IDs | Minimal schema supports relationship and temporal tasks; trip-versus-segment granularity explicitly addressed. |

## Independent numerical checks

A separate read-only Python calculation used Fraction, direct enumeration and interval-membership logic. No answer was accepted solely because it appeared in a model answer.

- 01: three rows; two unique student IDs.
- 04-05: 20-10=10°C; 18/6=3.
- 19: 50,000*(6/5)=60,000 USD; minus 55,000=5,000 USD.
- 20: 150/1,000=3/20=0.15 events/resident.
- 21: original 10+20+10=40; joined 2*10+2*20+10=70.
- 22: three start times <=25; only one interval satisfies start<=25<end.
- 23: total 60; 60/3=20 per transaction; 60/2=30 per customer.
- 27: 6/8=75%; minimum mean=(6*0+2*10)/8=2.5; supremum=(6*10+2*20)/8=12.5, unattainable. Midpoint estimate=7.5; six 9s and two 19s yield 11.5, disproving the majority-implies-mean claim.
- 28: enumerate x=A-to-B and y=B-to-A with 6-x+y=3 and 4-y+x=7. Feasible pairs (3,0),(4,1),(5,2),(6,3); bounds are tight.
- 31: four events/eight units=0.5; three unique units/eight=3/8=37.5%.
- 32: 1.8*10+32=50; 1.8*20+32=68; differences 10 and 18; ratios 2 and 34/25=1.36.
- 33: 5+20=25, 20+15=35; occupancy at 30 is one.
- 36: indegree(D)=2; all other non-root nodes have one incoming edge, and no directed path returns to its origin.
- 38: per-visit total=40; row sum=50; distinct-value sum=30.
- 39: A=49/90=54.444...%; B=70/90=77.777...%; equal-category means both 7/10. A wins category I (90% versus 80%); B wins II (60% versus 50%).

## Renderer and limitations

Horizontal bars use quantitative x labels and zero baseline. Heatmaps have exact values and a shared sequential scale; no diverging palette is implied. Networks use only declared directed edges and equal-size schematic nodes. Scatter positions represent physical coordinates; readings use labels, not an unsupported mark or palette. Timeline colors are irrelevant. Each stimulus note declares synthetic provenance without supplying the requested result.

Schema, source IDs, counts, key balance, criterion weights, cross-links and stimulus dimensions were checked from the files. Whole-app/browser tests and independent external review remain with the main agent. Public accessibility of course-deck links was not verified.
