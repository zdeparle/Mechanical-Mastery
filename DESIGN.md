# Mechanical Mastery · Field notes

[Instrument Studio in Figma](https://www.figma.com/design/UHF8Kv3Lne1ALIPBCYFm5P) is the shared drawing room. This standard follows the owner's final Mechanical Mastery Design Kit. The four supplied concept screens govern composition. Only Field notes and Night shoot remain active. The previous studio cover is archived for comparison. No concept image ships in any form.

## One illustrated handbook

**C is the book.** An ivory spread, one dominant technical illustration and a question you can answer by touching the machine. Use a narrow reading column and about two thirds of the width for the figure. Align the overline, figure controls, main action and assembly slider on common baselines. Keep a clear margin, a fine rule and a visible folio. Let constrained screens stack the figure between the question and the control. Make the drawing enlargable without a drag. Reflow legends separately. Each page, problem, note and review should be recognizable as part of the same book.

**B opens the story.** The small working shot expands into the same figure. Use a cool dusk miniature set, practical lamps and a fixed nearby registration target. The level lens translates down. The target rises in the image. A distant skyline should barely shift. Replay the actual result, compare two frames and return with the rig unchanged.

**Read a section in ink.** Keep the cut, hatching, reference axis, vermilion probe, signed readings and both stress triangles on the same ivory page. Compare the two orientations on a common scale. Offer a keyboard-controlled cursor, true deformation scale and values in a table. The prior X-ray treatment, graphic controls and studio display direction are superseded.

## Four signature screens

1. **How machines work.** A large two-line book title with an italic last word. The motorcycle is one design rendered twice at the same scale, registration and angle. Drag or use arrow keys to move the divide. The first three illustrated entries lead to real lessons on gears, bending and pistons.
2. **Continue learning.** Use the saved machine, decision and reading position. For Night shoot, set the line illustration over the evening city. Never assume a guest has completed work. The workshop selection opens working mechanisms.
3. **Drawing.** Show the folio, Drawing / Film switch, short prediction question, shot inset and a large dotted drawing field. Start with no prediction. Connect a circular detail to the carriage wheel. A single position control scrubs the assembly. Keep the chapter, hint and step visible.
4. **Film.** Keep the same header and show a wide, matched cinematic take with a label attached to the rail. Controls, elapsed time and captions remain available. Show the observed result before the explanation and offer a direct adjustment. Maintain the same camera parameters across the cut.

## Building the opening plates

The [roadster profile](media/covers/roadster-profile.ts) sets the wheel centres, suspension, shaft and body contours for the engraving and [Blender scene](media/covers/roadster.py). Align the hubs and contact patches before comparing smaller details. Each wheel carries 36 spokes. The chain has 86 links on 17 and 43 teeth. At the middle position of the slider, follow one line across the tank, then check the frame tube, seat and road. The divider never rescales either machine. At both ends leave the learner a control to come back. Test pointer, arrow keys, Home, End, reset, a missing plate and a 390 px viewport.

The [returning cover](media/covers/rail-three-quarter.ts) uses a pen drawing of the same carriage, lens and stands as the lesson. The evening [harbour](media/covers/harbor.ts) is a separate painted backdrop. Keep the instrument, lens, skyline and controls on distinct layers. The saved position belongs to the lesson. The live slider beneath the shelf sets the opening measurement. Use descriptive text when the visitor has no saved work.

The night render uses the 2K [Salt Rock Beach Dusk](https://polyhaven.com/a/salt_rock_beach_dusk) lighting probe under [CC0](https://polyhaven.com/license) for indirect light and reflections. The waterfront, lights and motorcycle are modelled in the scene. Put [the original HDR](https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/salt_rock_beach_dusk_2k.hdr) in `.cache/` for an art rebuild. The script verifies its SHA-256 digest before use. The web build uses the checked-in WebP plates. It needs neither Blender nor the probe.

```sh
node --import tsx media/covers/roadster-ink.ts
blender -b --factory-startup --disable-autoexec --python-exit-code 17 \
  --python media/covers/roadster.py -- --probe .cache/salt_rock_beach_dusk_2k.hdr \
  --device METAL --resolution 3 --samples 165
node --import tsx media/covers/rail-three-quarter.ts
node --import tsx media/covers/harbor.ts
node --import tsx media/covers/vignette-build.ts
node --import tsx media/covers/responsive.ts
node --import tsx media/covers/responsive.ts --check
```

The original render used Blender 5.0.0 Alpha, revision `35d3f3f028c9`. Select `--device CPU` on machines without Metal. Review the lighting again when changing renderer or hardware. The last command checks the responsive sizes against the existing source plates.

### Opening a book again

When the most recent work is in a course, give its [frontispiece](src/degree/StudyCover.tsx) the same space as the returning camera. Set the course title in the companion book’s type, lead with the week or paper, then offer one primary action. A reader who has already written something needs a place to continue. Keep the text of the answer, grade and private notes on the page where they belong. Preserve a route to the workshop.

The smaller cover files preserve the same wheel centers and bounding box. If the ink arrives first, fill the width with the drawing. If the evening view arrives first, show that machine. The divider picks up the last selected value when both are ready. Reserve the geometry of the three smaller figures and give the motorcycle priority on a slow connection.

Use `python3 media/covers/cover-type.py --check` in the font authoring environment with FontTools 4.43.1 and WOFF2 support. This compares the opening faces with the installed Source Serif 4 and Inter outlines, weights and optical sizes. Update the list of headings in the script when changing a title. Omit `--check` to rebuild. Retain the [type licenses](public/licenses) with the work. The complete Latin faces remain available to other pages.

## Ink, type and motion

- Paper #FAF7EF, ink #191A18, muted graphite #595B57, vermilion #EB4824 on the part under study. Use oxide #AC3019 for small accent copy or focus. Primary buttons use ink with ivory type. Reserve the saturated color for parts and marks. No lime.
- Applied loads #AC3019 with solid tips, reactions #00655C with open tips, motion #815218 dashed and internal quantities #4B5185 paired on paper. Label compression and tension directly. Indicate magnitude, sign and unit independently of color.
- Local Source Serif 4 with optical sizing and occasional emphasis in italic, Inter for instructions, IBM Plex Mono for folios, axes and readings. Keep numbers tabular. Set equations as selectable math. In the first frame, Times New Roman or Times keeps the large headlines close to their final line breaks until the local fonts arrive. The static reading route retains the complete typographic system without JavaScript. Maintain generous reading measure and a 4 px baseline. Use restrained 1 px rules and at least 44 px touch controls where possible. Keep high contrast, visible focus and keyboard parity.
- Construct axonometric figures from authored geometry. Differentiate contour, hidden edge, section and hatch. Put numbered leaders on the parts they identify. Explode along assembly axes, including the screws and mating holes. Preserve orientation across media. A camera move should help a learner see a physical change. Make still states useful. Respect reduced motion and audio preferences. Keep the period of free manipulation entirely under the learner's control.

## Teach from a specific observation

The challenge is “Why does the shot drift?” The first decision asks “Where will the camera dip the most?” Keep the solution name out of headings, thumbnails, preset selection and clues until a decision. Let someone try an idea without grading the prediction. Show the result before the explanation. A learner can lift the carriage, inspect its section, try a change and replay from the same position. Label any visual magnification. Keep the analytical model separate from surface appearance. Preserve the exact apparatus state on a detour.

Write as if pointing at the machine. Introduce terms where the learner needs them. State the geometry, sign, units, constraints and limits that make a numerical answer possible. Use real readings and avoid generic praise, stock transitions and slogans. A repair should indicate a specific next move and allow a fresh check. Review each hint, question, empty state, script and caption separately. Never imply verified learning gains or human approval.

## Coursework on paper and on screen

Open a week with a specific engineering question. Put assumptions and units next to the calculation they constrain. Keep the derivation, example and independent attempt distinct. Teach through the consequence of a decision. A student comparing two estimates should be able to see what changed and what held still.

The investigation starts with a prediction and opens into a ruled observation table. Keep quantities aligned, carry units in the headings and identify synthetic data in words. Label each fitted, withheld and extrapolated value in text. At narrow widths the table owns horizontal scrolling. Printing must keep data and instructions legible while leaving all saved answers and reviews off the blank worksheet.

### Course typography and illustration

A student moving from a book to a problem should recognize the chapter they have open. Match the assigned edition’s rhythm of title, section number, example and solution. Use the [editable textbook studies](https://www.figma.com/design/UHF8Kv3Lne1ALIPBCYFm5P?node-id=5-2) alongside the [companion list](docs/degree.md#a-companion-text-for-each-subject). Keep the workshop navigation, control labels, feedback and engineering color conventions consistent.

The [course opening](src/degree/books/Opening.tsx) carries one original [subject drawing](src/degree/books/draw), an engineering question and the companion credit. Give the drawing a particular purpose. Use the location of a section cut in solids, a temperature gradient in heat transfer or the arrangement of a scanner drive in senior design. Leave sufficient room around the title for its longest word at 320 px. Keep publisher covers, page images and private file paths out of the site.

The [companion](src/degree/books/volumes.ts) stays with the course through the syllabus, reading, practice, investigations, exams and record. Open a week with its actual reference even if a second text supplies that lesson. Use the order on the page for section numbers. Preserve existing fragment addresses when the order changes. In [binding](src/degree/books/binding.css), [chapter openings](src/degree/books/chapter.css) and [examples](src/degree/books/examples.css), keep readable contrast on paper and in dark mode. Check enlarged text, grayscale print, keyboard focus on a repeated link and the first page before scripts run.

### Reading a problem

Give the physical arrangement, observations and task their own paragraphs when the change of subject warrants a pause. [Exam paragraph breaks](src/degree/paragraphs.ts) belong to a specific edition. Keep a number and its unit on the same line, preserve the original words for reading aloud and let a long equation break at a relation. A change of reading order or of physical meaning calls for a new question.

On a study sheet, keep the student's argument above the explanation. A worked answer should show the reasoning, say when the method applies and give an independent check. Distinguish the source for that example from the book assigned to the week. In print, put both references alongside the solution. Keep the blank version free of hints, answers and personal notes.

### Following the reader’s book

The [reading index](src/degree/books/BookFinder.tsx) should read like an index inside a cover. Keep the title, authors and edition together. Set each reference in the selected book’s accent and align the printed page with its PDF counterpart. A student should recognize the same section on the page, in the lookup and at the top of the lesson.

Leave room for a student to make a prediction before the solution. Place the first margin field above the comparison and the revision below it. Keep the same type, line spacing and scale when a reader returns to their notes. A blank worksheet leaves room to reason on paper and omits personal writing.

### Studying from memory

Keep the companion book visible throughout practice in one course. In mixed practice, keep the question, controls and drawing in the neutral workshop style until the learner responds. The typeface or color alone could identify the subject. Show the book’s style with the response and with any archived answer. A prerequisite refresher belongs to the course being studied. Its reference names the book from the earlier lesson, and following it opens that lesson in its own type and color.

Draw the givens for a single variant. If a learner needs to infer a reaction, place a section cut or sketch a response, stop before that step. Never use the other question’s diagram to fill an empty slot. Preserve labels and the equivalent description when printing or reading without scripts.

On a printed prerequisite check, put the question and its drawing beside each other. Check the longest label at actual size. Keep three first questions together and start their follow-ups on a new page. Preserve the course typeface, source of a dimension, writing space and path back to the course.

### When a condition changes

Keep the coordinate origin, direction of force and units consistent from one drawing to the next. In the gripper problem the same two jaws hold the same block. Moving the insert changes the weight distribution. Show where the adjustable carrier touches the block and preserve the original midpoint as a datum. Holding the viewpoint fixed lets a reader see which moment arm changed and which distance stayed the same.

Keep the first drawing, question and writing space together. Start the changed conditions on a fresh page so the second sketch stays out of sight during the first attempt. If a student must construct a free-body diagram, show the geometry and the applied loads. Leave the choice of body, cut and reaction directions to the student.

### Reading an exam

Keep the subject’s chapter type, paper, rules and ink. Put the paper title and current question number in one running head. Separate a long setup, trial evidence and the decision at sentence boundaries. Keep a measurement and unit together. When two complete equations share a line, let them stack on a narrow page while the reader receives one mathematical expression.

Show the figure again in the submitted paper at the same question number. Give every solution its own argument and check before the textbook reference. Keep the reference and its further exercise out of the live exam.

### Problem drawings

Put the figure next to the words it clarifies. Show the actual applied loads, kinematic pairs and dimensions. Preserve an unknown when drawing it would solve the task. A pin and a roller need to look and act differently. Keep a plotted interval faithful to the scale. Use separate views when a single projection would misstate the mechanism.

Use the paper color for open cuts, a fine hatch at fixed boundaries, long and short dashes on centers, a filled head for force and a broken arrow for travel. Label the object or quantity as well as using color. Set labels in the book’s monospaced face. Place leaders in open areas and check the drawing on paper in grayscale. The caption carries the example or problem number. The accessible description supplies the setup in words.

A drawing can enlarge within its own column. Keep the page at reading width. Show prompt drawings on an unmarked worksheet and reserve worked constructions for the response. Check the neighboring question, figure, dimensions and space to write together on A4 and Letter.

Use a fixed scale inside an enlarged drawing. Give the title and keyboard focus outline separate space. When a dimension line continues off the edge, show a position bar and two directional controls. Move less than a viewport at a time to keep one feature in view. Hide the movement controls and instructions when the whole figure fits.

### Choosing a point on a graph

Keep the drawing, the moving instrument and the learner’s sample distinct. A dashed guide with a triangular head follows the run. A ring marks the chosen row. Moving the instrument must leave the chosen row available for comparison. Print the row with its axis labels and units, including a face or approach direction where needed. Let a tap, the arrow keys and the sample table address the same measurements. Leave space between the focus outline and the printed value.

A connecting stroke makes a physical claim. At a point force, show both one-sided shear limits with open ends. At a thermal joint, show the temperature of each real face with a closed end. On a pressure–volume cycle, keep the constant-volume legs and indicate traversal direction. Preserve coincident and reversed abscissas in the order the experiment produced them.

Each illustrated practice question takes its dimensions from the copy in the student’s hands. Label every force by direction and every dimension by unit. Describe the fixed constraints and the measurement task without revealing the result. Keep the readable data next to the plate when the figure is enlarged.

### Moving from the drawing to a measurement

Start the film with the observation that the learner can repeat. In the rail lesson the roofline crosses a fixed guide. Hold the field of view, load, origin and camera speed steady between takes. Trace the movement to its cause in the section drawing and carry the same sign convention back to the measurement. State when a displacement has been enlarged.

Keep the lower strip free of dimensions for captions. A missing recording opens the corresponding written scene with the same controls. Following a chapter back to the film should leave the playhead there on reload. Neither a viewing nor a saved clip counts as an independent solution.

A diagram that a learner is still drawing should show precisely the choices made so far. Mark each force with the same number as its control. Leave a gap between unconnected observations. Preserve contradictions until the learner revises them. Keep the graph and the editable table together on a narrow page.

When the carriage is still, use the studio frame for that exact position, orientation, lens and magnification. Reuse its projected measurement point too. Keep the numerical reading tied to the load and section as the displayed bend grows. An unavailable image should reveal the readable drawing and a retry control.

### Comparing conditions on paper

When the learner predicts a reading, withhold that value from axes, dimension labels, accessible descriptions and printed tables alike. After the check, show the measurements next to the original forecast. A changed design has a second plate with the same datum. In a two-course problem, present the references for each method beside its own solution.

### Drawing a design decision

Each project has a machine and two related plots. Start with the question the drawing should let someone answer. Show the rover in relation to its hoist and give the rail section its own dimensioned end view. Show the cutting tool above the face it actually leaves. Leave the airflow outside the sealed camera. Use a broken line for the requested profile and a continuous line for the computed response. Label each axis with its quantity and unit, distinguish curves without relying on color and carry the same instant through all three views.

For a small screen, move the legend and the measured value clear of the working area. Enlarge the drawing without starting the mechanism. Keep the underlying readings available at the same controls. Closing an enlargement returns the reader to the control that opened it. A previous design keeps its geometry even while the reader experiments on a new one.

### A drawing beside the estimate

A worked example needs its own figure. Draw the forces where they act, separate the section view from the side view and label the distance between the support centers. A second setup deserves a new drawing. If a point load becomes a distributed load, preserve its total and the span, then draw both distributions to make the changed condition legible.

Put the caption under the figure. Include every given needed to read the picture by ear. Stop before the inference the learner has to make. Check the drawing at 320 pixels and on a printed page. For high contrast, keep dimension text independent of fills and use a visible line style for each reference.

## Review before release

Inspect the working spread, footage, exploded assembly, stress probe and return to paper at 390 and 1440 px. Record a continuous comparison. Check 360, 768 and 1586 px, grayscale, keyboard, static fallback, zoom, reduced motion and high contrast. Review a quiz and evidence page beside the opening. Inspect contact, load paths, silhouette, hatching and projection at full scale. Compare against C first and B for the film. Log concrete changes, authorship, source, license and the actual scope of verification. Preserve the independent review record.

### A decision across two terms

In the scanner study, keep the selected shaft, pulley and bearings together with the load condition. Carry the same part designation into the notebook and printout. A change from 30 N to 36 N should be easy to spot. Keep predicted displacement, allowed position and the independent observation on a common signed axis. Use distinct labels and end marks so the overlap remains legible in grayscale. Leave space for the writer to name a competing explanation and a test.

For a warm-up, show the worked argument, one new calculation and the separate solution in that order. Put each figure above the part of the argument it supports. On a phone, break a long equality at the next operation and retain the alignment of the terms. Let a reader expand a drawing without losing their place or seeing the result.
