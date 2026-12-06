# t02 independent semantic review

Reviewed 2026-12-06 by the t03/t04 author after t02 authoring and its author-review file were complete. Independently reviewed all 40 items, every keyed answer and distractor explanation, all written rubrics/models, numeric results, graphics, assumptions, and source linkage.

## Findings and corrections

No incorrect MCQ key or arithmetic result was found. IDs, types, difficulty allocations, keys, and point weights were preserved.

1. **t02-34, grouping versus information loss:** The original prompt said to group Mondays but did not explicitly discard individual dates or define the retained summary. Grouping alone need not destroy detail. Specified that only seven weekday means are retained and the date-level records are discarded; aligned the model and comparison criterion to those means.
2. **t02-37, sampling-plan overclaim:** The displayed coordinates do not form a complete regular rectangular grid, but could be a subset of an underlying regular lattice. Replaced the categorical claim of an irregular sampling design with the distinction between an incomplete regular-grid subset and individually chosen sites. The rubric now accepts the justified observed conclusion without requiring an unstated sampling plan.
3. **t02-38, unnecessary hidden criterion:** The prompt already guarantees each visit's duration is unchanged across repeated tag rows. A correct repair can deduplicate by visit ID directly. Removed the requirement to perform an extra consistency check from the scored criterion, while retaining the useful optional check in the model answer.
4. **t02-39, prompt/rubric alignment:** Explicitly requested both unweighted category means and a comparison addressing case mix. Those were required by the original rubric but not clearly requested as separate deliverables.
5. **t02-16/17/30/37, source specificity:** Added directly inspected Munzner sections about fields, scalar/vector values, sampling, and interpolation. Original W3 field diagrams remain relevant, but the textbook provides more direct support for these distinctions.

Seven question objects changed, with four substantive wording/rubric corrections and four source additions (37 belongs to both). No content in other topics, application files, SVG, types, or configuration was changed by this independent pass.

## Source checks

Re-read chapter 2 in guide-01.md and its correction/source context. Read original W2:17-30,37-38 and W3:14-47 text, with W8 denominator and validation references. Independently rendered and inspected W3 PDF slides 21-28,40,47, which contain important image-only dataset diagrams and the salary example. The renders stayed in memory and were not added to the repository.

Read Munzner sections 2.4.3, 2.4.3.1, 2.4.3.2, 2.4.4, 2.6.1.4, and 2.6.1.5 for field/geometry distinctions, grids, sampling, and scalar/vector structure. Every lecture reference was checked against the supplied deck and slide-ID registry. The exercise exchange rate is expressly synthetic, not a current financial fact.

## Complete semantic checklist

| Item | Verified answer / rubric and independent finding |
| --- | --- |
| 01 | b: three visits and two people; repeat visits are not duplicate errors. |
| 02 | d: nominal identifier meaning overrides numeric storage. |
| 03 | a: ordered satisfaction categories do not provide equal gaps or meaningful code ratios. |
| 04 | c: Celsius difference 10 degrees; raw-value doubling is not an absolute-temperature ratio. |
| 05 | d: duration ratio 3 is meaningful and unit-conversion invariant. |
| 06 | a: set membership, ordered revisitable list, and similarity clusters preserve different meanings. |
| 07 | b: directed B-C edge is observed; equal node areas and schematic distances encode no extra attributes. |
| 08 | c: polygon geometry versus measured spatial field; file format does not determine semantics. |
| 09 | c: region-month pair is the stated key; individual fields and repeated counts fail uniqueness. |
| 10 | a: elapsed time uses parsed temporal semantics, not arbitrary code/string arithmetic. |
| 11 | d: drawn category spacing cannot establish equal physical-size gaps. |
| 12 | b: ordered bands retain order and lose exact within-band duration. |
| 13 | a: alphabetical ordering is chosen arrangement, not a quality measurement. |
| 14 | c: fixed historical data remains static while the display animates. |
| 15 | b: a CSV edge list can represent a directed network and link attributes. |
| 16 | d: temperature scalar, velocity vector; added direct field reference. |
| 17 | d: regular grid provides point locations with scalar values; no inference of constant interiors. |
| 18 | b: weekday has recurring cyclic order and is not a unique date key. |
| 19 | c: B converts to $60,000, $5,000 more, without a purchasing-power conclusion. |
| 20 | a: event rate 0.15 does not identify unique-complainant proportion. |
| 21 | b: student-key multiplicities inflate 40 minutes to 70; the join operation is defined in the prompt. |
| 22 | a: three starts and one present at 25 under the stated half-open convention. |
| 23 | d: $20 per transaction and $30 per customer; item definitions determine denominator. |
| 24 | c: regional attributes need linked boundary geometry for the requested filled-region map. |
| 25 | c: codebook/row meaning is required before interpreting 0/1/2 as categories, severity, or counts. |
| 26 | d: monthly aggregation changes items and loses hourly sequence; year is part of the key. |
| 27 | a: bin fraction 75%, attainable lower mean 2.5 and excluded supremum 12.5; all alternatives refuted. |
| 28 | b: tight A-to-B bounds 3 to 6; endpoint definition rules out ambiguity from repeated intermediate trips. |
| 29 | written: identifier, ordinal rating, and ratio duration operations are distinct and scored explicitly. |
| 30 | written: compatible table and field interpretations; building boundaries require geometry beyond sensor locations. |
| 31 | written: 0.5 events/unit versus 37.5% units participating; repeated U1 event affects only event frequency. |
| 32 | written: 50/68 Fahrenheit, differences 10/18, raw ratios 2/1.36; offset explains ratio limitations. |
| 33 | written: exits 25/35 and occupancy one; complete uninterrupted durations justify the derivation. |
| 34 | written: full-date key and cyclic weekday means; data-retention assumption now explicitly supports the lost-detail claim. |
| 35 | written: ordinal undergraduate stage does not imply equal elapsed years or a universal graduate successor; alternatives accepted. |
| 36 | written: D has two parents; removing a link would erase real semantics. Directed-tree condition is explicitly supplied. |
| 37 | written: scalar field samples do not form a complete regular grid; corrected unsupported inference about how sites were selected. |
| 38 | written: identity-based total 40; row sum 50 and distinct-value sum 30 are wrong. Valid repair no longer requires an unnecessary extra check. |
| 39 | written: pooled proportions and equal-category means checked; case mix and crossing subgroup rankings prevent universal quality ordering. Prompt now asks for all scored outputs. |
| 40 | written: movement key/links/endpoints plus trip granularity support both requested analyses without inventing links from geometry. |

## Independent calculations

A separate Python pass used exact fractions and enumeration from the saved final JSON rather than copying model-answer values.

- 01: 3 rows, 2 distinct student IDs.
- 04/05: difference 10; duration ratio 18/6=3.
- 19: 50,000 × 6/5 = 60,000; excess 5,000.
- 20: 150/1,000=3/20.
- 21: original sum 40; joined sum 2×10+2×20+10=70.
- 22: 3 starts by 25; only B satisfies start<=25<end.
- 23: 60/3=20 per transaction; 60/2=30 per customer.
- 27: 6/8=3/4; min mean 20/8=5/2; supremum 100/8=25/2; six 9s and two 19s give 23/2=11.5, disproving the majority-based mean claim.
- 28: feasible (A-to-B,B-to-A) pairs are (3,0),(4,1),(5,2),(6,3), so both bounds are attainable.
- 31: 4/8=1/2 events per unit; 3/8 unique units=37.5%.
- 32: Fahrenheit values 50 and 68; raw ratios 2 and 34/25.
- 33: exits 25 and 35; one active visit at 30.
- 36: indegrees B=1,C=1,D=2; D violates the one-parent condition.
- 38: by-ID sum 40, all-row sum 50, unique-duration-value sum 30.
- 39: A=49/90, B=7/9; both unweighted category means=7/10. A wins I (90% vs 80%); B wins II (60% vs 50%).

## Final invariants and limitations

The revised file passes count, ID, type/difficulty quota, key-balance, source, option, field, rubric, cross-link, and stimulus-structure checks: 40 questions, 28 MCQs, 12 written; seven a/b/c/d keys; integer criteria totaling 4 each. It has 30 cross-linked items and 16 synthetic stimuli, six of them actual charts/diagrams.

Horizontal bars, exact heatmap values, labeled scatter readings, equal network nodes, edge directions, and half-open timeline intervals match the documented renderer. No literal color, unsupported geometry, or hidden numeric label is required. The source-field sampling example is now explicit about what its three coordinates do and do not establish.

Course-link public accessibility and application/browser behavior were not separately tested in this content pass. The main agent owns integration and launch verification.
