# Mechanical engineering coursework

The [course index](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses) starts with Calculus II and Physics I. The sequence assumes familiarity with single-variable differentiation and definite integrals. Earlier [workshop lessons](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/learn/foundations) are optional. Open a subject or week directly. No placement result locks the reader out.

## How the plan was chosen

The [Duke mechanical engineering BSE sequence](https://mems.duke.edu/students/bse-degree-planning/) places laboratory Calculus II and introductory mechanics together. It later combines solid mechanics, linear algebra, dynamics, mechatronics, controls, thermofluids and senior design. The [Georgia Tech general mechanical engineering curriculum](https://catalog.gatech.edu/programs/mechanical-engineering-general-bs/) provides a second check on the technical breadth. The [ABET engineering criteria](https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2026-2027/) call for mathematical and scientific foundations, modeling, design and realization, and both mechanical and thermal systems. The sequence here is original. These sources inform subject selection and prerequisite decisions. They do not confer accreditation, credit, professional qualification or endorsement.

Each of the eight terms leads toward an engineering decision. Some subjects that a university combines into one class have their own place here. The last term includes technical electives. A learner can use any earlier subject to refresh a prerequisite.

| Term | Engineering work |
| --- | --- |
| 1 | Calculate work, reconstruct motion, write a reproducible calculation and specify a part. |
| 2 | Integrate over a body, identify constraints, account for a chemical reaction and solve support loads. |
| 3 | Solve initial and boundary value problems, reason about fields and test deformation models against material behavior. |
| 4 | Analyze a linkage, a cycle and a sensor circuit. Estimate numerical and statistical uncertainty separately. |
| 5 | Size a flow path, evaluate a transmission, calibrate instruments and relate a process to a drawing. |
| 6 | Analyze heat flow, resonances, feedback and mechanical design margins. |
| 7 | Check a finite element model, integrate controllers, evaluate thermal systems and cost, and define a capstone. |
| 8 | Plan motion, compare aerodynamic models, investigate failure and verify a design against its requirements. |

The [plan](../src/degree/catalog.ts) defines 34 subjects and the order in which they build on each other. The [published index](../src/degree/editions.ts) contains 14 weeks for each subject. Four investigations accompany each course. The build log reports the 48 workshop lessons separately. The last two terms include [a senior design project](senior-design.md) with a shared fictional client, drawing, revisions and test campaign. The plan concerns engineering and supporting sciences. General education choices and university-specific requirements vary.

## Planning a term

The [timetable](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses?term=1&week=1) groups the subjects offered in the same week. Each of the 112 weeks also has a short question connecting at least two subjects. Try the question on paper, then expand the reasoning. In weeks seven and fourteen, each available midterm or final appears beside its subject. Select a running paper to resume it, or a submitted paper to inspect the latest review. Use the syllabus for earlier submissions.

The link stores only the term and week. Attempts, help and drafts come from the current profile. Opening a solution never counts as an independent success. An assignment with writing remains a draft for self-assessment.

## A week of study

1. Read the opening question. On paper, identify the system, coordinates, units and relevant model limits.
2. Work through the derivation and try each example before opening its steps. Look for an independent check on the result.
3. Attempt the problem set. A valid first answer, later correction and answer after a hint are tracked separately. An invalid entry costs no attempt.
4. Record your reasoning under **Your work**. Compare the completed assignment with the review. The check is self-assessed and carries no independent score.
5. Use the section readings to investigate an assumption or a second method. A linked workshop experiment is a chance to test a prediction in a model.

Use physical equipment with appropriate supervision. A simulated trial only tests the stated model. An engineering program also needs team experience, supervised fabrication, physical experiments, design critique and assessed communication.

## Working with supplied data

Start with [the heater pulse](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/calc2/lab-01) or [the moving camera](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/physics1/lab-02). Write an optional prediction before opening the record. Every table identifies its synthetic origin, the measurement convention and the assumptions behind the exercise. The academic work here is interpreting and testing a model. Hands-on laboratory experience also requires setting up instruments, collecting measurements and working under appropriate supervision.

Select **Analyze selected rows** to choose two columns. Keep the observations you plan to use for independent checks out of the fit. The summary uses only selected rows and reports the sample standard deviation when it exists. The straight line minimizes squared vertical deviations with equal weights. Check whether that model makes physical sense. Two distinct points always determine a line. They give no independent evidence that it predicts the next observation.

Open **Compare predictions with all rows** to inspect observed minus predicted values. The analysis identifies predictions outside the fitted range. An observation can be withheld and still lie inside that range. If a column contains codes or trial numbers, give a physical reason before treating it as a continuous variable.

Use the CSV for the complete observation table. It contains the fixed column headings and numerical readings, including any rows left out of a fit. **Download my report** saves a separate text file with your prediction, current answers and report. It leaves the answer key out. Print a blank investigation for pencil work. Review the written argument yourself against the supplied reasoning. The software can check a numerical result without establishing that the argument behind it is sound.

The [investigation index](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses#investigations) links to the individual records. Each has its own address, printable sheet and static reader. Open a record online before using its cached copy offline. The calculation history, selection and report belong to the current profile. A change of data or exercise edition keeps earlier work separate from new answers.

## Studying away from a screen

**Print blank worksheet** opens the print dialog for the current problem set and take-home brief. The print view uses the original prompts, equations and choices. A student’s entries, opened hints, grades and assignment notes stay in the reader. Use the course and week printed on the sheet to check the work afterward.

The course catalog, available syllabi and each published week also have a static reading version at their usual address. It includes native MathML, examples, solutions under disclosures and reading links. The live checker, synced notes and exams require JavaScript. The first successful online visit can cache a week’s reading and interactive lesson for offline use. A visit to one week does not download the entire sequence.

## Publishing a unit

Use [the authored record](../src/degree/types.ts) and [the first calculus week](../src/degree/calc2/01.ts) as a template. Store two-digit files in subject order. Give each section a mathematical reason and an engineering use. Supply at least two distinct worked examples, three practice problems, a take-home brief and a specific reading with a purpose. Keep display equations in `math`. Use `String.raw` for TeX and plain prose elsewhere. State all assumptions before asking for a numerical answer. Use the shared unit engine and an explicit tolerance. Challenge at least one attractive wrong approach.

Supply separate solutions to the numerical practice in `tests/weekly/<subject>.ts` and check the results in the requested units. The test runner rejects a missing solution set. The earlier computing, graphics and chemistry suites live in `tests/core`.

Run `npm run courses:index` to rebuild the reader manifest. Run `npm run check` for the curriculum audit and tests. The audit checks prerequisites, titles, week order, coverage, answer parsing, distractors and strict KaTeX rendering. Review arithmetic independently as well. The index uses a separate key for each problem's givens, choices and answer contract. A changed problem cannot inherit the first attempt from an earlier version. Private assignments are separate by subject and week. Practice outcomes stay separate from the workshop evidence model.

## Publishing an investigation

Use [the investigation type](../src/degree/labs/types.ts) and place the week in `src/degree/labs/<subject>/<week>.ts`. Describe how each number was generated, identify the quantities and units, and state which rows may be used to determine parameters. Give a check that could contradict the proposed explanation. Distinguish interpolation, extrapolation and independent testing. Include a report with explicit deliverables and a review that follows from the observations.

Put independent calculations under [tests/investigations](../tests/investigations). Derive the results from the published rows. Rebuild the index with `npm run courses:index`, then run `npm run check` and `npm run check:programs`. Exercise data export, narrow tables, row selection, printing, static reading, offline recovery and private synchronization in the browser.

## Extended problems

After weeks seven and fourteen, use an [extended problem](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses#extended) to test a method in two settings. In [Calculus II](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/calc2/case-07), decide where to support a curved rail. The next rail has the same shape, a different distribution of mass and a removable tip. In [Physics I](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/physics1/case-07), a sample moves forward in the laboratory while sliding backward on its platform. Decide which relative motion controls the outcome.

1. Sketch the system and record a plan. Answer all of Part A, including your assumptions and a written defense. Check the answers together.
2. Try Part B before reading the full solution. An earlier hint or solution counts as help on any part you have yet to check. The record preserves your first check after you revise an answer.
3. Review the written argument against three criteria and identify what you would change. You can download your work or print a blank worksheet. The written review is self-assessed. The two parts are practice and stay separate from course exams.

Every subject includes both extended problems, two midterm forms and two cumulative final forms. The [project notebook](senior-design.md#keep-the-design-record) also spans both senior design courses.

## Taking a course paper

After week seven, try a 12-question midterm. After week fourteen, try a 20-question cumulative final. A second form changes the problems. Use an untimed attempt for a break between sittings. On a timed paper the deadline runs while the tab is closed, and an expired attempt submits on the next check. Timing supports self-study. This is a local-first application whose course packages include solutions for offline review, so it cannot provide proctoring.

A student can type equivalent units, leave working notes, mark confidence and flag a question. The review page identifies unparseable entries and missing responses before submission. It withholds scores and solutions until hand-in. Reopen a submitted form to review missed and low-confidence work by week. A new attempt creates its own report. Use the course record to return to a specific practice problem or saved assignment. Only answered problems count toward the practice total.

## Publishing a pair of exams

1. Start with [the exam schema](../src/degree/types.ts). Save both forms in `src/degree/assess/{subject}`. Keep the seven-week and cumulative coverage separate. Give each question a specific week for review, a reasoned solution and an independent check.
2. Verify the answer from the givens, including assumptions, limits, sign convention and response units. Try the most plausible wrong responses and an alternate unit system. Review both forms together and compare them with weekly practice.
3. Run `npm run courses:index`. Keep `issued.json`, `editions.ts`, `topics.ts` and `papers.ts` in the commit. The search index contains public titles, lesson questions, internal anchors and assignment names. It excludes grading keys and exam prompts.
4. Include a separate solution in `tests/assessment/{subject}.ts` for each issued problem. Verify all current forms with `node --import tsx --test tests/assessment/publications.test.ts`. The tests compare each recorded answer or choice with a second calculation or an explanation of the underlying principle.
5. For a previously issued form, retain the old file under its exact entry from `issued.json` followed by `.ts` before replacing the live file. The index fails if the old content changes or disappears. A saved attempt refers to one edition. This prevents later edits from changing the questions in a submitted report.

## Teaching a calculation in Python

The [computing course](../src/degree/computing/01.ts) starts with ordinary arithmetic. Students predict the output of a short, self-contained Python 3 example, compare the printed output line by line and read the explanation. The prediction carries no credit. They can copy the code for a local experiment. The website treats typed predictions as text. It never passes them to an interpreter.

Use the Python standard library only. Include all input data in the snippet. Do not read local files, access the network or use a learner’s answer in the snippet. Run `npm run check:programs` with Python 3 installed. The developer check executes only the fixed examples in isolated Python processes, compares their output against the lesson and requires at least two per computing week. [Numerical regression tests](../tests/core/computing.test.ts) separately compute each numerical practice answer and the bounds in the drive project.
