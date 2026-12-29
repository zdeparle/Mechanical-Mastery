# Gas, flow and heat calculations

Open `/tools` and choose a setup. Each of these four calculators accepts editable readings and offers a worked check. **Keep for comparison** retains the current inputs while you change one condition. A number with a written unit overrides the menu beside it. Choose a unit beside a result to read the same quantity on another scale.

The [thermal catalog](../src/tools/thermal.ts) supplies 15 setups and 35 example records. Examples are idealized teaching cases. Each calculator links to the related lesson, the lesson calculator and the apparatus.

## One gas state and four ways to change it

Open `/tools/gas?case=pressure` and choose **Sealed syringe**. At 300 K, 0.050 mol of gas in 1.20 L exerts 103.93 kPa absolute. Keep that reading and change the chamber to 2.40 L. With temperature and amount fixed, the pressure falls to 51.97 kPa. If a regulator holds pressure fixed, the amount must change instead.

The [state calculation](../src/tools/thermal/gas.ts) solves for one missing quantity. Use `pressure`, `volume`, `amount` or `temperature` in the case parameter. All four quantities must be positive. Add local atmospheric pressure to a gauge reading first. The [ideal gas equation](https://www.grc.nasa.gov/www/k-12/airplane/eqstat.html) uses absolute pressure and temperature. With p in kPa and V in L, pV has units of joules. The [NIST constants table](https://physics.nist.gov/cuu/Constants/Table/allascii.txt) gives R and reference molar volumes for checking the scale.

Knowing one value of pV cannot tell you the work of a stroke. Open `/tools/process?case=isothermal`. Each first example starts with one mole at 300 K in 10 L. The gas is sealed and exchanges energy by heat and piston work alone. Heat Q is positive into the gas and work W is positive by the gas. Neglect changes in bulk kinetic and potential energy. The [first law](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics) then gives ΔU = Q − W.

| Case | Constraint and final condition | Final K | W in J | Q in J | ΔU in J |
| --- | --- | ---: | ---: | ---: | ---: |
| `isothermal` | Reversible at 300 K to 20 L | 300 | 1,728.94 | 1,728.94 | 0 |
| `isobaric` | Constant pressure to 20 L | 600 | 2,494.34 | 8,730.19 | 6,235.85 |
| `isochoric` | Locked at 10 L to 400 K | 400 | 0 | 2,078.62 | 2,078.62 |
| `adiabatic` | Reversible with no heat exchange to 20 L | 227.36 | 1,509.96 | 0 | −1,509.96 |

The isothermal stroke draws its work from heat entering the gas. The insulated stroke draws from stored energy. Insulation alone cannot justify the [reversible adiabatic relation](https://openstax.org/books/university-physics-volume-2/pages/3-6-adiabatic-processes-for-an-ideal-gas). A rapid free expansion is a different [process](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes).

The last three rows use constant γ = 1.4. From the [ideal gas heat capacities](https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas), Cᵥ = R/(γ − 1) per mole. The solver requires γ > 1 and flags ratios above 5/3, where Cᵥ would fall below the contribution of three classical translational degrees of freedom. The model assumes an ideal gas even when real substances might condense or change heat capacity.

## What the pressure taps see

Open `/tools/pipe?case=custom`. Start with a 10 mm bore, 10 m length, 0.02 mm equivalent roughness, density 1,000 kg/m³ and dynamic viscosity 1 mPa·s. Keep the speed at 0.10 m/s. The Reynolds number is 1,000, the Darcy friction factor is 0.064 and the pressure loss is 0.320 kPa. At 0.20 m/s the factor halves but the loss doubles. Try 0.30 m/s. The warning matters more than the last digit of the result.

The [pipe calculation](../src/tools/thermal/pipe.ts) uses steady, fully developed Newtonian flow in a horizontal circular pipe at constant density. Enter mean speed and inside diameter. The calculator uses the Darcy factor, with pressure loss expressed as inlet minus outlet. Head equals that loss divided by ρg with g = 9.81 m/s². Hydraulic power equals the loss in pascals times flow in m³/s. Add elevation, fitting losses and equipment efficiency separately for a complete pumping estimate.

- At rest, volume flow, pressure loss, head loss and hydraulic power are zero. The Darcy factor has no finite value. A zero-length segment can carry flow with zero distributed loss.
- Through Re = 2,300 the moving-fluid calculation uses f = 64/Re. The reduced pressure law 32μLu/D² avoids multiplying a very large factor by a tiny velocity head.
- From Re = 4,000 the [shared Darcy model](../src/rigs/physics.ts) used by [lesson 10.03](../src/rigs/fluids.ts) finds the positive root of the implicit [Colebrook equation](https://www.me.psu.edu/cimbala/me320web_Spring_2015/Lectures/Tablet_PC_notes/ME320_Lecture_21.pdf#page=2) in 1/√f. Relative roughness is limited to 0.05. A warning marks Re above 10⁸.
- The intermediate factors linearly interpolate the two endpoint values at the same relative roughness. These boundaries follow the workshop convention. Disturbances affect [transition](https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf#page=5). Use the interpolation only to explore the change of regime.

The `water` setup uses rounded 20 °C values of [998 kg/m³](https://web.mit.edu/2.016/www/handouts/2005intro_1x.pdf#page=3) and [1.002 mPa·s](https://srd.nist.gov/jpcrdreprint/1.5036625.pdf#page=5). The `air` setup uses [1.204 kg/m³ and 0.01825 mPa·s](https://pro-s3.mhem2.magento.prod.mheducation.com/downloads/products/9781264268221/Appendix_Kolar.pdf#page=3) at 20 °C and 101.325 kPa absolute. A `custom` fluid needs both properties at its operating state. If given kinematic viscosity, multiply by density in consistent units to obtain dynamic viscosity.

For air, a local teaching check flags velocity pressure or loss reaching 5% of the assumed inlet pressure. A loss consuming the inlet pressure is rejected. The 5% value is a conservative prompt to review [density changes](https://www.grc.nasa.gov/www/k-12/airplane/machrole.html). Smaller numbers still require a constant-density justification.

## Three heat paths and one changing temperature

Open `/tools/heat?case=conduction`. The [heat calculations](../src/tools/thermal/heat.ts) accept Celsius readings, including the ideal limit at absolute zero. Units with offsets belong to the temperatures themselves. The change from 32 °F to 212 °F is 180 Fahrenheit degrees or 100 K.

| Case | What to try | Independent check |
| --- | --- | --- |
| `conduction` | Reverse the two face temperatures of **Spreader pad**. | The 2 mm layer with k = 0.8 W/(m·K) and A = 0.01 m² keeps its 0.25 K/W resistance. A 5 K drop gives 20 W toward the second face. Reversing the drop gives −20 W. |
| `convection` | Select **Cooling plate**. Raise the fluid to the surface temperature, then try h = 0. | At h = 20 W/(m²·K) and A = 0.06 m², a 35 K excess drives 42 W outward. Matching temperatures give zero transfer with finite resistance. At h = 0 there is no finite resistance. |
| `radiation` | Compare **Warm camera case** with **Inside a hot chamber**. | The warm case emits 15.88 W and absorbs 8.07 W, losing 7.81 W overall. A hotter wall can reverse the net direction even while the case emits. |
| `cooling` | Choose **Camera module**. Compare the current heat rate in watts with the accumulated energy in joules. | A 60 J/K node with hA = 1 W/K has a 60 s time constant. From 80 °C toward 20 °C it reaches 20 + 60/e = 42.07 °C at 60 s. It still loses 22.07 W after releasing 2,275.63 J. |

The first two paths isolate [plane-wall conduction and surface convection](https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node123.html). A total wall-to-air estimate needs all participating resistances. The radiation case assumes an opaque diffuse gray surface inside a large black enclosure. The same fraction ε governs [emission and absorption](https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node135.html). Each [fourth power](https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer) uses kelvins. The solver factors their difference so nearly equal temperatures retain the sign of net exchange.

The [lumped model](https://www.et.byu.edu/~vps/ME340/TABLES/5.1.pdf) assumes one temperature, constant properties, fixed ambient and convection alone. It uses exposed area A, characteristic length V/A and Bi = hV/(kA). A warning at Bi ≥ 0.1 calls for checking internal gradients. The module example matches the heat capacity and convective conductance of lesson 11.04 using equivalent solid properties. Its Biot number belongs to this idealized solid. With h = 0 there is no finite time constant. The temperature stays fixed. A colder body warming in a bath reports negative outward heat and energy.

## Verification

Run `node --import tsx --test tests/tools/thermal*.test.ts` with the project dependencies installed. The [tests](../tests/tools/thermal.test.ts) replay every default and example, exercise unit menus and invalid inputs, and check each model against independent arithmetic. The piston tests integrate pressure over volume. The pipe tests use Poiseuille flow, inverse Colebrook solutions and three [published Moody chart readings](https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf#page=6). The radiation tests derive the Stefan–Boltzmann constant from SI defining constants. Separate comparisons check agreement with the lesson implementations.

The [consistency checks](../tests/tools/thermal-consistency.test.ts) also retype inputs in compatible units and exercise 256 distinct gas states, pipe segments and plates per family. They compare reverse strokes, pressure losses at two roughnesses, and a single cooling step with two consecutive steps of the same total duration.

The stored values remain unrounded. Narrow piston strokes use logarithm and exponential increments directly. Short heating steps compute the released energy before subtracting temperatures, and late heat rates use the decaying temperature excess. Out-of-range calculations raise a field or model error. A mathematically undefined reading includes an explanation. These checks establish numerical behavior within the stated models. Physical validation requires independent measurements.
