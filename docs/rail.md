# Four decisions on the camera rail

These are optional experiments in lesson 06.03. Each starts with a different question about the same bar. They share the camera’s physical model and have separate saved settings. No experiment here adds a test score.

## Holding a frame

At the center mark the first and second exposures can open without waiting for a graphics context. The [studio run](../media/covers/center.ts) records both the image and the projected position of the measurement point. It uses the same beam calculation, lens, lighting and model as a live shot. Six states for each of two aspect ratios cover the usual comparisons. The largest file is 236,038 bytes. The browser requests just the matching view.

[Frame selection](../src/views/firstExposure.ts) requires a stationary carriage exactly 500 mm from A. The orientation, reversal, scale, reference overlay, viewing angles and framing must match. A whole-pixel rounding allowance applies to the viewport alone. Movement, another framing or a different setting uses the live model. Losing the image leaves the engineering drawing and a keyboard retry. Changing the display scale moves the mark on the screen and preserves the measured displacement.

Use `node --import tsx media/covers/center.ts --check` to verify the 12 poses, recorded projections, file sizes and hashes. Omit `--check` to photograph the studio again. Review both frames at each setting after a change. The [narrow-screen test](../tests/browser/filmExposure.spec.ts) switches from the side view to the view through the lens and back, then repeats the measurement with the rail on edge.

## What the measurements describe

Take a straight, uniform beam. A single 100 N force moves slowly between level supports A and B, 1,000 mm apart. The original support pair is a pin and roller. The third-support experiment changes the contact rules explicitly. Use 200,000 N/mm² for the elastic modulus. Ignore self-weight, local contact deformation, shear distortion, twisting and vibration. The experiments predict bending under these assumptions. A real overhead mounting would also require appropriate strength, stability, joint, fatigue and dynamic checks.

For a load a millimeters from A, let L be the span and b = L − a. Reactions at A and B are Pb/L and Pa/L. Peak moment is Pab/L under the load. The downward displacement at the load is Pa²b²/(3LEI). With the load at the center, this reduces to PL³/(48EI). The [Purdue beam tables](https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2024/02/ME-323-Craig-Superposition-Tables.pdf) give the corresponding point-load solutions. The [model](../src/rail/model.ts) converts section dimensions in millimeters to SI internally and returns drop in millimeters.

### Where should the probe go?

Open `/harder/06-03?part=gauge`. The flat section is 40 mm wide by 10 mm deep. With the load 100 mm from A, the camera drops **0.40500 mm**. A scanner finds a drop of **0.94785 mm** at 425.544 mm. The bending moment is already falling at that point. Maximum bending moment locates the largest fiber stress on a uniform section. Maximum deflection depends on the slope of the whole deflected profile.

For a load in the left half, measure u from B on the longer segment. The deflection there is Pau(L² − a² − u²)/(6LEI). Its derivative vanishes at u = √((L² − a²)/3). Reflect the result for the other half. A load directly over a support gives no bending and no unique lowest point.

The camera and scanner thresholds differ. With a 0.50 mm limit, the last whole millimeter from either support is 112 for the camera and 52 for the entire span. Compare the two neighboring marks. On edge, the camera and scanner clear the full span.

### What force does the third support carry?

Open `/harder/06-03?part=stop`. A and B are now frictionless seats that can push up and lose contact. A separate guide restrains horizontal translation without a vertical force or moment. Stop C sits at c with an initial gap g. A spring stop has stiffness k in N/mm. The rigid stop has zero compliance. A removed stop has zero force.

Three vertical reactions and two independent equilibrium equations leave one unknown. Compute the free drop d at C and the downward displacement f there per newton applied at C. Once the gap closes, d − fR = g + R/k gives the upward reaction R. This is the [force method with a displacement condition](https://eng.libretexts.org/Bookshelves/Civil_Engineering/Structural_Analysis_(Udoeyo)/01%253A_Chapters/1.10%253A_Force_Method_of_Analysis_of_Indeterminate_Structures). A negative reaction would require a seat to pull. Use the [unilateral contact conditions](https://web.mit.edu/kjb/www/Principal_Publications/Stability_and_Patch_Test_Performance_of_Contact_Discretizations_and_a_New_Solution_Algorithm.pdf#page=2) to decide which seats still carry load.

| Trial | A | C | B | What to check |
| --- | ---: | ---: | ---: | --- |
| Flat, centered, rigid, 0.50 mm gap | 8 N | 84 N | 8 N | C removes 2.625 mm at 0.03125 mm/N. |
| Same setup, 32 N/mm spring | 29 N | 42 N | 29 N | The spring compresses 1.3125 mm after contact. |
| On edge, same gap | 50 N | 0 N | 50 N | The center drops 0.1953125 mm and never reaches C. |
| Flat, camera at 250 mm, rigid center stop, no gap | 50 N | 50 N | 0 N | A trial with both ends down gives −9.375 N at B. B lifts 1.171875 mm. |

In the last case, equilibrium fixes the reactions on A and C. The unloaded overhang follows the tangent at C. In the [solver](../src/rail/contact.ts), adding a rigid rotation to the reference deflection enforces the stop position with the same curvature. The extrema search splits the span at loads, supports and changes in the sign of moment. The slope is monotone over each resulting interval.

Try placing a rigid stop at the scanner’s original low point with a 0.50 mm gap. It enforces that drop at the stop, yet the rail drops about 0.510 mm near 358 mm. Inspect the entire profile again after changing the support.

### Can any solid rectangle work?

Open `/harder/06-03`. Fix area A at 400 mm² and limit height h to 24 mm. Substituting b = A/h into bh³/12 gives I = Ah²/12. This increases with positive h. The deepest allowed rectangle therefore gives the smallest possible drop. At 24 mm it still drops **0.542535 mm**. Rejecting the solid rectangle with this calculation is a valid solution. Changing the allowable drop later leaves the original question intact.

### Does the shop carry a size that fits?

Open `/harder/06-03?part=flanges`. Two equal flanges of thickness t and a 4 mm web share the same area and 24 mm depth. The width is 4 + 152/t mm when t is in millimeters. Put each flange’s centroidal inertia and its area times the squared offset into the sum. Compare the result against an outer rectangle with the two voids removed.

The 18.40 mm opening leaves 18.32 mm with two 0.04 mm liners. The cable adds a 1 N force at the camera. With a 0.50 mm sag limit, no stock thickness works. On the 0.1 mm grid, 10.6 and 10.7 mm pass the original brief. Only 10.7 mm passes with liners alone. Only 10.6 mm passes with the extra force alone. With both changes, none of the listed cuts qualifies. A **10.62 mm** section would meet both nominal limits if a finer cut were available. Manufacturing variation remains outside this calculation.

## Reproduce the checks

Run `npm run lesson -- 06-03` to inspect the four source references in `extensions`. Run `npm run audit:content` for the cut lists and benchmark values. The [beam tests](../tests/core/railContact.test.ts) assemble an independent bending-element solution, including spring compliance and the possible active contact sets. The [section tests](../tests/core/bracket.test.ts) compare all 464 combinations of size list, cut and operating condition. The [handoff tests](../tests/core/railTransfer.test.ts) check saved values, units, URL limits and return destinations. The browser paths are in [rail-survey.spec.ts](../tests/browser/rail-survey.spec.ts) and [bracket.spec.ts](../tests/browser/bracket.spec.ts).
