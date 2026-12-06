# t12 author review: geography

Reviewed 2026-12-06. Scope: `src/content/topics/t12.json`, 40 original practice questions. No claims about actual exam questions or instructor approval.

## Sources and coverage

Read PLAN.md, CONTENT-CONTRACT.md, and src/types.ts fully; read guide-03 chapter 12 and relevant chapter 11 material fully, and guide-06 coverage/correction notes. Read original W11 lecture text, especially 30-55, plus W6 109-110, W12 41-47 and 11-18, W8 2, W10 7 and 11-13, and W7 16-17/26.

Visually inspected original PDF slides W11 34,35,48,49,50; W12 41-45; W6 109-110, because extracted text alone omits their figures. These included projection examples, proportional symbols, population patterns, and the changed legend example. Inspection used in-memory PDF rendering without writing source copies into the repository. Published questions use original synthetic data and diagrams; no copyrighted screenshot is redistributed.

Coverage: when maps help; point/line/polygon/field structures; equal-area and conformal properties; limited distance guarantees; schematic connectivity; choropleths; count, population, and area denominators; proportional-symbol area; cartograms; geofacets; geographic small multiples; shared classification; missingness; tiny regions; overlap; color semantics; semantic zoom; aggregation; individual-level and causal inference limits; boundary change; linked-filter denominator changes; geographic access; temporal growth.

Guide-level cautions about missingness, small denominators, aggregation boundaries, and ecological interpretation are applied through original arithmetic and designs. Source URLs anchor the corresponding lecture principles; they do not claim that the lecture contains the synthetic examples, formal statistical methods, or exact model answers. The sphere-to-plane distinctions are stable conceptual knowledge, not software-version claims.

## Mechanical validation

- Exactly 40 stable unique IDs: t12-01 through t12-40.
- 28 MCQs and 12 written questions; correct option positions a/b/c/d each appear seven times.
- Difficulty/type quotas: foundation 8+2, intermediate 12+4, difficult 6+4, challenge 2+2.
- 12 stimuli: 6 tables, 2 networks, 2 scatterplots, 1 horizontal bar chart, 1 heatmap. Six chart/diagram stimuli exceed the required minimum.
- 37 questions use genuine cross-topic applications; none links to itself.
- Required fields, source records, four stable options, all feedback, 2-4 criterion rubrics totaling four positive integer points, rectangular tables/heatmaps, graph endpoints, and coordinates in [0,100] checked.
- All lecture URL deck and slide IDs validated against lectures.json. No em dashes.
- Final read-only integration check: all 40 items passed the actual application `validateQuestion` function, and every source label matched its anchor's actual week and slide or slide range.
- All stimuli identify synthetic provenance. The bar chart labels its quantitative horizontal axis. Scatter size means area, not radius. Networks use equal-sized nodes and schematic coordinates. No rendered map, diverging palette, missing-value glyph, or literal color is assumed; these appear only as clearly described hypothetical designs.

## Item-by-item semantic audit

Every key and every distractor was checked. Written model answers were matched to the prompt and all rubric criteria, with equivalent valid reasoning permitted.

| Item | Key/type | Verification |
| --- | --- | --- |
| 01 | d | Facility gaps require location; totals, ranks, and nonspatial associations need not. |
| 02 | a | Points/lines/polygons/fields match stops/routes/zones/travel-time surface. |
| 03 | c | Equal-area supports land-area comparison without promising shape or distance. |
| 04 | b | Conformality preserves local angles, not global area or all distance. |
| 05 | a | Population denominator matches requested visit intensity; event rate is not unique participation. |
| 06 | d | Fourfold area requires doubled radius: 4 to 8 pixels. |
| 07 | b | Cartogram area means the specified thematic population, not land area. |
| 08 | c | Approximate geography plus monthly small charts is a geofacet; no exact-distance guarantee. |
| 09 | b | Explicit A-B and B-C links support the two-link path. Geometry does not establish time, geographic direction, or missing edges. |
| 10 | c | Horizontal aligned bars answer magnitude ranking; no automatic normalization or causal inference. |
| 11 | a | South count=1,000 exceeds 600; North rate=200 exceeds 100 per 1,000. Repeat visits prohibit unique-person percentage. |
| 12 | d | Scatter position encodes measures; district identity does not make coordinates geographic. |
| 13 | c | Shared color/value mapping supports absolute cross-year comparison; independently fitted maps do not. |
| 14 | b | Nonreporting is unknown, not verified zero or unlabeled imputation. |
| 15 | d | Inset/ranking improves visibility of tiny high-rate regions without changing data. |
| 16 | a | Hypothetical signed deviation has meaningful zero; diverging palette centered there is appropriate. |
| 17 | a | Dense near-coincident symbols require inspection aids; no zero-value inference from occlusion. Layout is a local planar coordinate scatter, not a claimed projection. |
| 18 | d | Regional averages do not prove individual relationships, including their direction. |
| 19 | c | Horizontal grouping gives 8/8, vertical 16/0, with total fixed at 16. |
| 20 | b | Center-to-location guarantee does not extend to all pairs or area. |
| 21 | d | Pooled percentage=130/1000=13%; unequal population weights invalidate 25%. |
| 22 | b | New rates 20% and 11%; sensitivity is demonstrated without claiming a long-run probability difference. |
| 23 | c | Rate 30 to 60 doubles despite same category color; no inferred intent. Class intervals are explicitly half-open. |
| 24 | a | 142/100=1.42 boardings/person; participation requires distinct riders. No specific repeat-rider distribution is recoverable. |
| 25 | b | A-C-D takes 4 minutes versus 16; no transfer time is explicitly assumed. No drawn A-D edge exists. |
| 26 | d | A has 600/km² and 100/1,000 people; B has 100/km² and 400/1,000 people. |
| 27 | a | Land-area fractions are not observed event/population fractions; exact common-boundary comparison needs finer data for both. |
| 28 | c | Selected-age numerator can use either denominator only if the full unit is truthful; age-specific title requires matching population. |
| 29 | written | Geographic gap map versus quantitative workload ranking; both choices justified by task. |
| 30 | written | Travel-time field retains reference origin and estimated-measure semantics. |
| 31 | written | Proposed area ratio=81 versus data ratio=9; corrected radius=9; limitation remains after repair. |
| 32 | written | Year-relative top-quarter rank categories cannot support absolute rate inference; retains rank separately. |
| 33 | written | Distinguishes population area from repeated temporal charts and qualifies geographic sacrifices. |
| 34 | written | Region aggregates to site records is semantic zoom; current extent and data level both need cues. |
| 35 | written | River barrier motivates network travel measure; representation and mode/availability caveats fit access task. |
| 36 | written | Local 80%,20%,50%; pooled 50%; uniform regional value hides internal gaps. |
| 37 | written | Raw volume, per-person event intensity, and distinct-person engagement are separate quantities. |
| 38 | written | Impossible global preservation rejected; equal-area and reference-distance alternatives serve separate tasks. |
| 39 | written | Revision addresses geographic association, aggregation level, and causality separately; no claim of individual mechanism. |
| 40 | written | Volume +50%, per-person intensity -50%; both compatible, neither measures individual enthusiasm. |

## Independent arithmetic

Recalculated from inputs using Python Fraction arithmetic and separate geometric checks:

- 06: (8/4)²=4, matching 400/100. Radius 16 would yield an area ratio of 16.
- 11: 600×1000/3000=200; 1000×1000/10000=100.
- 19: north=8+0=8, south=8+0=8; west=8+8=16, east=0+0=0; grand total=16.
- 21: (40+90)/(100+900)=13/100; the incorrect unweighted mean is (40%+10%)/2=25%.
- 22: 2/10=20%; 11/100=11%; increases are 10 and 1 percentage points.
- 23: (60-30)/30=1=100%; absolute difference=30 per 1,000.
- 24: 142/100=71/50=1.42 events/person; no unique-person count follows.
- 25: 8+8=16 minutes; 2+2=4 minutes.
- 26: A density=600/1=600/km², population rate=600×1000/6000=100; B density=400/4=100/km², population rate=400×1000/1000=400.
- 27: a 20% area transfer supplies no exact event/population transfer without distribution assumptions. No fabricated numeric estimate is provided.
- 31: data ratio=450/50=9; original area ratio=(27/3)²=81; corrected ratio=(9/3)²=9.
- 36: 80/100=.8, 20/100=.2, 400/800=.5; pooled (80+20+400)/(100+100+800)=.5.
- 40: +50,000/100,000=+50%; rates 100,000/10,000=10 and 150,000/30,000=5; (5-10)/10=-50%.

## Caveats

No application/build/config/type edits, publication, commits, or screenshot copies. Content was checked against the renderer contract, not a running UI. Source IDs were checked locally; public access to course links is not guaranteed. Fine-grained spatial aggregation and causal examples are instructional applications of course principles, not fabricated claims about exact slide wording. All map-specific unsupported features are hypothetical descriptions, while the supplied schema-compatible graphics remain truthful.
