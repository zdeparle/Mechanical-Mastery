import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "white",
    "section": "7.6",
    "page": 484,
    "end": 484,
    "viewer": 505,
    "focus": "Identify the area convention before comparing coefficients. A change of reference leaves the measured force untouched.",
    "ask": "A tunnel model has planform area 0.30 m² and projected frontal area 0.018 m². The team reports drag coefficient 0.090 based on planform area. What coefficient belongs in a database using frontal area at the same dynamic pressure?",
    "explain": "Both conventions must give the same product of coefficient and area, here 0.027 m². Dividing by 0.018 m² gives 1.50. The much larger coefficient describes exactly the same drag."
  },
  {
    "week": "02",
    "book": "white",
    "section": "5.5",
    "page": 325,
    "end": 325,
    "viewer": 346,
    "focus": "Test each similarity condition separately. A change of gas properties can trade against speed in one condition and size in another.",
    "ask": "A geometrically similar tunnel model has one quarter the full chord. The test gas has twice the full-scale sound speed and half the kinematic viscosity, with the same ratio of specific heats. Can one speed ratio match both Mach and Reynolds numbers?",
    "explain": "Matching Mach requires twice the full-scale speed. The resulting Reynolds ratio is 2 × 0.25/0.50 = 1. These two similarity conditions agree, though they say nothing about surface finish or tunnel interference."
  },
  {
    "week": "03",
    "book": "anderson",
    "section": "1.5",
    "page": 33,
    "end": 34,
    "viewer": 49,
    "focus": "Keep the normal direction attached to each pressure reading. Ask what happens to a uniform pressure offset when a surface survey is incomplete.",
    "ask": "A horizontal panel has 0.12 m² on each broad face. The same +30 Pa calibration error affects all pressure taps, and only those faces contribute to vertical force. A reduction integrates the full underside but just 0.10 m² of the upper side. What false vertical force comes from this offset alone?",
    "explain": "The bottom contributes +3.6 N of bias and the surveyed top contributes −3.0 N. The incomplete integral therefore adds 0.6 N upward. A common offset would cancel with both faces included in full."
  },
  {
    "week": "04",
    "book": "white",
    "section": "8.4",
    "page": 547,
    "end": 547,
    "viewer": 568,
    "focus": "Check the normal velocity at a cylinder before evaluating any pressure. A vortex and a doublet change different parts of the surface velocity.",
    "ask": "A candidate inviscid flow around a cylinder of radius a has radial velocity U(1 − b²/r²)cos θ, with U = 10 m/s and b = 0.9a. A centered vortex can add tangential velocity only. Can tuning the vortex repair the impermeable-wall condition?",
    "explain": "At r = a and θ = 0 the candidate gives 10(1 − 0.81) = 1.9 m/s outward. A purely tangential correction leaves that velocity unchanged. The radial field must be corrected, here by setting b = a for positive b."
  },
  {
    "week": "05",
    "book": "white",
    "section": "8.7",
    "page": 562,
    "end": 563,
    "viewer": 583,
    "focus": "Identify the extra condition at a sharp, cusped trailing edge. The direction in which a velocity was reported matters when comparing the two sides.",
    "ask": "An attached potential-flow calculation reports tangential velocity components at a cusp using axes that point downstream on top and upstream below. The signed values are +18 and −18 m/s respectively. The surface tangents are parallel there. Do these data violate equality of the limiting velocities at the edge?",
    "explain": "Expressing both on a downstream axis gives +18 m/s on each side. Both velocities therefore approach the same vector at the cusp. The opposite reported signs come from the axis conventions."
  },
  {
    "week": "06",
    "book": "white",
    "section": "8.7",
    "page": 566,
    "end": 567,
    "viewer": 587,
    "focus": "Compare a small-angle lift slope and a zero-lift angle as separate experimental quantities. An incidence offset affects them differently.",
    "ask": "In a linear section test, indicated angles of −2° and +2° give lift coefficients −0.11 and +0.29. The indicated angle is always 1° above the true angle. What true angle gives zero lift under this linear fit?",
    "explain": "The slope is 0.40/4 = 0.10 per degree and correcting the constant offset leaves it unchanged. Zero lift is 1.10° above the lower reading, or −0.90° indicated. Subtracting the calibration offset gives −1.90° true."
  },
  {
    "week": "07",
    "book": "white",
    "section": "8.7",
    "page": 572,
    "end": 572,
    "viewer": 593,
    "focus": "Follow the induced drag coefficient all the way back to force. At fixed span and ideal loading, when would reducing lift still increase that drag force?",
    "ask": "Wing B has the same span as wing A and twice its area. Both have elliptical loading with induced drag coefficient CL²/(π AR), where AR is span squared divided by area. B must carry 95% of A’s lift at 80% of A’s dynamic pressure. Does it produce less induced drag force? What positive lift ratio B/A would give equal induced drag at these pressures?",
    "explain": "Write CL = L/(qS) for lift L at dynamic pressure q. Multiplying the coefficient by qS gives induced drag L²/(πqb²) at span b. The force ratio B/A is 0.95²/0.80 ≈ 1.128, so B produces about 13% more induced drag despite carrying less lift. Equal drag requires a positive lift ratio of √0.80 ≈ 0.894."
  },
  {
    "week": "08",
    "book": "white",
    "section": "7.4",
    "page": 468,
    "end": 468,
    "viewer": 489,
    "focus": "Compare local shear with accumulated friction drag along a smooth plate. Ask how much of the total comes from a short upstream region.",
    "ask": "An ideal laminar flat-plate model has local wall shear proportional to 1/√x from the leading edge. Width is constant and the speed outside is uniform. For a 1.00 m plate, what fraction of the one-face friction drag comes from the first 0.36 m?",
    "explain": "The integral from zero to x grows in proportion to √x. The first 0.36 m therefore gives √0.36 = 0.60 of the total. The local singularity at the leading edge has a finite integral."
  },
  {
    "week": "09",
    "book": "white",
    "section": "7.5",
    "page": 476,
    "end": 477,
    "viewer": 497,
    "focus": "Distinguish the sign of the pressure gradient from the sign of the velocity gradient at the surface. A probe slightly off the wall can miss a reversal.",
    "ask": "At one station in a steady boundary layer the fitted streamwise velocity in m/s is u = −0.4y + 2y² for numerical wall distance y in mm from 0 to 0.5. Outer flow is positive. Does a positive reading at 0.5 mm rule out local backflow?",
    "explain": "At 0.5 mm the fit gives +0.30 m/s. Yet the near-wall slope is negative and the next zero after the wall is at 0.20 mm. The layer between those zeros moves backward."
  },
  {
    "week": "10",
    "book": "white",
    "section": "7.2",
    "page": 461,
    "end": 462,
    "viewer": 482,
    "focus": "Trace the local product that enters a momentum deficit. Compare averaging the integrand with forming it from an averaged speed.",
    "ask": "In a steady incompressible wake at recovered static pressure, a strip contains two equal widths at 5 and 15 m/s in a 20 m/s free stream. Its drag contribution is proportional to the integral of u(20 − u). What relative error arises if both speeds are replaced by their mean?",
    "explain": "Each true product is 75 m²/s². A mean speed of 10 m/s gives 100 m²/s², overestimating this strip’s contribution by 25/75 ≈ 33.3%. The averaging erased the variation in the squared velocity term."
  },
  {
    "week": "11",
    "book": "anderson",
    "section": "3.5",
    "page": 80,
    "end": 81,
    "viewer": 96,
    "focus": "Use total temperature and total pressure as two checks on a single flow state. Both ratios must imply the same Mach number under the stated model.",
    "ask": "For calorically perfect air with γ = 1.4, ideal isentropic stagnation gives p₀/p = (T₀/T)^(3.5). A subsonic test reports T₀/T = 1.050, static pressure 100 kPa absolute and total pressure 121 kPa absolute. Treat the first two values as exact. Can a ±1 kPa uncertainty on total pressure reconcile the readings?",
    "explain": "The temperature ratio predicts 100 × 1.050^(3.5) ≈ 118.62 kPa. The lowest permitted total pressure is 120 kPa, so the intervals miss by about 1.38 kPa. At least one input or model assumption needs review."
  },
  {
    "week": "12",
    "book": "white",
    "section": "7.6",
    "page": 504,
    "end": 505,
    "viewer": 525,
    "focus": "Locate the induced contribution to drag in the wing comparison. In a fit to measured total drag, which other losses can change with lift?",
    "ask": "For two wings of equal area the drag coefficients are 0.018 + 0.060 CL² and 0.024 + 0.036 CL². Both fits cover lift coefficient CL from 0.2 to 0.8. At common dynamic pressure, where in this interval does the lower-drag choice switch?",
    "explain": "At the same lift and dynamic pressure, equal areas give equal CL. Matching the two drag coefficients requires 0.024 CL² = 0.006, so CL = 0.50 in the fitted interval. The first wing wins below that point and the second above it. These fits alone cannot separate lift-dependent profile losses from induced drag."
  },
  {
    "week": "13",
    "book": "white",
    "section": "8.7",
    "page": 566,
    "end": 566,
    "viewer": 587,
    "focus": "Identify the assumptions behind a quarter-chord center of pressure for a thin flat plate. In a test of a cambered section, check whether the line of action moves when incidence changes.",
    "ask": "A cambered tunnel section has chord 0.40 m and a hinge at 32% chord, measured aft from the leading edge. At trim the upward force normal to the chord is 40 N at 25% chord. After a small nose-up disturbance it is 56 N at 28% chord. An upward force ahead of the hinge pitches the nose up. With the balancing couple fixed and no other moments, is the response restoring?",
    "explain": "The nose-up moment about the hinge starts at 40 × 0.40 × (0.32 − 0.25) = 1.12 N·m. After the disturbance it is 56 × 0.40 × (0.32 − 0.28) = 0.896 N·m. The original balancing couple now leaves 0.224 N·m nose down. The shorter arm more than offsets the rise in force, giving a restoring tendency."
  },
  {
    "week": "14",
    "book": "white",
    "section": "5.5",
    "page": 322,
    "end": 323,
    "viewer": 343,
    "focus": "Check the small features that set the flow as well as the nominal outline. A single length can invalidate a claim of geometric similarity.",
    "ask": "A test model has one fifth the full chord and uses a row of circular pressure ports to reproduce ports of diameter 1.50 mm on a reference wing. The drilled diameters are 0.42 ± 0.02 mm. The test plan permits the normalized diameter to differ by at most 10%. Can this row meet the rule?",
    "explain": "Exact scaling calls for 0.30 mm, with a permitted range of 0.27 to 0.33 mm. Even the smallest drilled diameter, 0.40 mm, exceeds it. The discrepancy challenges the stated similarity claim without quantifying its effect on measured lift."
  }
] satisfies ReadingCheck[]
