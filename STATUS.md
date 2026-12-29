# Mechanical Mastery working record

## Release history

The development branch is `rebuild/workshop` in `zdeparle/Mechanical-Mastery`. The known-good production source is `1f2f00d87ef7aaad71558ea3c99cee8f422b4b7b`. The rollback branch is `rollback/pre-workshop-20261228`. Original production was deployment `dpl_5cQ3mT989L2LHBw8svZRyDFQtohh` at [this address](https://mechanical-mastery-obkl90br5-zachary-deparles-projects.vercel.app). The public alias is [mechanical-mastery.vercel.app](https://mechanical-mastery.vercel.app). Keep the existing Hobby project, its domains and settings. See [recovery](docs/release.md).

On 28 December 2026 the original main branch was fast-forwarded from `91f7fecc` and verified against GitHub. The original site and 35 tests were checked before the rewrite. The working branch starts from the rollback point. The original storage keys remain intact.

## Content and code checkpoint · 29 December 2026

The [undergraduate sequence](docs/degree.md) starts with Calculus II and calculus-based Physics I. The plan covers 34 subjects across eight terms. The [weekly index](src/degree/editions.ts) lists the units that can actually be studied. Use `/courses` to review them alongside the existing workshop.

All 34 subjects have 14 weekly lessons. Calculus II and Physics I have four worked examples every week. The [28-week senior design project](docs/senior-design.md) follows one scanner from interviews through a release decision. The [data investigations](src/degree/investigations.ts) include four per subject. Their 1,018 synthetic observations support 546 problems and 136 written reports. [Independent calculations](tests/investigations) use the published data. Fifteen Python programs in investigations bring the total to 219 checked outputs.

Each of the 34 courses has an optional [prerequisite check](docs/degree.md#choosing-a-starting-point). The 102 skills each have two questions, a worked refresher and a reading link. The 121 staged investigations release 595 withheld values across 130 comparisons. A forecast stays separate from the final report.

The current unit and wording review covers graded responses in weekly lessons, investigations and exams. A revised answer field preserves earlier work under its original prompt. Archived papers retain the version a student opened. The [grader checks](tests/weekly/updated-units.test.ts) cover every current numerical field and test equivalent units independently.

There are 156 [formula problems](docs/degree.md#derive-a-formula). The two opening subjects have one every week. Each other subject has four. Students can print an unmarked copy, write their derivation, check a symbolic expression and see whether a particular error explains the result. Course records preserve the first check, later edits and any use of help. The [algebra tests](tests/algebra) cover alternative expressions, physical dimensions, removable singularities, bounded input, first checks and corrections.

The latest teaching pass connects the first two courses to later mechanics. It covers sensor bias, area on a curved surface, banked turns, oblique impacts, load variation in a cable and energy in a traveling wave. [Independent comparisons](tests/weekly/bridges.test.ts) use numerical integration, conservation laws and direct substitutions. The study sheets have 141 editorial revisions. The 125 questions with new prompts preserve earlier notes beside the original wording.

The choice review examined 748 multiple-choice questions across 136 current exams. It revised 478 sets of choices, preserving the intended correct option in each one. The [paper ledger](src/degree/assess/issued.json) retains 422 older papers. The grading checks now distinguish strain from a slope on an unrelated field, nonperiodic rates from frequencies, and a drawing limit from a rounded conversion. The [unit tests](tests/weekly/reporting.test.ts) exercise both valid and misleading entries.

An earlier first-term review made 185 changes across 56 weekly lessons. These include the drag experiment’s applied load, the pressure node in the acoustics assignment, the center of pressure on a hinged gate, the geometry of a section cut and failure tests for a Python energy balance. That pass left the grade keys and earlier responses unchanged.

Across 34 open subjects, 476 weekly units contain 1,302 worked examples, 2,051 practice problems, 1,325 reading entries and 476 take-home assignments. Each week has a blank printable problem set. The [timetable](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses?term=1&week=1) groups subjects by term and week. Its 112 additional questions connect subjects in the eight terms. Search includes sections, examples, assignments and terms such as Cpk, Routh–Hurwitz, Couette flow and NPSH. Static readers include derivations, solutions and assignment reviews.

Every subject now has two midterm forms and two cumulative finals. The [136 papers](src/degree/papers.ts) contain 2,176 questions. [Independent calculations](tests/weekly/calculations.test.ts) check weekly exercises and [separate solutions](tests/assessment/publications.test.ts) check each assessment. [Unit checks](tests/weekly/units.test.ts) repeat the correct results and the targeted mistakes in equivalent units. Weekly lessons include 149 Python predictions and exam reviews include another 55.

[Practice from memory](docs/degree.md#practice-from-memory) has 952 questions across all 34 subjects. Each week has a pair linked to a problem in the lesson. An editable weekly or investigation answer retains its first checked value and units, or the original option text, after a correction. The original exposure, first response, hints and timing have separate records. The personalized homepage resumes coursework alongside workshop activity. The [assignment review](docs/degree.md#reviewing-a-written-assignment) saves a copy at first review and offers a private text download. All 476 assignment guides include a sample to critique and a total of 1,449 specific checks for evidence. Run `node --import tsx scripts/check-study-size.ts` for an in-memory storage and sync check with synthetic course records.

The [course record](docs/degree.md#your-course-record) covers all 34 subjects. Each summary reads the student’s existing work and links to open papers, practice, first attempts, unchecked edits and drafts. [Guided examples](docs/degree.md#pause-within-a-worked-example) cover all eight terms. There are 476 examples and 952 individually checked decisions, recorded separately from independent study. Try the opening examples in [Calculus II](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/calc2/01#guide-4) and [Physics I](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/physics1/01#guide-4).

The [study sheets](docs/degree.md#studying-for-a-midterm-or-final) include 476 ungraded questions across 34 subjects. Each explanation identifies when the method applies, gives a check and points to a reading in the corresponding lesson. Print questions and worked notes separately. Private notes and marks sync through the learner’s profile.

The [exact-answer checks](tests/weekly/exact.test.ts) cover 164 questions. These include the first sufficient sample size, the number of physical components, a discrete event time and six storage calculations. A separate test computes each key in its native unit. The revised checker keeps the original submission and prevents common unit mismatches on 12 further questions about pH and fictional costs.

The editorial review covered all 476 lessons, including the numerical reasoning, sign conventions and units in 1,302 worked examples. One correction separates a 63.435° principal direction from the 126.87° doubled angle. Another associates the midpoint of a quantizer bin with code 308 even though the right endpoint belongs to code 309.

A computing follow-up now grades charge in coulombs. It accepts 4 A·s and rejects 277.15 K. [Earlier responses](src/degree/recall/archive/earlier.json) remain available without a new mark. See [the coverage test](tests/recall/charge.test.ts).

The economics review assigned explicit amounts, annual cash flows and costs per project day to 24 weekly questions, six investigation questions and 30 current exam questions. All four previous papers remain available. A percent cannot satisfy a cash-flow question.

Revised explanations and instructions on 503 exam questions cover every course week. Earlier forms are still readable from saved attempts. The same protection now applies to revised two-part problems. Keep [the edition history](scripts/case-editions.json) with the course sources.

The [68 extended problems](docs/degree.md#extended-problems) pair a design question with a change of conditions. Their 389 questions include 253 calculations and 136 decisions. The reader records the first check separately from revisions and tracks help across both parts. [The design notebook](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/senior-design) brings the 28 assignments, eight investigation reports and seven requirements together. Each build gets its own evidence and recommendation.

[Hosted workshop](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/status) · [Earlier checks and deploys](docs/preview-history.md) · [Coverage](docs/coverage.json)

Keep publishing tested changes to the protected workshop branch each hour during development. Use the existing free Hobby allowance for private account sync. No paid service is authorized. New illustration, film and audio production is paused. Preserve the local camera proof, the 16 existing drawings and the 32 experiments with numerical readouts. The separate production check still requires 48 published films. None has been published.

- [Five-minute sessions](docs/sessions.md) connect each prediction to two measured cases. The 48 comparisons and 48 follow-ups keep their own responses. An earlier agenda keeps its original question and row order.
- [Fault investigations](docs/faults.md) now include 288 decisions about a missing instrument, across 48 rigs and three changes per rig. Check a second measurement when two settings fit.
- [Design reviews](docs/design.md) keep the exact proposal seen by the learner. Each of the 24 briefs has a separate single-control exercise. A failing valve at every marked setting can still pass at 22% between marks.
- [Follow-up questions](docs/coach.md) now include 365 ungraded comparisons. The [mistake notebook](docs/retrieval.md) finds a fresh check on the same decision for 960 of 960 opening errors and 2,418 of 2,418 sampled error positions. These are synthetic coverage checks.
- [Worked comparisons](docs/guides.md) pair each lesson with a second problem and one change of conditions. [Answers over time](docs/evidence.md) connects earlier misses, later solutions and the actual responses behind each milestone.
- [Camera decisions](docs/rail.md) cover the height limit, flanges, a scanning probe and contact with a third support. A unit-load solution is checked against an independent displacement calculation over 5,040 configurations.
- [Project reviews](docs/portfolio.md) check saved results before replay. The printer experiment separates free decay, a forced response and errors on the top face. [Practice](docs/retrieval.md) checks for previous exposure before offering a fresh problem.
- [Engineering tools](docs/calculators.md) recover neighboring solutions near an extremum. Eight inverse cases teach how another reading can distinguish two answers. [Continuity](docs/continuity.md) covers guest records, accounts and recovery. [Phone timings](docs/performance.md) are local lab measurements.
- Verify with Node 24, `npm ci`, `npm run check`, `npm run check:media` and `npm run e2e` with the three Playwright browsers installed. Run `npm run audit:source` after staging. Keep `npm run audit:release` as the separate publishing check.

The first three terms have had a second reading for assumptions, intermediate steps and physical interpretation. The lab suite recalculates 410 numerical results at every stage where a learner sees them. A missing cell cannot participate in a fit or silently become zero. Next, extend the editorial review through the remaining terms and give returning learners fresh applications of ideas they have already studied.
