# t14 author review

Status: complete and ready for independent review. Exactly 40 original questions, t14-01 through t14-40. No actual-exam claims.

## Contract checks

- 28 MCQs, 12 written; correct keys a/b/c/d each occur 7 times.
- Foundation: 8 MCQ + 2 written; intermediate: 12 + 4; difficult: 6 + 4; challenge: 2 + 2.
- All questions have concept, explanation, genuine relatedTopics and official source URLs. All 40 apply another topic; links span t02/t03/t04/t05/t06/t07/t08/t09/t11.
- 18 meaningful synthetic stimuli: 13 tables and 5 charts/diagrams (1 bars, 1 network, 1 scatter, 2 lines).
- All written rubrics have four concrete one-point criteria. Prompts explicitly request every scored component; equivalent correct reasoning is permitted.
- Main bank validator: 560 questions, 14 topics, zero errors; no t14 warnings.

## Sources and executable checks

Read PLAN.md, CONTENT-CONTRACT.md, src/types.ts, guide-04 tools chapter, Intro to Altair slides, transformation slides/notebook, interaction notebook, both D3 workshop READMEs and relevant JavaScript (scales, data conversion, joins, brush handling, cumulative/reference calculations). Question URLs point to the supporting official Altair/D3 documentation, browsed during authoring.

Syntax-sensitive questions use Altair 5.5 or D3 7.x scope. Installed Altair 5.5.0 successfully compiled seven representative specifications: conditional opacity/interval selection, bound parameter/filter, guarded calculate, grouped cumulative window, deterministic row numbering, fold, and joinaggregate. The default Python process had an architecture mismatch; rerunning the same installed environment natively with arm64 resolved it. No package/environment changes were made.

D3 API claims were checked against official documentation. Independent arithmetic used Python standard-library calculations. Full D3 browser interaction execution is not claimed.

## Item-by-item semantic audit

Checked each key, all three distractors, explanations, source support, assumptions and every written criterion.

| IDs | Verification |
| --- | --- |
| 01-04 | Grammar roles; numeric identifiers can be nominal; scales differ from axes; band position differs from categorical color. |
| 05 | String lexical order is 100,12,9; numeric order is 9,12,100. |
| 06-08 | Opacity preserves rows; add_params registers state; stable unique keys survive reordering. |
| 09 | Means: North (6+10)/2=8; South (4+6)/2=5. Zero baseline is explicitly requested. |
| 10 | Author-time pandas preprocessing does not itself require viewer-time Python. Runtime dependencies remain explicit. |
| 11-12 | Width 50/100*400=200 px. SVG y(40)=180; height=300-180=120 px. |
| 13-14 | Parse then chronologically sort line input; folding two fields across two rows produces four rows. |
| 15 | Joinaggregate preserves four trials; group means 5,5,10,10; ungrouped mean 7.5. |
| 16 | Upper denominator 50 yields 20/50=.40; lower denominator 100 yields .20. Diagram arrows match transform order. |
| 17-18 | Inclusive x-only brush selects B,C. Keyed update A,C; enter D; exit B. |
| 19-21 | .0% formats .25 as 25% without rescaling; old mark attributes need recomputation; one path can bind one series array with datum. |
| 22 | (150-50)/10=10 and (350-50)/10=30 minutes. |
| 23 | Prefixes D:62,121,179; R:60,120,180; gaps +2,+1,-1; last-lap difference -2. |
| 24 | Final gap +1 means behind; 4-1=3 seconds gained over laps 2-3; difference-of-prefixes invariant verified. |
| 25-26 | Rates 30,undefined,30; guarded division preserves missingness. Layer/facet alternatives accepted with consistent comparison scales. |
| 27 | Score ranks 1,1,3,4; three top ties defeat exact-two selection. Row numbers plus deterministic unique tie-break meet it. |
| 28 | A cumulative day 3=4+7+3=14; filter-first gives 10; unpartitioned total 35. |
| 29-31 | Pixel 25 is a band gap; local pointer 200/5=40 needs no second margin correction; explicit ordinal domains preserve identity. |
| 32-33 | Estimated lap remains in downstream totals. Empty-false selection matches no rows initially/after clearing; overview remains available. |
| 34 | Mean row rates=(.9+1/90)/2=45.5556%; ratio of sums=10%; late-only=1.1111%. |
| 35-36 | Reproduction requires inputs/code/runtime and artifact testing. Old brush maps to data [20,50], resized pixels [200,500]; feedback guard required. |
| 37 | x bounds 20,60; inverted y endpoints 60,20 normalize to 20,60. Inclusive intersection selects A,B,C. |
| 38 | New A-B gaps: 1-(-1)=2 and 3-4=-1; lap-3 gain=3. Display filter does not reset history. |
| 39 | Full-history displayed totals 10,14; selected-days totals 2,6. Sort/partition/grain explicitly covered. |
| 40 | Duplicate values cannot identify A/B; missing is not zero; pixel/data distinction requires an independently tested conversion. |

## Graphic and source qualifications

Bar questions use horizontal single-hue rendering and a common quantitative x-axis. The SVG vertical-bar example is explicitly hypothetical. Scatter questions depend only on labeled x/y values. Lines use named series and explicit signs, with no palette or upward/downward semantic assumptions. Network positions are arbitrary; arrows encode processing order. No notes reveal keys.

Corrected workshop overgeneralizations: static precomputed data can deploy without Python; missing cumulative increments are not observed zeroes; estimated increments affect later cumulative totals; D3 CSV parsing assumptions are not generalized to all Vega-Lite URL loaders. No latest-version claim or unsupported renderer feature is required.
