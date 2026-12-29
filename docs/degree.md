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

The [plan](../src/degree/catalog.ts) defines 34 subjects and the order in which they build on each other. The [published index](../src/degree/editions.ts) contains only available material. The build log reports those counts separately from the 48 workshop lessons. A listed subject in preparation contributes zero completed coursework. The plan concerns engineering and supporting sciences. General education choices and university-specific requirements vary.

## A week of study

1. Read the opening question. On paper, identify the system, coordinates, units and relevant model limits.
2. Work through the derivation and try each example before opening its steps. Look for an independent check on the result.
3. Attempt the problem set. A valid first answer, later correction and answer after a hint are tracked separately. An invalid entry costs no attempt.
4. Record your reasoning under **Your work**. Compare the completed assignment with the review. The check is self-assessed and carries no independent score.
5. Use the section readings to investigate an assumption or a second method. A linked workshop experiment is a chance to test a prediction in a model.

Use physical equipment with appropriate supervision. A simulated trial only tests the stated model. An engineering program also needs team experience, supervised fabrication, physical experiments, design critique and assessed communication.

## Publishing a unit

Use [the authored record](../src/degree/types.ts) and [the first calculus week](../src/degree/calc2/01.ts) as a template. Store two-digit files in subject order. Give each section a mathematical reason and an engineering use. Supply at least two distinct worked examples, three practice problems, a take-home brief and a specific reading with a purpose. Keep display equations in `math`. Use `String.raw` for TeX and plain prose elsewhere. State all assumptions before asking for a numerical answer. Use the shared unit engine and an explicit tolerance. Challenge at least one attractive wrong approach.

Run `npm run courses:index` to rebuild the reader manifest. Run `npm run check` for the curriculum audit and tests. The audit checks prerequisites, titles, week order, coverage, answer parsing, distractors and strict KaTeX rendering. Review arithmetic independently as well. The index uses a separate key for each problem's givens, choices and answer contract. A changed problem cannot inherit the first attempt from an earlier version. Private assignments are separate by subject and week. Practice outcomes stay separate from the workshop evidence model.
