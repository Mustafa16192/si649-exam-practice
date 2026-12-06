# Independent semantic review: t10

Reviewed 2026-12-06 by the t11/t12 author, independently of t10's author. Read all 40 questions, all 112 options and feedback, general explanations, source links, 12 model answers/rubrics, and all 14 stimuli. Reopened guide-03 chapter 10 and relevant original W11 3-16/29/54/55, W10 interaction/context slides, and W8 16. All graph and numerical conclusions were checked from the JSON rather than accepted from the author's notes.

## Author completion and edit boundary

The author review marked writing/self-review complete, with all 40 questions present. The starting hash `68848924f2e4b11e9560a24be299b49f406322662bdcab52d0cdfe9f9c7fea80` was unchanged across two reads before mutation. Only the corrections below were made. IDs, keys, options, schema, difficulty/type quotas, and rubrics were preserved.

## Concrete corrections

1. **t10-19, prompt and stimulus note:** “complete undirected graph” incorrectly uses a formal term for a graph connecting every pair of distinct nodes. The stimulus instead shows three connected components. Replaced it with an undirected graph whose every dataset node and edge is shown. This preserves the intended absence-of-hidden-data assumption without contradicting the answer. Key a=3 components is unchanged.
2. **t10-39, model answer:** changed “zero-item feedback” to “zero-loan feedback.” The room has 40 objects and zero observed loan events; the original phrase risked contradicting the unit distinction the item teaches. No arithmetic or rubric changed.

No answer-key correction or rubric-score correction was needed. All other content passed the independent checks below.

## Item-level verification

| Item | Result | Independent check |
| --- | --- | --- |
| 01 | b retained | Single-parent acyclic constraint is necessary; binary branching and equal leaf depth are not. |
| 02 | d retained | Directed BFS gives Root-Section-Shelf-Item, depth 3 under explicit zero-based edge convention. |
| 03 | a retained | Area explicitly represents bytes, while nesting represents containment and color represents type. |
| 04 | c retained | Searchable explicit parent links address manager-chain tracing. |
| 05 | d retained | Next icicle depth exposes child partitions; width and depth have different meanings. |
| 06 | b retained | Arbitrary positions cannot supply office distance or similarity; no A-B edge is drawn. |
| 07 | c retained | Sender-to-recipient direction and shipment weight belong to the edge. |
| 08 | a retained | Full binary undirected adjacency is symmetric; no self-loops makes diagonal zero. |
| 09 | a retained | Only S-A-B-T reaches T in three hops; T-C arrow cannot be reversed. |
| 10 | c retained | Intersection of A and B neighbor sets is exactly C. |
| 11 | d retained | Two immediate parents violate the stated simple tree model, even for a leaf. |
| 12 | b retained | Disjoint leaves sum to 90; all rows sum to 240 because parent totals overlap descendants. |
| 13 | c retained | Breadcrumb and return preserve scope; unlabeled 100% loses the reference whole. |
| 14 | a retained | Equal angular spans under the stated magnitude scale encode equality; outer annular geometry can have greater area. |
| 15 | b retained | Matrix serves named pair/neighborhood lookup without crossings, while ordering/readability remain limitations. |
| 16 | d retained | Source-row/destination-column traversal gives A-C-B-D; every distractor requires a zero cell. |
| 17 | d retained | Bundling preserves potential underlying edges but can obscure exact endpoints; no inferred all-to-all relation. |
| 18 | b retained | Collapsed structure is hidden, not deleted or necessarily empty. |
| 19 | a retained; terminology corrected | Components computed as {A,B,C}, {D,E}, {F}; singleton counts. “Complete graph” ambiguity removed. |
| 20 | c retained | Consistent row/column permutation preserves topology while changing pattern visibility. |
| 21 | b retained | 10%/25%=40%; changed reference whole can explain area-share change without byte growth. |
| 22 | a retained | Removing A-D retains A-B-C-D and connectivity but discards the cycle/direct alternative. |
| 23 | c retained | Exhaustive simple paths: 9 minutes/3 hops versus 14 minutes/2 hops; stated no-delay assumption is sufficient. |
| 24 | d retained | Merging disconnected B1/B2 creates group reachability without an individual A-C route. |
| 25 | a retained | Capacity is a node attribute, not edge speed, throughput, or degree. |
| 26 | c retained | Stable positions and explicit edge deltas separate relationship change from layout movement. |
| 27 | d retained | Derived shared-lab edges are P-Q, P-R, R-S; shortest Q-S path has three edges and no stronger relationship is implied. |
| 28 | b retained | Inclusion-exclusion yields 100 objects; overlapping memberships sum to 120 and conflict with a once-only additive partition. |
| 29 | rubric retained | Node identity, directed messages, time window, and observed edge weight are concrete and source-grounded. |
| 30 | rubric retained | Reporting ancestry and collaboration use different edge relations; tree requirements are properly conditional. |
| 31 | rubric retained | Explicit ancestry, compact nested totals, and precise size comparison use justified complementary views. |
| 32 | rubric retained | Six unique undirected edges; row sums 3,2,3,2,2; A and C are both required for the tie. |
| 33 | rubric retained | Provided formula gives inner π/4, outer 5π/12, ratio 5/3; equal global angular spans preserve encoded magnitude. |
| 34 | rubric retained | 4,000,000 cells still impose label/cell limits; focused lookup and ordering address the actual task. |
| 35 | rubric retained | X/Y are two identities with three item memberships; duplicate references require explicit deduplication. |
| 36 | rubric retained | Scope, hidden structure, direction/edge meaning, and missing links all limit absence-of-path inference. |
| 37 | rubric retained | Known present/absent pair lookup with accuracy tests the task; exact companion view addresses bundled endpoints. |
| 38 | rubric retained | Layout distance does not prove strength; measured edge weight and stable reference are needed. |
| 39 | rubric retained; unit wording corrected | Objects East=50,West=50,root=100; loans East=70,West=20,root=90. West-2 remains 40 objects and zero loans. |
| 40 | rubric retained | Outgoing S neighbors A/B/T; fastest S-A-T=13 versus alternatives 14,19,20; edge deletion can invalidate either task. |

## Independent calculations and graph checks

Used read-only Python on actual stimulus fields: breadth-first traversal for unweighted paths/components; row-set intersection for neighbor sets; explicit node-to-membership projection; enumeration of every simple directed route for positive additive weights; exact Fraction arithmetic for ratios and sector coefficients.

- 02: root-to-item route has four nodes and three edges.
- 09: S-A-B-T; S-C has no outgoing continuation to T.
- 10: neighbors(A)={B,C}; neighbors(B)={A,C,D}; intersection={C}.
- 12: leaves=20+40+30=90; all displayed rows=90+60+30+20+40=240.
- 16: nonzero directed cells are A-C, C-B, B-D.
- 19: independently enumerated three components {A,B,C}, {D,E}, {F}.
- 21: (10/100)/(25/100)=2/5=40%.
- 22: removing A-D leaves all four vertices connected by the three-edge chain.
- 23: routes S-B-C-T=3+3+3=9; S-A-T=7+7=14.
- 27: lab intersections generate P-Q, P-R, R-S only; Q-P-R-S is the unique Q-S path.
- 28: |A union B|=70+50-20=100; membership appearances=120.
- 32: row sums A3,B2,C3,D2,E2; off-diagonal sum12, divided by2=6 undirected edges.
- 33: area coefficients of π are (30/360)(4-1)=1/4 and (30/360)(9-4)=5/12; outer/inner=5/3.
- 34: 2000²=4,000,000 cells; the question does not require this arithmetic but the scale claim is sound.
- 35: item membership edges A-X,A-Y,B-X give two unique IDs and three memberships.
- 39: object totals 30+20=50 and 10+40=50; loan totals 60+10=70 and 20+0=20; roots100 and90 respectively.
- 40: enumerated all simple directed S-T routes: S-A-T=13, S-B-A-T=14, S-B-T=19, S-T=20. S has outgoing neighbors A,B,T.

## Source, graphic, and structural verification

Verified every lecture anchor's existence and its actual week/slide label against lectures.json. Read the content supporting source claims. Derived graph operations and geometry apply lecture principles; the sunburst formula is supplied directly in the prompt rather than claimed as memorized lecture text. No need to infer the unseen behavior of an external visualization.

All 14 stimuli are consistent with prompts: 6 network diagrams, 3 adjacency heatmaps, 5 tables. Node coordinates are within 0-100; graph endpoints exist; arrows are requested only when directed. Matrix row/column meanings and ordering are explicit. Questions use exact cell values rather than relying on unsupported hues. Treemap, sunburst, and icicle designs are clearly hypothetical, since the renderer does not provide those kinds. Notes identify synthetic provenance and necessary assumptions without leaking computed answers.

Post-edit invariants: 40 questions; 28 MCQs/12 written; foundation 8+2, intermediate 12+4, difficult 6+4, challenge 2+2; each correct ID seven times; 31 genuine cross-topic applications; 4-point written rubrics with 2-4 criteria. All items passed the application's actual `validateQuestion` function through a read-only Node invocation. Source labels and slide ranges matched. Final JSON SHA-256: `3babf562cb6e6b0787e1662688d178985d3dca1df8c17c3527dae6d45a53f2f8`.

No unresolved semantic blocker found. This is a content and renderer-contract review, not an integrated browser/rendering test, a public-access audit of course links, or empirical difficulty calibration. No files outside the newly authorized JSON/review scope were changed as part of this independent review.
