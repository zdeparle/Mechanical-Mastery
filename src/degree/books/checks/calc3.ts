import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "colley",
    "section": "1.3",
    "page": 22,
    "end": 22,
    "viewer": 44,
    "focus": "Read a projection as a signed distance along a specified direction. Check how the sign depends on which way the axis points.",
    "ask": "A laser reports positive motion along (2, 1, −2) in the machine frame. A reflector shifts by (1, −1, 2) mm. Will the indicated displacement exceed a 0.8 mm threshold in magnitude, and in which direction?",
    "explain": "The direction vector has length 3. The shift dotted with the unit direction is (2 − 1 − 4)/3 = −1 mm. It crosses the threshold on the negative side."
  },
  {
    "week": "02",
    "book": "colley",
    "section": "1.5",
    "page": 42,
    "end": 42,
    "viewer": 64,
    "focus": "Use independent directions in a plane to identify its normal. An axis normal to a machined face must be perpendicular to both.",
    "ask": "A fixture face contains the directions (1, 0, 2) and (0, 1, −1). A drill is aligned with (2, −1, 1). Is the drill perpendicular to the face?",
    "explain": "The dot product with the first direction is 4, so this axis will give an oblique bore. The cross product of the face directions is (−2, 1, 1). This direction or its negative has zero dot product with both."
  },
  {
    "week": "03",
    "book": "colley",
    "section": "3.2",
    "page": 209,
    "end": 209,
    "viewer": 231,
    "focus": "Read curvature as a change of heading per unit distance. Compare that with a drive’s limit on change of heading per unit time.",
    "ask": "A seam follower travels at 30 mm/s along a circular fillet of radius 12 mm. Its tangent-aligned head can rotate at most 2 rad/s. What speed cap should apply on the fillet?",
    "explain": "The tangent turns through 1/12 rad per millimeter, so the proposed motion needs 30/12 = 2.5 rad/s. The allowed feed is at most 2 × 12 = 24 mm/s. Slowing down changes the rate of turning while the fillet curvature stays fixed."
  },
  {
    "week": "04",
    "book": "colley",
    "section": "2.2",
    "page": 103,
    "end": 104,
    "viewer": 125,
    "focus": "Approach the same input along two physically permitted paths. One conflicting pair can settle a question that many agreeing paths cannot.",
    "ask": "A mixer displays the fraction a/(a + b) for two nonnegative inlet rates in L/s. Can a programmer choose a display value at zero flow that makes the fraction continuous for every joint shutdown?",
    "explain": "With equal rates tending to zero the fraction stays at 1/2. When a is three times b it stays at 3/4. Both shutdowns reach the same zero-flow state, so no single value works there."
  },
  {
    "week": "05",
    "book": "colley",
    "section": "2.6",
    "page": 161,
    "end": 162,
    "viewer": 183,
    "focus": "Separate the gradient’s magnitude from the derivative in an allowed direction. The steepest direction might be inaccessible.",
    "ask": "At one point, coating thickness has gradient (5, 12) µm/m. A scan head must travel at 1 m/s and make at least 0.8 m/s progress along positive x. Can the thickness rise at 13 µm/s there in this stationary coating?",
    "explain": "The steepest heading would give 13 µm/s but its x velocity is only 5/13 m/s. The closest allowed heading has velocity (0.8, 0.6) m/s. The maximum is 5(0.8) + 12(0.6) = 11.2 µm/s, short of the target."
  },
  {
    "week": "06",
    "book": "colley",
    "section": "4.3",
    "page": 281,
    "end": 282,
    "viewer": 303,
    "focus": "Use the constraint to identify feasible variations. Compare each interior candidate with the endpoints allowed by the fabrication process.",
    "ask": "A rectangular liner must cover exactly 54 m². Cutting its two horizontal edges costs 2 credits per meter of width x in total, and cutting both vertical edges costs 3 credits per meter of height y in total. With 6 ≤ x ≤ 18 m, does a square minimize the charge?",
    "explain": "The area constraint gives y = 54/x in meter coordinates. The cost 2x + 162/x has derivative 2 − 162/x², zero at x = 9 m. The 9 m by 6 m liner costs 36 credits, below the endpoint costs of 39 and 45. A square costs about 36.74 credits."
  },
  {
    "week": "07",
    "book": "colley",
    "section": "5.2",
    "page": 316,
    "end": 316,
    "viewer": 338,
    "focus": "A signed double integral combines positive and negative patches. Check whether a purchasing decision allows them to cancel.",
    "ask": "A 2 m by 1 m bed has surface elevation 2x mm relative to target, with x the numerical coordinate in meters from −1 to 1 along the long side. High material is discarded. How many liters of filler are needed on the low side?",
    "explain": "Only −1 ≤ x ≤ 0 needs filler. The mean deficit there is 1 mm over 1 m², requiring 0.001 m³ or 1 L. The signed integral over the entire bed is zero but it assumes credit for the discarded material."
  },
  {
    "week": "08",
    "book": "colley",
    "section": "5.4",
    "page": 340,
    "end": 341,
    "viewer": 362,
    "focus": "Choose an integration order that makes the last length easy to see. A constant volume density can become a varying load per unit area.",
    "ask": "A foam pad spans 0 ≤ x ≤ 2 m and 0 ≤ y ≤ 1 m. Its thickness is 0.10 m at x = 0 and increases linearly to 0.30 m at x = 2 m. With uniform density 40 kg/m³, what fraction of the mass lies over the last meter of x?",
    "explain": "Integrating through thickness and across width leaves a mass per length rising from 4 to 12 kg/m. The first meter averages 6 kg/m and the second 10 kg/m. The latter therefore contains 10/16 = 62.5% of the mass."
  },
  {
    "week": "09",
    "book": "colley",
    "section": "5.5",
    "page": 356,
    "end": 357,
    "viewer": 378,
    "focus": "Find the area multiplier of a coordinate transformation. Distinguish a reversal of orientation from a physical loss of area.",
    "ask": "A scanner maps its unit square to a foil patch by x = 3u + v and y = 2u − 2v, with x and y in centimeters. A coating requires 4 mg/cm². How much material should the dispenser allocate?",
    "explain": "The Jacobian determinant is 3(−2) − 1(2) = −8. Its magnitude gives an area of 8 cm², so the dispenser should deliver 32 mg. The negative sign records a reflection in the coordinate map."
  },
  {
    "week": "10",
    "book": "colley",
    "section": "5.6",
    "page": 384,
    "end": 385,
    "viewer": 406,
    "focus": "Use the radius of gyration to replace a distributed mass by a ring. Decide which property the replacement must preserve.",
    "ask": "A test drum has 2 kg in a thin rim of radius 0.10 m and 6 kg in a thin rim of radius 0.02 m, both coaxial. A technician models all 8 kg at the mass-weighted mean radius of 0.04 m. What ring radius would preserve the actual axial inertia?",
    "explain": "The true inertia is 2(0.10)² + 6(0.02)² = 0.0224 kg·m². The equivalent radius is √(0.0224/8) m, about 52.9 mm. The mean radius puts too little weight on material far from the axis."
  },
  {
    "week": "11",
    "book": "colley",
    "section": "6.3",
    "page": 441,
    "end": 441,
    "viewer": 463,
    "focus": "Match the sign of the potential gradient to the field you are integrating. Identify which forces do the remaining work.",
    "ask": "A 2 kg probe travels from (0, 2) to (2, 1) in meter coordinates, slowing from 5 m/s to 1 m/s. Only an actuator and a conservative force −∇U do work, with U = (3x² + xy) J for numerical coordinates in meters. Does the actuator supply energy to the probe or absorb it, and how much?",
    "explain": "The potential rises from 0 to 14 J, so the field does −14 J of work. The kinetic energy changes from 25 to 1 J. The actuator therefore does −24 − (−14) = −10 J of work on the probe. It absorbs 10 J even as the potential increases."
  },
  {
    "week": "12",
    "book": "colley",
    "section": "6.2",
    "page": 429,
    "end": 429,
    "viewer": 451,
    "focus": "Follow the boundary of each of two neighboring patches in the positive sense. Track the segments that remain when their line integrals are added.",
    "ask": "A flow mapper circles each of two adjacent rectangular cells counterclockwise in the xy plane. They share one full edge and cover 3 m² together. A smooth steady velocity field has 0 ≤ ∂vᵧ/∂x − ∂vₓ/∂y ≤ 2 s⁻¹ throughout. Can the two circulations be 3 and 4 m²/s?",
    "explain": "The shared edge is traced in opposite directions, so its integrals cancel. The reported sum of 7 m²/s would be the circulation around the outside. Green’s theorem bounds that integral above by 2 s⁻¹ × 3 m² = 6 m²/s. At least one reading, orientation or field assumption must be wrong."
  },
  {
    "week": "13",
    "book": "colley",
    "section": "7.2",
    "page": 476,
    "end": 476,
    "viewer": 498,
    "focus": "Track which velocity component carries fluid through the surface. A large speed along the face can contribute little to that measurement.",
    "ask": "A flat 0.50 m² screen has chosen unit normal (0.6, 0, 0.8). Uniform fluid velocity is (2, 3, −1) m/s. At a signed flow requirement of at least 0.25 m³/s, is this screen sufficient?",
    "explain": "The normal speed is 0.6(2) + 0.8(−1) = 0.40 m/s. Only 0.50 × 0.40 = 0.20 m³/s crosses in the chosen sense. The large y component runs along the screen and cannot close the gap."
  },
  {
    "week": "14",
    "book": "colley",
    "section": "7.3",
    "page": 493,
    "end": 494,
    "viewer": 515,
    "focus": "Use the outward orientation on every part of a closed surface, including the wall of a hollow core.",
    "ask": "A smooth vector field in a hollow shell has uniform divergence 0.5 s⁻¹ in 6 m³ of shell material. The outer surface carries 5 m³/s outward. Which way must the remaining flux cross the inner surface?",
    "explain": "Gauss’s theorem gives 0.5 × 6 = 3 m³/s outward in total. The inner wall contributes 3 − 5 = −2 m³/s relative to the shell’s outward normal, which points into the cavity. The flux thus enters the shell from the cavity."
  }
] satisfies ReadingCheck[]
