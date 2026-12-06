# t08 author review: multivariate and high-dimensional views

Reviewed 2026-12-06. This is an author semantic/source audit plus independent recomputation of numerical and logical results, not a claim of a second human review.

## Delivery and contract checks

- Exactly 40 original questions, IDs t08-01 through t08-40.
- 28 MCQs and 12 written questions.
- Foundation: 8 MCQs + 2 written; intermediate: 12 + 4; difficult: 6 + 4; challenge: 2 + 2.
- Correct IDs a=7, b=7, c=7, d=7; all 112 options have misconception-specific explanations.
- Every written question has four concrete one-point criteria, totaling 4; justified equivalent designs are allowed.
- All 40 have concept, relatedTopics, explanation and source references. There are 90 slide references and 34 questions with cross-topic applications.
- 10 stimuli: 5 tables, 2 scatterplots, 2 heatmaps and 1 bar chart. Five are rendered charts across three chart kinds.
- Schema, IDs, quota counts, source-ID membership, unique prompts, option identities, positive integer rubric weights, dimensions and provenance checks all passed.

## Sources and coverage

Read PLAN.md, CONTENT-CONTRACT.md and src/types.ts completely. Read guide-02 chapters 7-8, guide-04 relevant critique and answers, guide-06 source/correction notes, all original W9 slide text, complete W8 material and relevant W10 original slide text. References use exact manifest slide IDs, including W10:17 for coordinated record identity.

Coverage:
- W9:8-14: n versus p, original-variable scatterplots, channel priorities, SPLOMs and pair-count growth.
- W9:15-22 and 29-34: small multiples, scaling, heatmaps, glyphs, salience and radar geometry.
- W9:35-40: parallel coordinates, directions/order, categorical-distance cautions, reduction alternatives and preprocessing.
- W9:41-45: PCA, scores/weights, explained variance, MDS distance approximation and t-SNE neighborhood interpretation.
- W9:46-47 and W10:8,17-19,24: exact constraints, tooltip-only designs, identity coordination and visible result states.
- W8:28-30: evaluating perceptual claims and task correctness.

The supplied dominance rule, Euclidean inequality and binary dependency table are original reasoning exercises applying documented profile-comparison, distance-distortion and pairwise-limit principles. Each prompt supplies any additional formal rule it needs; none is advertised as an instructor's actual question or a required named algorithm beyond the covered material. No fitted PCA/t-SNE outputs are fabricated: synthetic illustrations and illustrative component arithmetic are explicitly identified. No version-dependent software behavior or tools topic was added.

## Per-question semantic review

Each entry covers the correct key or model answer, competing interpretations, assumptions and rubric.

| ID | Key / rubric | Audit result |
| --- | --- | --- |
| 01 | a | Large n creates density; large p creates attribute-comparison choices. Record count, physical space and cell count are not substituted for dimension count. |
| 02 | b | One point is explicitly one car. Weight/MPG are the actual axes; price, age, quality and group averages are absent. |
| 03 | c | With nonzero range, 1 means the observed maximum for that column. It is not a raw unit, universal optimum or cross-column equality. |
| 04 | d | PCA axes are weighted combinations; score points can remain records. Original column identity and class probabilities are not implied. |
| 05 | a | A polyline traces one record across attributes. Time, aggregate means and correlation coefficients are different units of representation. |
| 06 | b | Shared mappings serve absolute cross-panel comparison. Independent scales are not banned, only distinguished from this task. |
| 07 | c | Unequal feature salience and poor precision are documented glyph limitations. Glyphs do encode multiple attributes but do not guarantee a metric. |
| 08 | d | All rows remain and original columns are selected: feature selection, not sampling, aggregation or projection. |
| 09 | written 1+1+1+1 | Requires task-specific pairwise/profile views and a limitation of each; several defensible profile encodings can earn credit. |
| 10 | written 1+1+1+1 | Both normalized coordinates are 0.5. Rubric independently checks calculations, relative-position meaning and desirability restraint. |
| 11 | a | 8×7/2=28 unique pairs. 8,56,64 reflect attributes, ordered pairs and all matrix cells respectively. |
| 12 | b | Q lies exactly on three inclusive thresholds. P fails price, R fails MPG and S fails weight. Exact values are available. |
| 13 | c | Radar geometry changes with arrangement while data stay fixed. Larger area is not an automatic score. The radar is explicitly hypothetical. |
| 14 | d | Position supports the primary quantitative pair, hue identifies categories and area supports approximate magnitude. Distractors fail the specified precision task. |
| 15 | a | Price-mileage adjacency exposes direct connecting segments; legend order, removal and reading another pair do not. |
| 16 | b | A hypothetical axis reversal changes the visual pattern, not the underlying measurements, association or units. No rendered-axis reversal is assumed. |
| 17 | c | W alone passes; U fails strict mileage, V fails price, X fails age. Inclusive and strict boundaries are unambiguous. |
| 18 | d | The initial view must expose all required attributes and qualification. Brushing/sliders are forbidden; hiding age in a tooltip violates the brief. |
| 19 | a | 65%+22%=87% variance captured. This is not classification accuracy, original-attribute identity or causal importance. |
| 20 | b | MDS interpretation depends on dissimilarity meaning and approximation error. Named raw axes, causality and color changes are invalid substitutes. |
| 21 | c | Local clues motivate original-attribute and stability checks. Island spacing, axis names and proven-class claims are unsupported. |
| 22 | d | 20 and30 normalize to1/99 and2/99; they are compressed but not identically zero. Rank spacing is not min-max scaling. |
| 23 | written 1+1+1+1 | Separates absolute temperature comparison from local pattern inspection. Rubric requires disclosure and accepts legitimate free scales for the latter. |
| 24 | written 1+1+1+1 | Requires coherent original-unit mappings, exact visible conjunction, zero-match feedback and a technique-specific limitation. Alternative non-brush designs can qualify. |
| 25 | written 1+1+1+1 | Unit conversion reverses nearest candidate: dollar distances1000 vs10; thousand-dollar distances1 vs10. Neither arbitrary unit choice is inherently the correct tradeoff. |
| 26 | written 1+1+1+1 | Formula yields -0.2 and0.65. Distinguishes component weights from scores and mathematical direction from desirability. Inputs are already transformed, and no fit to two rows is claimed. |
| 27 | a | Constant age produces zero range. A disclosed convention is allowed, while undefined arithmetic, invented variation and false missingness are rejected. |
| 28 | b | Exact price predicates should use original values. High variance retention does not guarantee threshold preservation or give PC1 a price interpretation. |
| 29 | c | Row normalization preserves the two-value ordering while erasing raw-level differences. The raw units are identical, avoiding a mixed-unit row-comparison trap. |
| 30 | d | Manufacturer codes do not establish quantitative dissimilarity. Categorical representation is allowed without pretending that layout distances are measured distances. |
| 31 | a | Exhaustive violation detection cannot rely solely on a sample. Sampling changes record coverage, not inherently attribute definitions or dimension count. |
| 32 | b | Nonrandom row deletion changes the represented population. Missing old listings do not establish marketplace absence or stronger validity. |
| 33 | written 1+1+1+1 | Requires190 pairs and distinct remedies for large p and n, plus a task-relevant information-loss cost. |
| 34 | written 1+1+1+1 | Statistical scaling cannot equalize glyph salience. Requires per-attribute tasks, performance evidence, fairness and explanation of a legend's limits. |
| 35 | written 1+1+1+1 | Different method objectives can produce different structures. Requires preprocessing/original-data checks and robustness/external validation, without declaring either result proof of classes. |
| 36 | written 1+1+1+1 | Under the supplied definition, A and D are nondominated; D dominates B and C. Price conflicts with age/MPG for A versus D, so a unique optimum requires preferences. |
| 37 | c | 3>1+1 violates the supplied Euclidean inequality. More dimensions or rotation cannot cure it; silent data relabeling is not an honest solution. |
| 38 | d | Every two-variable marginal has one of each binary combination, while C=A XOR B exactly. Pairwise inspection does not guarantee all higher-order dependencies. |
| 39 | written 1+1+1+1 | Distinguishes sample coverage, feature omission and projection loss. Full-data original-threshold checking precedes exploratory reduction. |
| 40 | written 1+1+1+1 | Requires exact original-attribute screening, coordinated identity, justified similarity preprocessing and a checkable interpretation test. Multiple appropriate view pairs are acceptable. |

## Independent calculations and logical checks

Used a separate read-only Python pass over the saved JSON. Rational arithmetic and programmatic predicates supplied an independent check from the prose solutions.

| Questions | Recomputed check |
| --- | --- |
| 10 | Price=(15000-10000)/(20000-10000)=1/2; MPG=(30-20)/(40-20)=1/2. |
| 11 | 8×7/2=28. |
| 12 | Predicate MPG>=0.7 AND weight<=0.4 AND price<=0.5 selects only Q. |
| 17 | Price<=9000 AND miles<80000 AND age<=8 selects only W. |
| 19 | 65+22=87; all three displayed components sum to100. |
| 22 | (20-10)/(1000-10)=1/99=0.010101...; (30-10)/990=2/99=0.020202.... |
| 25 | Euclidean dollar distances A=1000,B=10; price-thousands distances A=1,B=10. Computed with math.hypot from stored records. |
| 26 | F=(4/5)(1/2)-(3/5)(1)=-1/5; G=(4/5)(1)-(3/5)(1/4)=13/20. |
| 27 | Fraction(4-4,4-4) raises ZeroDivisionError. |
| 29 | [10,20] with min10,max20 becomes[0,1]; [30,40] with min30,max40 also becomes[0,1]. |
| 33 | 20×19/2=190. |
| 36 | Programmatic dominance test minimizes price/age and maximizes MPG; nondominated set is exactly A,D. |
| 37 | Requested AC=3 exceeds AB+BC=2. The contradiction uses the inequality provided in the prompt. |
| 38 | All four records satisfy C=A XOR B. Each of the three pairwise 2×2 tables has counts [1,1,1,1], confirming no pairwise association in these equally weighted records. |

## Graphic and scope audit

Checked Figure.tsx against every stimulus. The explained-variance bars use quantitative xLabel, categorical yLabel and zero baseline. Scatterplots use ordinary x/y circles without unsupported shapes or literal hue requirements. The t-SNE example is an illustration, not an asserted algorithm result; global distance answers are judged conceptually rather than by screen-measured ratios. Heatmaps have shared sequential shading and printed numeric cells; no question assumes an unavailable palette, independent cell color domain, hidden legend or per-axis reversal. Parallel coordinates, radar charts, glyphs and free-scale panels are clearly described hypotheticals rather than purported rendered figures. Synthetic notes state provenance and context without stating the answer.

No app/config/type files, commits or publications are part of this delivery. Structural and semantic content checks passed; browser rendering and full-bank integration remain the main agent's responsibility. Exact lecture URLs are verified against the provided manifest, while public access depends on the course's sharing permissions.
