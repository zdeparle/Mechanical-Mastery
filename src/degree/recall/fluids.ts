import figures01 from '../figures/returns/fluids/01'
import figures02 from '../figures/returns/fluids/02'
import figures03 from '../figures/returns/fluids/03'
import figures05 from '../figures/returns/fluids/05'
import figures06 from '../figures/returns/fluids/06'
import figures07 from '../figures/returns/fluids/07'
import figures11 from '../figures/returns/fluids/11'
import figures13 from '../figures/returns/fluids/13'
import figures14 from '../figures/returns/fluids/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:3, objective:"Infer shear traction from relative wall motion across a Newtonian film.",
    checks:[
      numerical("A Newtonian oil film 0.40 mm thick separates two large parallel plates moving to the right at 1.1 and 0.30 m/s. Dynamic viscosity is 0.050 Pa·s. Assume steady, fully developed laminar flow with no slip, pressure gradient or body force along the plates. Find the magnitude of the shear stress on the faster plate.",
        "Shear stress", "Pa", 100, .05,
        "Move to a frame traveling with the slower plate.", [
          text("The velocity difference is 0.80 m/s. The linear profile has gradient magnitude 0.80/0.00040 = 2000 s⁻¹."),
          text("The shear magnitude is 0.050 × 2000 = 100 Pa. The oil’s traction on the faster plate acts to the left."),
        ], "Adding the same speed to both walls would not change the velocity gradient.",
        [[137.5, "This treats the slower plate as stationary while keeping the faster plate’s laboratory speed."]]),
      decide("A Newtonian film fills the gap between parallel plates. The lower plate starts at rest, then matches the upper plate’s constant nonzero speed and direction. Compare the two steady, fully developed laminar flows with no slip, pressure gradient or body force along the plates. What is the final shear stress throughout the film?", [
          ["It doubles because both plates move.","The two boundaries impose the same velocity rather than opposing velocities."],
          ["It equals the value for one stationary wall.","That case has a velocity difference across the gap."],
          ["It vanishes throughout the gap.","The steady linear profile connecting identical wall velocities is uniform."],
        ], 2, "Which part of the velocity field multiplies viscosity?", [
          text("The two boundary values are equal. With no streamwise pressure gradient, the profile between them is linear and has zero slope."),
          text("Viscous shear is proportional to that slope. The film translates with the plates without shearing."),
        ], "An imposed pressure gradient could introduce shear even with equal wall speeds."),
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:4, objective:"Walk a connected static liquid column with separate density and elevation changes.",
    checks:[
      decide("Two taps at the same elevation connect through a differential U-tube. The lines above the interfaces contain the same light liquid. A denser manometer liquid stands higher on the right. Neglect capillarity. Which tap has higher pressure?", [
          ["Left tap","Its higher pressure depresses the dense liquid on the left side."],
          ["Right tap","The taller column of dense fluid on the right balances a larger pressure on the opposite side."],
          ["Equal pressure because the taps are level","Equal elevations alone do not cancel the different liquid densities along the connected path."],
        ], 0, "Compare pressures at the elevation of the lower interface.", [
          text("From the left tap to that level the vertical column is all light liquid. From the right tap part of the same descent passes through denser liquid."),
          text("The right path gains more pressure during the descent. Equal pressures at the shared lower level require a smaller starting pressure on the right."),
        ], "With equal interface elevations the density difference would contribute zero pressure imbalance."),
      numerical("A static pressure line descends 0.60 m through oil of density 800 kg/m³ and then rises 0.25 m through water of density 1000 kg/m³. Assume continuous pressure at the interface and g = 9.81 m/s². Find end pressure minus starting pressure.",
        "Pressure change", "kPa", 2.2563, .0005,
        "Pressure increases during a descent and decreases during an ascent.", [
          text("The oil descent adds 800 × 9.81 × 0.60 Pa. The water rise subtracts 1000 × 9.81 × 0.25 Pa."),
          text("The signed difference is 9.81(480 − 250) = 2256.3 Pa, or +2.2563 kPa."),
        ], "The oil descent is equivalent to 0.48 m of water, leaving a net positive head of 0.23 m of water.",
        [[7.1613, "Adding both pressure changes treats the final rise as another descent."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:2, objective:"Locate a hydrostatic resultant from the actual wetted pressure profile and its moment.",
    checks:[
      numerical("A vertical gate extends from 1 m to 3 m below a free water surface, with constant width. The water surface and the dry side of the gate are both at atmospheric pressure. What is the depth of the hydrostatic resultant below the free surface? Assume constant density.",
        "Depth", "m", 13/6, .0005,
        "The pressure is already positive at the gate’s upper edge. Use a trapezoid.", [
          text("With common density, gravity and width canceled, the first moment is the integral of z² and the force is the integral of z.", String.raw`z_R=\frac{\int_1^3 z^2\,dz}{\int_1^3 z\,dz}`),
          text("The ratio is (26/3)/4 = 13/6 ≈ 2.167 m."),
        ], "The resultant lies below the area centroid at 2 m but above the triangular-load result measured from a zero-pressure top edge.",
        [[2, "The geometric centroid determines the mean pressure. The stronger loading near the bottom shifts the resultant lower."]]),
      decide("A vertical rectangular plate is completely submerged on one side in a constant-density liquid, with atmosphere on the other. It is lowered deeper without changing its shape or orientation. What happens to the distance from its centroid to its pressure center?", [
          ["It grows as the total pressure increases.","The added pressure is uniform across the plate and acts through its centroid."],
          ["It shrinks toward zero.","The off-center moment about the centroid stays fixed while the total force increases."],
          ["It stays fixed because the pressure gradient stays fixed.","The gradient controls the moment, but the lever arm is moment divided by total force."],
        ], 1, "Compare the added pressure at the top and bottom after the same downward shift.", [
          text("Lowering the plate adds an equal pressure increment everywhere. That extra uniform resultant passes through the centroid."),
          text("The old moment about the centroid is unchanged. The larger total force therefore acts closer to the centroid."),
        ], "At great depth the pressure variation is small relative to the mean and the two centers nearly coincide."),
    ]
  },
  {
    week:"04", anchor:1, objective:"Evaluate acceleration following a fluid parcel, including both time and spatial variation.",
    checks:[
      decide("In a steady one-dimensional nozzle model a parcel moves toward increasing x through a region of positive velocity and negative spatial velocity gradient. What is the sign of its axial acceleration?", [
          ["Zero because the field is steady","Only the local time derivative vanishes. The parcel changes location."],
          ["Positive because the velocity is positive","Positive velocity describes direction of travel and does not require acceleration in the same direction."],
          ["Negative because the parcel enters slower flow","Velocity times its axial gradient is negative."],
        ], 2, "Compare two observations made by the same moving parcel.", [
          text("In one dimension the material acceleration is the local time derivative plus u times the spatial derivative of u."),
          text("The first term is zero. Positive u times a negative spatial derivative gives negative acceleration."),
        ], "A fixed probe would report a constant velocity while successive stations show different readings."),
      numerical("An axial velocity field is u = 4 + 2t − 0.5x in SI units. At x = 2 m and t = 2 s, find the signed acceleration of a parcel moving with this field. Assume one-dimensional motion.",
        "Acceleration", "m/s²", -1.5, .005,
        "Find velocity at the stated event before combining the two derivatives.", [
          text("The local velocity is 4 + 4 − 1 = 7 m/s. The local time derivative is +2 m/s², while the convective term is 7 × (−0.5) = −3.5 m/s²."),
          text("Adding gives −1.5 m/s². The parcel decelerates despite the rising velocity at any fixed station."),
        ], "The parcel moves into slower regions fast enough to overcome the positive time trend.",
        [[2, "This is the acceleration inferred by staying at a fixed coordinate and omits the spatial change along the parcel path."]]),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:4, objective:"Use velocity relative to a moving control surface to calculate mass crossing it.",
    checks:[
      numerical("A flat sampling plane of area 0.030 m² moves downstream at 2 m/s through a uniform 5 m/s liquid stream. The plane normal points downstream. Density is 900 kg/m³. Find the signed mass rate crossing the plane, positive in the normal direction.",
        "Mass rate", "kg/s", 81, .05,
        "How much farther than the plane does a parcel travel in one second?", [
          text("Relative normal speed is 5 − 2 = 3 m/s. The crossing volume rate is 3 × 0.030 = 0.090 m³/s."),
          text("Multiplying by density gives +81 kg/s."),
        ], "If the plane moved at 5 m/s it would follow the fluid and the crossing rate would fall to zero.",
        [[135, "This is the rate through a stationary plane. The sampling plane travels with part of the flow speed."]]),
      decide("A sealed piston compresses gas. A control surface follows the piston face exactly, and there is no leakage. How much gas mass crosses this moving face?", [
          ["Zero, even though its location and enclosed volume change.","The normal gas velocity at the face matches the face velocity."],
          ["Density times piston area times piston speed","That uses the face speed in a fixed frame instead of the gas speed relative to the face."],
          ["A positive amount because the gas density rises","The same mass can occupy a smaller volume without crossing the boundary."],
        ], 0, "Apply the no-penetration condition in the piston frame.", [
          text("The flux uses the difference between fluid and control-surface velocities dotted with the outward normal."),
          text("The normal components match at the impermeable piston. The relative normal speed and through-face mass flow are zero."),
        ], "An open inlet would change mass through its own area while the sealed piston face still passed none."),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:2, objective:"Separate the force on a turning stream from its reaction on the hardware.",
    checks:[
      decide("A steady free jet travels along +x into a fixed splitter. Half the mass exits along +y and half along −y at equal speeds. Outlet and inlet pressures are ambient. Neglect weight. What is the direction of the support force on the splitter?", [
          ["Positive x","The fluid pushes the splitter this way. Its support must oppose that load."],
          ["Negative x","The outgoing y momenta cancel. The support removes the entering positive x momentum from the combined system."],
          ["Zero support force","The opposing outlets cancel each other’s momentum flux but do not cancel the entering x momentum."],
        ], 1, "Draw one boundary around the splitter and flowing fluid together.", [
          text("The two outlet momentum fluxes add to zero. The single incoming jet brings positive x momentum into the control volume."),
          text("The required external force equals outgoing minus incoming momentum flux. It points toward negative x and is supplied by the support."),
        ], "Isolating the splitter gives the same conclusion. The jet pushes it forward while the anchor holds it back."),
      numerical("A fixed deflector receives a steady free jet at 2.5 kg/s with velocity (+12, 0) m/s. It discharges the whole jet at (−8, +6) m/s. All exposed jet boundaries are atmospheric and weight is negligible. Find the signed x force of water on the deflector.",
        "Horizontal reaction", "N", 50, .005,
        "The outlet’s horizontal velocity reverses. Preserve its sign in the momentum balance.", [
          text("The force on the water is 2.5[−8 − 12] = −50 N along x."),
          text("The water exerts the opposite horizontal force, +50 N, on the hardware."),
        ], "Simply stopping the horizontal motion would give +30 N on the vane. Reversal adds another +20 N.",
        [[-50, "This is the x force of the deflector on the water. The question asks for the reaction on the deflector."]]),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Balance changes in elevation and pressure with pump head and irreversible loss.",
    checks:[
      numerical("Water passes between equal-diameter stations in steady flow with equal kinetic-energy correction factors. The outlet is 5 m higher and its pressure is 39.24 kPa higher. The line loses 2 m of head. Find the pump head required, taking ρ = 1000 kg/m³ and g = 9.81 m/s².",
        "Pump head", "m", 11, .005,
        "What pressure head does the specified pressure rise represent?", [
          text("Equal velocities and correction factors cancel the kinetic terms. The pressure increase requires 39,240/9810 = 4 m of head."),
          text("Add 4 m of pressure rise, 5 m of lift and 2 m of loss. The pump must supply 11 m."),
        ], "Only 9 m appears as increased mechanical head at the outlet. The remaining 2 m is dissipated.",
        [[7, "Subtracting losses from the required rise underestimates input. The pump must cover the loss as well."]]),
      decide("A closed liquid loop runs steadily with a pump and dissipative piping. A balance starts and ends at the same point after one full circuit. No turbine or other mechanical device is present. Which statement follows?", [
          ["The pump adds no head because net elevation change is zero.","Friction still removes mechanical energy over the circuit."],
          ["Pump head equals the sum of all upward elevation changes.","The downward legs return the elevation contribution. Their irreversible losses remain."],
          ["Pump head equals total head loss around the loop.","The initial and final pressure, elevation and velocity terms cancel at the common station."],
        ], 2, "Compare all state terms at exactly the same physical station.", [
          text("The same stream at the same steady station has no net mechanical head change over a complete circuit."),
          text("The pump input must therefore balance the cumulative irreversible loss."),
        ], "A loop can be completely level and still require positive pump head to maintain flow."),
    ]
  },
  {
    week:"08", anchor:4, objective:"Quantify the fourth-power diameter sensitivity of fully developed laminar pipe flow.",
    checks:[
      decide("A Newtonian liquid flows steadily through a long circular capillary. Both the original and revised flows are fully developed and laminar with no slip. The bore diameter doubles while the pressure drop, length and viscosity stay fixed. How does the mean speed change?", [
          ["It quadruples.","The flow rate increases sixteenfold but the area increases fourfold."],
          ["It increases sixteenfold.","This is the volumetric flow factor. Mean speed also divides by the area."],
          ["It falls to one quarter.","That would assume fixed flow rate rather than fixed pressure drop."],
        ], 0, "Relate mean speed to both pressure-driven flow and cross-sectional area.", [
          text("Under the stated assumptions the volumetric flow varies as diameter to the fourth power."),
          text("Area scales as diameter squared. Dividing gives mean speed proportional to diameter squared and a factor of four."),
        ], "A diameter change can alter Reynolds number enough to invalidate the laminar assumption. Both states were specified here."),
      numerical("A straight horizontal circular passage carries a Newtonian liquid at fixed volumetric flow. Assume steady, fully developed laminar flow without slip and negligible end losses. A uniform deposit reduces the remaining diameter from 5.0 to 4.0 mm. Length and viscosity are unchanged. The original pressure drop is 8.0 kPa. Find the new drop.",
        "Pressure drop", "kPa", 19.53125, .005,
        "At fixed flow, resistance increases as inverse diameter to the fourth power.", [
          text("The diameter ratio entering the pressure-drop multiplier is 5/4."),
          text("The new pressure drop is 8(5/4)⁴ = 19.531 kPa, assuming the remaining passage stays circular and no-slip."),
        ], "The pressure increase is more than twofold despite a diameter reduction of just 20%.",
        [[12.5, "An inverse-area factor captures only two powers of diameter. Viscous resistance depends on four here."]]),
    ]
  },
  {
    week:"09", anchor:3, objective:"Test whether gravity and viscosity can both be scaled in a reduced free-surface model.",
    checks:[
      numerical("A free-surface model is one ninth of prototype length. Both operate under the same gravity. To match both Froude and Reynolds numbers, what ratio of model to prototype kinematic viscosity is required? Within each flow, use the same speed and length in both similarity groups.",
        "Viscosity ratio", "", 1/27, .00005,
        "Find the model speed from gravity scaling before matching viscous scaling.", [
          text("Matching V/√(gL) requires one third the prototype speed. Matching VL/ν requires viscosity proportional to the speed-length product."),
          text("The required ratio is (1/3)(1/9) = 1/27 ≈ 0.03704."),
        ], "Using the same fluid at the same conditions instead would leave the model Reynolds number at one twenty-seventh of full scale.",
        [[1/3, "This is the speed ratio. Viscosity must also account for the reduced length in the Reynolds number."]]),
      decide("A geometrically similar open-channel model uses one quarter of every prototype length, the same liquid at the same temperature and the same gravity. The operator matches Reynolds number using the channel depth and nonzero mean speed. How does the model Froude number compare with the prototype’s, using that same depth and speed convention?", [
          ["It is four times as large.", "This is the speed ratio. The gravity-wave speed scale also changes with depth."],
          ["It is eight times as large.", "Mean speed must quadruple while the square root of depth halves."],
          ["It is one eighth as large.", "That factor would describe the Reynolds ratio if the operator had matched Froude number instead."],
        ], 1, "For unchanged kinematic viscosity, which product of speed and depth remains fixed?", [
          text("Equal Reynolds numbers require the same speed times depth. The model depth is one quarter as large, so the operator needs four times the speed."),
          text("The denominator in Froude number is the square root of gravity times depth. It halves, so the Froude number ratio is 4/(1/2) = 8."),
        ],
        "Matching gravity effects alone would require half the prototype speed. The two target speeds differ by a factor of eight."),
    ]
  },
  {
    week:"10", anchor:1, objective:"Compare drag at a common speed while accounting for each coefficient’s reference area.",
    checks:[
      decide("Two shapes have reported drag coefficients of 0.30 and 0.40 at the same density and speed. The first uses 1.0 m² as its reference area and the second 0.60 m². Which has lower measured drag?", [
          ["The second, since its coefficient-area product is smaller","The products are 0.30 and 0.24 m² at equal dynamic pressure."],
          ["The first, since its coefficient is smaller","The smaller coefficient multiplies a larger reference area."],
          ["The shapes have equal drag because speed is the same","Equal dynamic pressure still leaves a shape and area factor."],
        ], 0, "Recover the dimensional force comparison before ranking.", [
          text("The force on either shape equals dynamic pressure times its own coefficient and reference area."),
          text("The second product is 0.24 m² versus 0.30 m². It has 20% lower drag at the stated test condition."),
        ], "If both coefficients were reported on the same reference area, coefficient ranking alone would work."),
      numerical("A wind tunnel holds the dynamic pressure at 250 Pa. A housing on a support produces a total drag reading of 36 N. The support alone contributes 6 N at that setting. Assume the two drags add without interaction. The housing has 0.20 m² frontal area and 0.50 m² wetted area. Find its drag coefficient based on frontal area.",
        "Housing drag coefficient", "", 0.6, 0.0005,
        "Isolate the force on the housing before selecting the reference area for normalization.", [
          text("Subtract the support measurement. Housing drag is 36 − 6 = 30 N."),
          text("The chosen area gives 250 Pa × 0.20 m² = 50 N. The coefficient is 30/50 = 0.60."),
        ],
        "With wetted area as the reference the coefficient would be 30/125 = 0.24. Both values imply a coefficient times area of 0.12 m².",
        [[0.72, "That includes the support in the numerator. Subtract its contribution at the same dynamic pressure."]]),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:3, objective:"Sum local losses using the speed assigned to each fitting’s coefficient.",
    checks:[
      numerical("Water of density 1000 kg/m³ flows through two fittings in series. The first loss coefficient is 1.5 based on 2 m/s. The second is 0.5 based on 4 m/s. Find the combined irreversible mechanical loss expressed as pressure, excluding straight-pipe losses.",
        "Pressure equivalent", "kPa", 7, .005,
        "Each coefficient multiplies its own dynamic pressure.", [
          text("The first contribution is 1.5 × 1000 × 2²/2 = 3000 Pa. The second is 0.5 × 1000 × 4²/2 = 4000 Pa."),
          text("Add the losses to obtain 7000 Pa = 7.00 kPa."),
        ], "The smaller coefficient accounts for more loss because its reference speed is twice as high.",
        [[4, "Adding both coefficients and using 2 m/s for the sum discards the faster fitting’s reference velocity."]]),
      decide("A test report gives K = 0.80 based on the speed in a narrow section. The same loss must be reported using a wide-section speed exactly half as large. What coefficient preserves the physical loss?", [
          ["0.20","This makes both coefficient and dynamic pressure smaller, changing the loss."],
          ["1.60","The speed is halved and its square falls by four, requiring a fourfold correction."],
          ["3.20","Multiplying the coefficient by four offsets the quarter-size dynamic pressure."],
        ], 2, "Set the two expressions for K times squared velocity equal.", [
          text("The reference speed changes from V to V/2. Its dynamic pressure becomes one quarter of the original."),
          text("The same irreversible pressure equivalent therefore requires K = 4 × 0.80 = 3.20."),
        ], "The loss per unit mass remains unchanged despite the new reporting convention."),
    ]
  },
  {
    week:"12", anchor:1, objective:"Check whether the pump and system curves support a positive operating flow before reporting a root.",
    checks:[
      decide("A pump can deliver at most 14 m of head at zero flow and its head decreases strictly for positive flow. At the required delivery level the system needs 16 m of static head plus nonnegative flow losses. Which steady forward flow is predicted?", [
          ["A small positive flow, limited by static head","Even at shutoff the pump falls short of the elevation requirement."],
          ["No positive intersection exists for these curves","As forward flow increases the available head stays below the static requirement."],
          ["Exactly zero as a balanced intersection","At zero flow the two heads are at least 2 m apart. A closed check valve would be a separate condition."],
        ], 1, "Compare the largest available and smallest required head.", [
          text("For every nonnegative flow the pump head is at most 14 m. The system curve needs at least 16 m."),
          text("The two stated curves never meet. A real installation’s behavior could depend on check valves or reverse flow outside the forward model."),
        ], "A zero-flow report would need a separate constraint balancing the head mismatch."),
      numerical("At the measured steady operating point of a single-pump circuit, a forward flow of 2 L/s requires 16 m of pump head. The system curve is static lift plus bq², where q is the flow in L/s. The static lift is 4 m. With the same pipe resistance, what system head is required at 3 L/s?",
        "Required head", "m", 31, .005,
        "Scale only the loss above the static requirement.", [
          text("At 2 L/s the flow-dependent part is 16 − 4 = 12 m, so b = 12/4 = 3 m/(L/s)²."),
          text("At 3 L/s the required head is 4 + 3 × 9 = 31 m. Pump data at that flow would be needed to claim it can be reached."),
        ], "At zero flow this fitted curve returns 4 m. Scaling the entire measured head would incorrectly erase the static lift.",
        [[36, "This scales the whole 16 m by the squared flow ratio. The static 4 m stays fixed."]]),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:3, objective:"Compare absolute back pressure with a critical ratio and identify when ideal nozzle flow is choked.",
    checks:[
      {...numerical("An ideal converging nozzle discharges from a large reservoir at 200 kPa absolute. Use exactly 0.528 for the critical back-to-stagnation pressure ratio in this model. A downstream gauge reads relative to 96 kPa atmospheric pressure. At what gauge pressure does choking first occur as back pressure falls?",
        "Gauge pressure", "kPa", 9.6, 0,
        "Apply the ratio to absolute pressures, then change the reference.", [
          text("The threshold absolute back pressure is 0.528 × 200 = 105.6 kPa."),
          text("Subtract the 96 kPa reference to get +9.60 kPa gauge. The gauge can still read positive at choking."),
        ],
        "Converting back to absolute pressure recovers the ratio 105.6/200 = 0.528.",
        [[105.6, "This is the absolute pressure at onset. The stated gauge subtracts local atmospheric pressure."]]),context:"specified limit",
        limitFeedback:{
          below:"That positive gauge value is already on the choked side. Find the first crossing as back pressure falls by comparing absolute pressures.",
          above:"The back pressure is still too high for sonic onset. Convert the gauge reading to absolute pressure before taking the pressure ratio.",
        }},
      decide("An ideal converging nozzle is already choked. Reservoir stagnation pressure and temperature, throat area and gas properties stay fixed. Back pressure is reduced further. What happens to mass flow in this model?", [
          ["It stays at its choked value.","The sonic section and fixed upstream state determine the limiting mass flux."],
          ["It increases in proportion to pressure difference.","A subsonic pressure-difference rule cannot be continued through sonic limitation."],
          ["It decreases because external density falls.","Downstream density does not set the already sonic throat mass flux."],
        ], 0, "Identify which state sets density and velocity at the minimum area.", [
          text("At choking, the throat Mach number is one. Fixed upstream stagnation conditions fix the ideal sonic state."),
          text("The mass flux there times the unchanged throat area remains constant as back pressure falls further."),
        ], "The external jet can still adjust to the new surrounding pressure."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Inspect branch cooling capacity rather than relying on the total flow indication.",
    checks:[
      decide("Two parallel cold plates share the same pressure drop. Plate A has four times plate B’s resistance coefficient under Δp = Kq². Total flow is 3 L/s. Each plate requires at least 1.2 L/s. Which flow check holds?", [
          ["Both meet the requirement because the mean is 1.5 L/s.","The branch flows are unequal, so the mean cannot guarantee either individual limit."],
          ["Only A meets it because its coefficient is larger.","A higher resistance at equal pressure drop reduces flow."],
          ["Only B meets it because A receives just 1 L/s.","Equal pressure drop makes B’s flow twice A’s. Their sum fixes the two values."],
        ], 2, "Solve for the branch flow ratio before dividing the total.", [
          text("The common pressure drop gives twice as much flow in B as in A for positive flows.", String.raw`4q_A^2=q_B^2\quad\Rightarrow\quad q_B=2q_A`),
          text("Thus A receives 1 L/s and B receives 2 L/s. The total exceeds the combined minimum and still leaves A short."),
        ], "A branch meter or separate pressure-flow calibration can expose the imbalance."),
      numerical("A coolant header supplies 1.50 kg/s. A meter shows 0.90 kg/s in one of exactly two branches. The other branch absorbs 15 kW into the liquid. With steady flow, no losses and constant specific heat 4.0 kJ/(kg·K), find the bulk temperature rise through that second branch.",
        "Temperature rise", "ΔK", 6.25, .005,
        "Use mass conservation at the split before applying the branch energy balance.", [
          text("The heated branch receives 1.50 − 0.90 = 0.60 kg/s. Its heat-capacity rate is 0.60 × 4 = 2.40 kW/K."),
          text("The bulk rise is 15/2.40 = 6.25 K."),
        ], "If the other stream had no heat input and both feeds started at the same temperature, the mixed return would rise only 2.50 K.",
        [[2.5, "The total header flow would give a smaller mixed rise. Only 0.60 kg/s passes through the stated heat source."]]),
    ]
  },
] satisfies RecallPair[]
