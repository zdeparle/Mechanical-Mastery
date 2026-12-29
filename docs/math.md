# Math at the machine

Each of the 48 lessons has a short, optional refresher. Its title names one operation. A worked example shows why the operation belongs at that point in the lesson. A second problem gives its own data, asks for one quantity and offers a rough estimate, a hint and a solution. The final check works back to a reading or a limiting case.

The camera refresher converts the fourth power of a length without suggesting a mechanical fix. The pump refresher chooses the midpoint of a sign-changing bracket without claiming it has found the operating point. The fixture refresher fits a slope to simulated readings through a known zero. Treating that slope as evidence of physical accuracy would require an independent experiment.

## Interpreting feedback

A bare number uses the displayed unit. In a percentage field, `42`, `42%` and `0.42 ratio` describe the same result. A tolerance of ±0.01 percentage points accepts 41.99% through 42.01% in this example. A logarithm of a volume ratio is dimensionless. The ratio itself is only the input to the logarithm.

The checker resolves units before comparing numbers. Eighteen combinations of exercise and unit type identify a possible intermediate step. For instance, a signed impulse in N·ms still needs division by elapsed time to give mean force in N. A nearby wrong result can suggest a calculation worth checking. It cannot establish which calculation the learner used.

On a keyboard, `18000 mm^4` represents the printed 18 000 mm⁴. A space before the unit is fine. A thousands separator such as the space in 18 000 prompts a formatting correction. The checker never joins the digits silently.

## Engineering distinctions under test

- A straight position segment supports linear interpolation. Its endpoints alone also admit curved paths. A centered velocity difference gives an average acceleration even across a corner where there is no single instantaneous acceleration.
- A returning strap can travel farther than its final outward displacement. The stretch disappears exactly when the separation returns to the taut length. Another reduction introduces slack.
- A delay and an advance can describe the same phase of a periodic signal. Specifying a sign convention and an interval one turn wide selects one representation. A frequency estimate based on successive positive crests needs one such crest per cycle.
- For reversible piston motion at constant temperature, integrate ideal gas pressure against volume. Dividing the work by nRT checks the sign and size of the logarithm. [OpenStax on work and the path of a process](https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy) gives the physical basis.
- Parallel paths add heat transfer rates at a common temperature difference. Conductance therefore uses W/K. The [MIT thermal resistance discussion](https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node118.html) gives the parallel balance.
- Fin efficiency compares actual heat transfer with the rate from the full fin area held at base temperature. Effectiveness compares it with the heat transfer rate from the uncovered footprint. Only efficiency weights the exposed fin area here. The [BYU fin performance equations](https://www.et.byu.edu/~vps/ME340/TABLES/3.6.3.pdf) show the two denominators.

## Embedding and search

Use `mathTitles[id]` from `src/refresh/catalog.ts` for search results. The title table contains no worked answers. `loadMath(id)` resolves one chapter of four exercises and rejects unknown lesson IDs. The shared catalog has no React, rig or assessment dependencies.

Mount `<MathRefresh id={id}/>` from `src/refresh/index.tsx` inside a lesson or a dedicated page. The host supplies the enclosing heading or disclosure. Mount on first expansion to defer loading. Keep the component outside any form. It supplies its own subhead, a separate form for each calculation, a retry action if the chapter cannot load, and keyboard controls for both disclosures. A learner may skip the estimate and edit either reading without clearing the other.

## Drafts

One key, `math:<lesson id>`, holds an ungraded draft. The record contains a version, two text fields and four booleans. `estimated` and `checked` request feedback for the saved estimate and answer. `hint` and `solution` preserve the open disclosures. Editing a field clears its own check flag. Feedback is computed again from the current text. No scores, attempts, mastery state, machine settings or answer keys are stored here.

The shared guard is `validMath(value)` from `src/refresh/schema.ts`. For synchronization, validate the full key against a single published skill and validate the value with this guard. Each text field holds at most 100 characters. Drafts may include unfinished input. A check flag needs nonblank text. Keep the guard free of imports so the sync transports can consume it without loading the course.

## Authoring

1. Add a title and one record to the appropriate chapter. Start with a question someone could ask about a real reading. State the sign, time window, baseline and any assumptions needed for a unique result. Keep the actual assessment and design decision separate.
2. Write the example and a second, different problem. A learner opening just the second problem should have every necessary value. Give the answer in the requested unit with its absolute tolerance. A zero tolerance allows only floating point roundoff. Use a count domain when fractional answers are physically unavailable.
3. Choose an inclusive rough interval and explain it by rounding inputs or checking a bound. This interval is a teaching choice. It does not change the answer tolerance or establish a safe operating region.
4. Work out at least two plausible incorrect results. Explain a calculation that could produce each value, leaving room for a different explanation. Values are compared after unit conversion. A near match has a rounding allowance capped by the distance to the next explanation or accepted answer. A numerical coincidence cannot diagnose a learner.
5. Write a targeted hint that leaves the last step open, a full solution and a way to check it. Use a reference already listed by the corresponding rig. The reference supplies engineering context. The examples, estimates and exercises are original.

## Verification

Run `node --import tsx --test tests/refresh/*.test.ts`. The suite checks all 48 examples, exercises and 125 incorrect-result explanations against separate calculations. It reads the printed quantities, checks the printed answer, and verifies 92 additional numbers in the reverse checks. The unit tests exercise 217 representations through both the estimate and answer paths. For each, they test both endpoints of both intervals and a value just beyond each endpoint, making 1,736 boundary checks. Schema tests include malformed and partial drafts. Static HTML tests cover hidden feedback, separate submissions, disclosure targets, duplicate instances and escaped input.

The catalog tests compare reference labels and URLs with the current course and check for repeated ten-word passages in guide prompts and a sample of 2,880 assessment instances. Those checks catch drift and copied passages. They cannot judge conceptual similarity, verify external sites or establish instructional effectiveness. Review changed examples for meaning and run the host application's browser checks for focus, persistence, narrow screens and keyboard interaction.
