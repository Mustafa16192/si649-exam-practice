# t08: independent semantic review

Reviewed 2026-12-06 by the content worker who authored t09/t10, independently of the t07/t08 author. This is an independent agent review and separate recomputation, not an assertion of human instructor approval.

## Result

Reviewed all 40 questions, including every key, all 112 MCQ options and explanations, all 12 model answers and rubrics, source meanings, assumptions, cross-topic links, and all 10 synthetic stimuli. No incorrect MCQ keys or numerical answers were found. Three questions received the concrete corrections or clarifications listed below. IDs, question types, difficulty assignments, correct option IDs, rubric point totals, and stimulus data were preserved.

The original author review files already existed. Both JSON files had 40 complete questions and their hashes remained identical across two reads separated by the source and semantic review, before any mutation. This avoided editing an active draft. All corrections used apply_patch and were confined to the newly authorized t07/t08 JSON files; the original authors' review notes were not changed.

## Concrete corrections

| ID | Finding | Correction |
| --- | --- | --- |
| t08-10 | The fourth rubric point assessed desirability, while the prompt asked only about raw equality. | Explicitly asked whether equal normalized results imply equal desirability for a buyer. |
| t08-24 | The fourth criterion asked for mitigation or a tradeoff, but the prompt requested only a limitation. | Added a mitigation or reason for accepting the tradeoff to the prompt. |
| t08-36 | The rubric required D as the dominance witness for both B and C, although B also validly dominates C. | Accepted any valid witness for B and C; the criterion explicitly allows D-B with either D-C or B-C. The nondominated answer A,D is unchanged. |

## Source and renderer verification

Reopened guide-02.md chapters 7 and 8 in full, and read the complete W8 and W9 original lecture text in sources/lectures.json. Relevant W10 identity, filtering, comparison-state, and feedback slides were already read directly for t09. Used guide-06's correction notes to avoid treating the rounded lecture lie-factor example as exact original measurements. Exact labels and deck/slide anchors were matched programmatically to the manifest, then their semantic relevance was checked while reading each question.

All 90 source references resolve to the exact locally supplied lecture identities and support the associated topic. Arithmetic, geometric rules, dominance, and binary dependency exercises are explicitly supplied or derived in the questions; they are not presented as copied lecture examples or actual examination questions. Study-order controls follow the guide's controlled-comparison clarification rather than a claim that the lecture quotes that exact procedure. No source URL correction was needed.

Read Figure.tsx without modifying it. Bar baselines, horizontal axis semantics, exact numeric labels, line-series legend behavior, ordinary scatter coordinates, and shared heatmap color domains match the question assumptions. Unsupported redraws, radar charts, parallel coordinates, glyphs, and projection behaviors are described hypothetically. Synthetic provenance notes do not give the keyed conclusions. This worker did not claim a browser screenshot review; the main agent supplied the t07-21 rendered-axis finding and is handling SVG labels.

## Every-question audit

The following audit was performed against the full JSON, including all option explanations and written criteria, rather than accepting the author's review table as evidence.

| Question | Key/type | Independent semantic check |
| --- | --- | --- |
| t08-01 | a | Key a distinguishes200,000 records from50 attributes. Large n and large p are separate representation problems. |
| t08-02 | b | Key b matches the literal scatter axes and record unit. No extra attribute, manufacturer, or aggregate encoding is present. |
| t08-03 | c | Key c follows min-max with nonzero range. Normalized maximum is neither1kg, universal goodness, nor raw cross-column equality. |
| t08-04 | d | Key d is supported by W9:41. Components are derived linear combinations; score plots can still show record points. |
| t08-05 | a | Key a follows one polyline per record. The other options confuse record profiles with time, aggregate summaries, or correlations. |
| t08-06 | b | Key b supports absolute comparison. Independent panel scaling could support another task, but secret rescaling cannot preserve numeric equivalence. |
| t08-07 | c | Key c reflects unequal feature salience and limited precision. A glyph neither guarantees equal precision nor distance preservation. |
| t08-08 | d | Key d uses the course's feature-selection distinction: rows stay, original columns are removed, and no new combined coordinates are formed. |
| t08-09 | written, 4 points | Written criteria accept justified profile views and separate their limitations from those of a pairwise scatterplot. |
| t08-10 | written, 4 points | Both coordinates independently0.5. Added desirability explicitly to the prompt because the fourth rubric point already required that distinction. |
| t08-11 | a | Key a: choose(8,2)=28. Other values count attributes, ordered pairs, or all matrix cells. |
| t08-12 | b | Key b: Q alone satisfies all three inclusive conditions. Exact heatmap cells support the result without relying on color judgments. |
| t08-13 | c | Key c describes a hypothetical axis reordering. Data can remain fixed while radar geometry changes; area is not a justified total score. |
| t08-14 | d | Key d assigns position to the precise primary pair and weaker channels to supporting attributes. It does not assert unsupported rendered marks. |
| t08-15 | a | Key a exposes adjacent price-mileage segments. Legend order or another pair's crossings cannot substitute for the intended relationship. |
| t08-16 | b | Key b changes mapping, not data. Axis reversal is explicitly hypothetical; no unsupported rendered reversal is assumed. |
| t08-17 | c | Key c: W alone passes. U violates strict mileage, V price, X age; inclusive boundaries and measurement units are explicit. |
| t08-18 | d | Key d honors tooltip-only interaction and visible essential criteria. The other proposals require forbidden controls or hidden qualification information. |
| t08-19 | a | Key a:65+22=87% retained variance; all components sum100%. Predictive accuracy and causal importance are unsupported. |
| t08-20 | b | Key b asks about distance meaning and distortion. MDS coordinates are not necessarily original attributes and colors cannot force exactness. |
| t08-21 | c | Key c supports local investigation and robustness checks. Synthetic illustrative coordinates do not certify global ratios or natural classes. |
| t08-22 | d | Key d: first values normalize to0,1/99,2/99. The maximum compresses their color range but does not map all to exact zero. |
| t08-23 | written, 4 points | Written rubric correctly distinguishes absolute panel comparison from local variation and requires disclosure of independent ranges. |
| t08-24 | written, 4 points | Added a requested mitigation or justified tradeoff so the prompt covers the existing fourth criterion. Tooltip-only and zero-match semantics remain valid. |
| t08-25 | written, 4 points | Independent Euclidean distances: dollars A1000,B10; thousands A1,B10. Model correctly treats scaling as implicit weighting. |
| t08-26 | written, 4 points | Scores independently F=-1/5,G=13/20. Coefficients, record scores and desirability are distinct; stimulus explicitly says no model fitted to two rows. |
| t08-27 | a | Key a: constant age gives0/0, so a declared convention is needed. It is observed constant data, not missingness or absence of a maximum. |
| t08-28 | b | Key b uses original prices for exact thresholds.96% total variance does not guarantee preservation of every threshold. |
| t08-29 | c | Key c: both rows map to[0,1], losing their20-degree offset. This transformation does not prove raw equality or missing data. |
| t08-30 | d | Key d rejects metric distances from nominal codes. Equal layout spacing cannot manufacture interval-scale dissimilarity. |
| t08-31 | a | Key a preserves the exhaustive task by checking full records; random samples do not guarantee every rare violation. |
| t08-32 | b | Key b identifies changed coverage when older listings are disproportionately excluded. Cleaner appearance is not evidence of representativeness. |
| t08-33 | written, 4 points | Written pair count independently190. Separate n/p remedies and explicit loss of rare records or relationships satisfy the rubric. |
| t08-34 | written, 4 points | Written evaluation checks performance per feature, not only averaged preference. A legend supplies semantics rather than equal salience. |
| t08-35 | written, 4 points | Written interpretation respects PCA versus t-SNE objectives and requires original-data/preprocessing/robustness evidence before class claims. |
| t08-36 | written, 4 points | Frontier independently A,D; valid dominance edges are B-C,D-B,D-C. Broadened rubric to accept B-C as an alternative witness for C. |
| t08-37 | c | Key c follows the supplied inequality3>1+1. Extra dimensions and rotation cannot repair the Euclidean contradiction. |
| t08-38 | d | Key d verified by all four XOR rows and uniform pairwise marginals. No pairwise panel alone guarantees finding the combined dependency. |
| t08-39 | written, 4 points | Written answer distinguishes sample loss, omitted features, and projection loss, then performs exact checks before exploratory reduction. |
| t08-40 | written, 4 points | Written rubric preserves original-value eligibility and identity linkage while requiring justified similarity preprocessing and a checkable interpretation task. |

## Independent numerical and logical checks

A separate read-only Python calculation loaded the saved stimulus data and used exact rational arithmetic where possible, explicit predicates, Euclidean distances, all pairwise dominance comparisons, and binary marginal counts. This recalculated the answers independently of the prose keys.

| Items | Verified result |
| --- | --- |
| 10,11,12 | Both min-max coordinates1/2;8 choose2=28 pairs; Q alone satisfies all normalized thresholds. |
| 17,19,22 | W alone meets strict/inclusive original constraints;65+22=87%, all components100%; normalized column0,1/99,2/99,1. |
| 25,26 | Euclidean distances in dollars A1000,B10; thousands A1,B10. Component scores F=-1/5,G=13/20. |
| 27,29,33 | Constant column gives undefined0/0; both temperature rows map to[0,1];20 choose2=190 pairs. |
| 36 | Complete dominance edge set B-C,D-B,D-C; nondominated set A,D. The extra B-C witness motivated the rubric correction. |
| 37 | Requested Euclidean distances violate3<=1+1, in any dimension. |
| 38 | All four records satisfy C=A XOR B; every two-variable marginal has all four binary combinations once. |

## Final contract checks and limits

- Exactly 40 questions: 28 MCQs and 12 written.
- Foundation 8+2; intermediate 12+4; difficult 6+4; challenge 2+2, with MCQs listed first in each pair.
- Correct option IDs a/b/c/d each occur exactly seven times.
- All written criteria have positive integer weights totaling four; every option has feedback.
- Ten synthetic stimuli: five tables and five charts (two scatterplots, two heatmaps, one bar chart).
- 34 genuine cross-topic questions, with no own-topic links.
- All IDs, source labels/anchors, schema fields, synthetic notes, and no-em-dash checks passed. No duplicate prompt across these 80 questions.
- Both banks passed the application's actual validateQuestion function via a read-only Node invocation after corrections.

Input SHA-256: `83c9e054bb447be00cfa95c39d3be32bd8ca0466e4cc1eac8e24dc15c9d591b8`.

Reviewed final JSON SHA-256: `b13161bddffb3c8a8d7cfae0599cd6115a78eb98189f6fb8d25bafab2621f5b9`.

No remaining blocking content issue was identified in this review. Difficulty is an authored classification rather than empirical calibration. Source sharing permissions, full-app integration, and deployment were not verified or changed. No application files, original author review notes, commits, or publication state were modified.
