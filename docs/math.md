# Math at the machine

Each of the 48 lessons has a short, optional refresher. Its title names one operation. A worked example shows why the operation belongs at that point in the lesson. A second problem gives its own data, asks for one quantity and offers a rough estimate, a hint and a solution. The final check works back to a reading or a limiting case.

The camera refresher converts the fourth power of a length without suggesting a mechanical fix. The pump refresher chooses the midpoint of a sign-changing bracket without claiming it has found the operating point. The fixture refresher fits a slope to simulated readings through a known zero. Treating that slope as evidence of physical accuracy would require an independent experiment.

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

Run `node --import tsx --test tests/refresh/*.test.ts`. The suite checks all 48 examples, exercises and 108 incorrect-result explanations against separate calculations. It reads the printed quantities, checks the printed answer, and verifies 92 additional numbers in the reverse checks. The unit tests exercise 217 representations through both the estimate and answer paths. Schema tests include malformed and partial drafts. Static HTML tests cover hidden feedback, separate submissions, disclosure targets, duplicate instances and escaped input.

The catalog tests compare reference labels and URLs with the current course and check for repeated ten-word passages in guide prompts and a sample of 2,880 assessment instances. Those checks catch drift and copied passages. They cannot judge conceptual similarity, verify external sites or establish instructional effectiveness. Review changed examples for meaning and run the host application's browser checks for focus, persistence, narrow screens and keyboard interaction.
