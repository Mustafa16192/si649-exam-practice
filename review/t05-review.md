# t05 author review: perception, attention, and cognition

Reviewed 2026-12-06 against PLAN.md, CONTENT-CONTRACT.md, src/types.ts, guide-02 chapter 5, guide-06 corrections, original W5 slides 20-33 and W6 slides 1-110. Cross-topic sources were also read where used: W7 color, W8 evaluation, W9 multivariate views, W10 interaction, W11 graph layouts, and W12 communication. Munzner chapter 5, pages 103-113, supplies the corrected psychophysics and channel-interaction account.

This is original practice content, not actual-exam material. Source URLs identify original lecture slide IDs from lectures.json. Source text and lecture images were not copied into the bank. Existing cached images of W6:20, 42, 104 and related visual examples were inspected to check the printed formula, three-stage model, and grouping examples.

## Structural verification

- 40 distinct IDs and prompts; 28 MCQs and 12 written responses.
- Foundation 8 MCQ + 2 written; intermediate 12 + 4; difficult 6 + 4; challenge 2 + 2.
- Correct options: exactly 7 each of a, b, c, d. Every option has misconception-specific feedback.
- Every written rubric has 2-4 positive integer criteria totaling 4; every model answer addresses its rubric. Equivalent reasoned designs are accepted.
- 12 stimuli: 5 tables and 7 charts/diagrams (3 lines, 2 networks, 1 scatter, 1 bars). Four non-table kinds.
- 27 questions have substantive related-topic links. Links concern actual combinations: channel choice, color, memory during interaction, graph layout semantics, temporal comparison, multivariate encodings, evaluation, or communicative attention.
- All sources resolve to known slide IDs or the supplied textbook reference. No self-topic links, duplicate options, missing explanations, out-of-range node coordinates, or em dashes.
- Bars use horizontal quantitative x labels and categorical y labels. Networks use equal nodes and arbitrary layout. All temporal axes state time units.
- Every stimulus is labeled synthetic. Notes describe data or rendering assumptions without stating the keyed diagnosis. No question requires an unsupported rendered shape, literal hue, or special palette.

## Independent numerical checks

Arithmetic was recomputed with Python from the data, separately from the authored answers.

| Items | Check |
| --- | --- |
| 11 | A endpoint increase 250-230 = 20 ms; B 710-310 = 400 ms. No accuracy or population claim follows. |
| 12 | Rectangle areas 2*6, 3*4, 6*2 all equal 12. Equal area does not imply equal width. |
| 19 | Fractions 4/40=.10, 6/100=.06, 20/200=.10; assumed .08 thresholds are 3.2, 8, 16. A and C pass. |
| 20, 28 | Area ratio 4; 4^0.7 = 2.6390158215. Doubling radius multiplies area by 4. |
| 21 | Values differ by 80-72 = 8 mm. Repositioning does not alter that difference. |
| 24 | .06*[50,150,300] = [3,9,18]. Fixed increments of 9 give [.18,.06,.03]. |
| 35 | P peaks at (day 2,9), Q at (day 4,8): one unit higher and two days earlier for P. |
| 36 | exp(log(2)/.7) = 2.6918003853, so approximately 2.69 physical area ratio. |
| 37 | Five included levels: 100,110,121,133.1,146.41; next 161.051 is excluded. (146.41/100)^.7 = 1.3058687178, about 1.31. |
| 40 | Endpoint slopes 20/60 = 1/3 and 360/60 = 6 ms per distractor. Slopes are descriptive, not mechanism proofs. |

## Item-by-item semantic audit

Each MCQ's other three options was checked for a specific false inference under the prompt's assumptions. Written entries include the rubric check.

| ID | Key | Review |
| --- | --- | --- |
| t05-01 | b | Context can alter appearance at equal RGB. Other options invent data/label errors or assume a legend eliminates the effect. |
| t05-02 | d | Matches the visually inspected W6:42 stage order. Does not present a rigid biological timing guarantee. |
| t05-03 | a | Target shares each individual feature with distractors. Rejects absolute claims about green or compulsory processing order. |
| t05-04 | c | Difference detection is discriminability, not completeness, abstraction, or continuity. |
| t05-05 | c | Common-scale position fits precise quantity judgment. Ranking is qualified by task and conditions. |
| t05-06 | a | Positive subunit exponent compresses increases; not reversal, identity, or a JND. Corrected equation is explicit. |
| t05-07 | d | Weber predicts a relative discrimination threshold; Stevens predicts perceived magnitude. |
| t05-08 | b | Shared shapes across separated views use similarity; no enclosure or links are asserted. |
| t05-09 | written | Four criteria cover transient-state memory, limited storage, persistence, and comparison support. No fixed memory-capacity number. |
| t05-10 | written | Four criteria distinguish search and accuracy and require a suitable cue for each task. |
| t05-11 | d | Reads actual plotted endpoints. Restricts inference to tested observations and does not infer omitted accuracy. |
| t05-12 | b | Equal-area rectangles illustrate fusion without claiming widths cannot encode quantity at all. |
| t05-13 | c | Size can impair hue reading asymmetrically. Correctness of the mapping is not disputed. |
| t05-14 | a | Actual plotted positions form two separated clusters. Positions are explicitly layout, not measurements or time. |
| t05-15 | a | A-C is the only edge. A-B proximity does not invent collaboration. |
| t05-16 | c | Following a smooth path is continuity. Identity cues remain useful at crossings. |
| t05-17 | b | Enclosure can imply an unsupported group; no unconditional hierarchy of Gestalt principles is claimed. |
| t05-18 | d | Distinct machine codes do not establish readable colors. Fixed biological color ceilings are rejected. |
| t05-19 | b | Checked all three ratios and explicitly defined threshold inclusivity and hypothetical k. |
| t05-20 | a | Correct ratio cancels k; distractors confuse linear mapping, squaring, and exponent with ratio. |
| t05-21 | d | Revised wording and axis labels for horizontal bars. Alternative origins are hypothetical; graphic retains zero baseline. |
| t05-22 | c | Selective accent preserves distribution context. W12:6 links the report task to communicative attention. |
| t05-23 | written | Rubric distinguishes search/orientation and memory costs; remedies preserve spatial and selected-state context. |
| t05-24 | written | Threshold calculations receive 2 points; interpretation and model limitation receive one each. |
| t05-25 | written | Department is nominal; urgency is ordered. Rubric rewards both task priority and preservation of identity. |
| t05-26 | written | Accuracy distinguished from separability and grouping, while allowing successful pop-out/discrimination. |
| t05-27 | c | Fixed x/y constrain proximity. Other channels remain possible, so no two-attribute ceiling is asserted. |
| t05-28 | d | Separates radius geometry, physical area, and perceived magnitude. |
| t05-29 | b | Explicitly supported by W6:76-77 exceptions. Rejects both always-serial and always-pop-out claims. |
| t05-30 | a | Observed speed/accuracy tradeoff is acknowledged without universal superiority or significance claims. |
| t05-31 | d | Holistic glyph task can fit integral channels, as Munzner explains; naming does not create separability. |
| t05-32 | b | Item count confounds the accent comparison. Relevant evaluation sources cover controlled comparison and separate outcomes. |
| t05-33 | written | Diagram has only A-C and B-D. Coordinates refined to make close pairs clear; rubric forbids fabricating edges. |
| t05-34 | written | Distinguishes data correctness from perceived equality; rubric accepts complementary presentation/testing remedies. |
| t05-35 | written | Model peaks match chart. Rubric includes simultaneous reference, memory mechanism, and persistent remedy. |
| t05-36 | written | Inverse power-law result checked. Explicitly identifies the difference from ordinary proportional area and the empirical approximation. |
| t05-37 | a | Combines multiplicative threshold spacing with a separate magnitude model. Checks upper-bound exclusion and both ratios. |
| t05-38 | c | Integrates precise magnitude, target detection, readability, and non-hue access. Proposed shapes are hypothetical. |
| t05-39 | written | Rubric covers fusion, hidden-status search, persistent cue, and many-hue decoding. Alternative layouts accepted. |
| t05-40 | written | Slopes independently computed. Rubric requires controlled cue comparison, error/variability or ordering control, and limited inference. |

## Corrections and limits

Stevens's W6:20 printed equation is reversed; questions use S=kI^n, supported by Munzner. Color-capacity numbers and conjunction examples are treated as contextual, not universal laws. Hypothetical Weber fractions and area exponents are always identified as assumptions.

This pass validated content and the supplied renderer contract, not application screenshots or deployment. Closure and figure-ground are supplementary context in the guide; the assessed grouping core is proximity, similarity, enclosure, connection, and continuity, all grounded directly in the lecture. No claims depend on inaccessible oral demonstrations.
