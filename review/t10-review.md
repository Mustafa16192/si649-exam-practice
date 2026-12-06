# t10 author review: Hierarchies and networks

Author review and independent numerical/graph recomputation completed on 2026-12-06. This is an author self-review, not a claim that a second human reviewer approved the bank.

## Files and scope

The deliverable is `src/content/topics/t10.json`, a literal JSON array with IDs t10-01 through t10-40. Only this topic bank and its review note were authored for this topic. No application, configuration, publication, or commit action was performed.

## Contract and source review

Read PLAN.md, CONTENT-CONTRACT.md, and src/types.ts fully. Read guide-03.md chapters 9 and 10, guide-04.md chapter 9/10 answers and the practice-answer explanations, and guide-06.md source/correction notes. Checked the relevant original lecture text and slide IDs in sources/lectures.json: W10 slides 2-29; W11 slides 3-16,29,54,55; W9 slides 46-47; W8 slides 10 and16 for validation. The W12 slide60 link was inspected as source metadata; no claim about the external interactive article's behavior or figures is made.

Sources in the bank point to exact original lecture slide anchors. A read-only check matched every source URL to the original deck ID and slide ID in lectures.json. Synthetic examples, formulas supplied in prompts, and derived graph operations apply the lecture concepts; they are not represented as quotations or actual exam items. No copyrighted slide images or source-text blocks are reproduced.

## Counts and coverage

- Exactly40 questions:28 MCQs and12 written.
- Foundation:8 MCQs+2 written; intermediate:12+4; difficult:6+4; challenge:2+2.
- Correct option IDs:a=7,b=7,c=7,d=7. Stable option IDs remain a/b/c/d.
- 14 meaningful synthetic stimuli, including 9 actual chart/diagram stimuli and 5 tables.
- 31 questions use genuine cross-topic applications. No question links to its own topic.
- Every question has concept, relatedTopics, explanation, and supported sources. Every option has misconception-specific feedback. Every written rubric has2-4 criteria with positive integer weights totaling4.

Coverage includes rooted single-parent trees, depth, leaves, ancestry; multiple membership and deduplication; node-link trees, treemaps, icicles and sunbursts; nested totals and changing reference wholes; graph edge/node semantics, direction and weight; path tracing, components and isolated nodes; adjacency-matrix symmetry, ordering, neighbor sets and scalability; dense-graph task tradeoffs; bundling, aggregation and spanning-tree losses; stable temporal layout; affiliation projection; filtered/missing graph evidence; coordinated exact lookup and route views.

Stimulus kinds:6 network diagrams,3 adjacency heatmaps,5 tables. Network nodes use arbitrary coordinates within0-100 and arrows only where directed. No node-size or unsupported color meaning is required. Heatmaps use exact binary values; tasks do not depend on a particular hue. Treemap, icicle, and sunburst questions explicitly describe hypothetical representations rather than pretending the renderer has these chart kinds.

## Question-by-question semantic audit

Each row records the checked key or written rubric, the relevant assumption, and the main misconception or calculation. All four options were read for every MCQ; written model answers were checked against every criterion, accepting equivalent correct reasoning.

| ID | Key/type | Concept | Audit |
| --- | --- | --- | --- |
| t10-01 | b | Single-parent rooted trees | Single-parent and acyclic constraints are essential; binary branching, complete connectivity, and equal leaf depths are not. |
| t10-02 | d | Depth and ancestry | Directed parent-to-child diagram and root-depth-zero convention are explicit. BFS gives Item depth3. |
| t10-03 | a | Treemap encodings | Prompt explicitly assigns area to bytes and nesting to containment; other choices substitute unsupported channels. |
| t10-04 | c | Hierarchy view selected by task | Manager-chain task supports explicit parent-child links; unrelated attribute charts cannot answer ancestry. |
| t10-05 | d | Icicle depth bands | Depth bands and quantitative width are distinct mappings; depth is not time, magnitude, or geography. |
| t10-06 | b | Network layout is not measured distance | Coordinates are declared arbitrary. Nearby A and B lack an edge; proximity supports no geographic, similarity, or weight inference. |
| t10-07 | c | Direction and weight are different attributes | Sender direction and shipment-volume edge weight match the record; reverse links and node attributes are not supplied. |
| t10-08 | a | Symmetry of undirected adjacency matrices | Matched ordering and undirected edges imply symmetry; no-self-loops implies zero diagonal. Triangular display differs from a full matrix. |
| t10-09 | a | Directed path tracing | Directed BFS gives S-A-B-T with3 edges. S-C cannot continue to T because the displayed arrow is T-C. |
| t10-10 | c | Comparing neighbor sets in a matrix | Intersection of A and B neighbor sets is C only; self-loop zeros prevent endpoint confusion. |
| t10-11 | d | Multiple parents require a modeling choice | A node with two parents violates the tree constraint even if it is a leaf; mark shape and branch count are irrelevant. |
| t10-12 | b | Avoiding double-counted hierarchy totals | Leaf sum20+40+30=90; summing all displayed totals gives240 and double-counts. Root plus Archive would give150. |
| t10-13 | c | Hierarchy drill-down with context | Breadcrumb answers changed containment context; isolated 100% without a reference whole is insufficient. |
| t10-14 | a | Sunburst area versus angular span | Equal angular spans under a shared scale represent equal magnitudes despite larger outer-ring area; no time or child-count inference follows. |
| t10-15 | b | Dense graphs and task-specific representation | Dense connection lookup and neighbor comparison favor matrix cells, with remaining label/order limits acknowledged. |
| t10-16 | d | Tracing paths through adjacency cells | Directed matrix lookup gives A-C-B-D. Each distractor includes at least one zero-valued required cell. |
| t10-17 | d | Edge bundling and inspectable evidence | Bundling supports group structure while exact endpoints can become ambiguous; fewer visible curves need not mean fewer recorded edges. |
| t10-18 | b | Collapsed branches are not absent data | Collapsed internal nodes retain hidden descendants; visibility is not evidence of leaf status, deletion, or zero count. |
| t10-19 | a | Connected components and isolated nodes | Traversal finds components {A,B,C}, {D,E}, and {F}. An isolated node is retained as a component. |
| t10-20 | c | Matrix ordering changes visibility, not topology | Consistent row/column permutation preserves topology; new visual blocks are not new edges or a hierarchy. |
| t10-21 | b | Changing reference totals in treemap drill-down | Recomputed10%/25%=40%. A reference-whole change does not establish file growth. |
| t10-22 | a | Spanning trees discard alternative routes | Deleting D-A retains A-B-C-D but discards the cycle and direct alternative. All four original nodes still connect. |
| t10-23 | c | Fewest hops versus minimum travel time | Enumerated both routes: S-B-C-T=9min/3hops; S-A-T=14min/2hops, under explicit additive/no-delay assumptions. |
| t10-24 | d | Aggregation can imply a route that individuals lack | Individual graph has two disconnected edges; merging B1/B2 creates only group-level reachability, not an individual path. |
| t10-25 | a | Node attributes do not determine edge properties | Node capacity cannot supply missing route travel times, throughput, or neighbor counts. |
| t10-26 | c | Stable layout for temporal network comparison | Stable identities/positions support tracking; layout motion is not physical motion. Added/removed edges need explicit meaning. |
| t10-27 | d | Projected affiliation paths and relationship semantics | Revised to a multi-step affiliation projection. Derived edges P-Q,P-R,R-S give Q-P-R-S; no shared endpoint lab or coauthorship follows. |
| t10-28 | b | Overlapping hierarchy membership and additive areas | Inclusion-exclusion gives100 distinct objects, but memberships sum120. Single-parent disjoint area constraints cannot satisfy all stated requirements. |
| t10-29 | written, 4 points | Specifying a network's data semantics | Rubric defines person/account identity, directed sender-recipient relation, time window, and an observed edge weight. |
| t10-30 | written, 4 points | Hierarchy and network answer different questions | Rubric distinguishes reporting from collaboration and accepts an explicit separate relationship encoding. |
| t10-31 | written, 4 points | Complementary hierarchy views | Rubric connects ancestry, nested totals, and precise magnitude tasks to appropriate complementary views. |
| t10-32 | written, 4 points | Counting undirected edges from a matrix | Recomputed12 matrix ones/2=6edges; row sums A3,B2,C3,D2,E2. Corrected prompt to ask for every tied node; rubric names A and C. |
| t10-33 | written, 4 points | Interpreting radial hierarchy geometry | Independently evaluated π/4 and5π/12, ratio5/3. Formula and shared angular scale are given; rubric separates geometry from magnitude. |
| t10-34 | written, 4 points | Matrix scalability and ordering | At2000 nodes, full matrix has4,000,000 cells. Rubric scores label/cell scale, ordering, and task-specific lookup aids. |
| t10-35 | written, 4 points | Faithful representation of multiple membership | Counted2 unique item IDs and3 item memberships. Rubric permits explicit duplicate references but requires deduplicated entity totals. |
| t10-36 | written, 4 points | Interpreting reachability under incomplete views | Rubric covers filters, hidden structure, direction/edge definition, and incomplete records before a system-wide absence claim. |
| t10-37 | written, 4 points | Validating a simplification for exact lookup | Added W8 slide16 for task-based accuracy/time/interpretation validation. Rubric tests known present and absent memberships and exact lookup. |
| t10-38 | written, 4 points | Separating layout changes from relationship changes | Rubric requires a measured relationship weight and stable comparison; it rejects uncalibrated screen distance as strengthening evidence. |
| t10-39 | written, 4 points | Deriving faithful hierarchical magnitudes | Computed object totals East50,West50,root100 and loan totals East70,West20,root90. Zero loans in West-2 is not missingness or absent objects. |
| t10-40 | written, 4 points | Choosing faithful network views for different route questions | Enumerated all simple directed routes: S-A-T13,S-B-A-T14,S-B-T19,S-T20. Outgoing neighbors A,B,T; arbitrary spanning trees can remove required edges. |

## Independent calculation and verification method

A separate read-only Python pass loaded the written JSON and recalculated numerical results from stimulus values. It used predicate evaluation and sorting for query cases, summation and explicit denominator arithmetic for rates and hierarchy totals, breadth-first traversal for unweighted paths/components, neighbor-set intersections for matrices, and enumeration of every simple directed route for the weighted routing cases. The sunburst sector formula was separately evaluated numerically. Exact results and relevant rounding are recorded in the audit rows above. Checks passed.

A separate structural pass confirmed counts, per-type/per-difficulty quotas, IDs, option balance, nonempty explanations, valid cross-links, rubric totals, synthetic notes, table dimensions, matrix dimensions, valid network endpoints and coordinate bounds, and no em dashes. Both topic banks also passed the application's actual `validateQuestion` function from src/validation.ts, invoked read-only through Node type stripping. The global validator script was not run because it writes outside this worker's permitted scope.

## Caveats and handoff

Browser rendering, integrated full-bank checks, independent reviewer approval, and deployment remain with the main agent. Original lecture links may require course access; this review verified local source identities and content rather than public sharing permissions. No actual-exam prediction is made. Difficulty is an authored reasoning-burden classification, not an empirical item calibration.
