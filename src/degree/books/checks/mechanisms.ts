import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "strang",
    "section": "3.2",
    "page": 136,
    "end": 137,
    "viewer": 146,
    "focus": "Treat each independent velocity constraint as a row of a homogeneous system. Identify the directions of motion that survive elimination.",
    "ask": "Three carriages have signed speeds u, v and w along their rails. Ideal transmissions impose u + v = 0, v − 2w = 0 and u + 2w = 0. A designer expects all motion to stop because there are three equations. What motion remains possible?",
    "explain": "Subtracting the second equation from the first gives the third, so there are only two independent constraints. Speeds proportional to (−2, 2, 1) satisfy all three, leaving one instantaneous freedom."
  },
  {
    "week": "02",
    "book": "giancoli",
    "section": "8–4",
    "page": 206,
    "end": 207,
    "viewer": 227,
    "focus": "Extend the moment-arm construction to a line of action that crosses a rocker pivot. Keep a sign on the moment as well as a length on the arm.",
    "ask": "A four-bar uses a push-only coupler. In two positions a 150 N push has signed perpendicular moment arms of +20 and −20 mm about the output pivot. The load needs +2 N·m of drive torque in both positions. Could increasing the push rating solve the problem?",
    "explain": "The push generates +3 N·m at the first pose and −3 N·m at the second. More push in the second pose only increases torque in the wrong direction. Either the coupler must pull there or the force path must change."
  },
  {
    "week": "03",
    "book": "stewart",
    "section": "3.9",
    "page": 249,
    "end": 249,
    "viewer": 284,
    "focus": "Read the related-rates strategy with a rotating crank in mind. Both ends of its connecting rod can move while the length stays fixed.",
    "ask": "In a slider-crank, a rigid rod runs 80 mm right and 60 mm up from crank pin to horizontal slider. At one instant the pin moves left at 0.30 m/s and up at 0.40 m/s. Can the slider be instantaneously still?",
    "explain": "For a stationary slider, the separation changes at (+0.30, −0.40) m/s. Its dot product with (0.080, 0.060) m is 0.024 − 0.024 = 0 m²/s, preserving length to first order. The pin can move across the rod direction while the slider pauses."
  },
  {
    "week": "04",
    "book": "shigley",
    "section": "10–8",
    "page": 542,
    "end": 543,
    "viewer": 563,
    "focus": "Look beyond the static spring rate of a follower return spring. Identify the frequencies imposed on its coils by a nonsinusoidal lift.",
    "ask": "A cam gives three identical lifts per revolution at 600 rpm. The follower force has a measurable fourth harmonic of the lift repetition rate. A spring model puts its first internal mode at 120 Hz. Does comparing that mode only with shaft speed justify ignoring spring vibration?",
    "explain": "The shaft runs at 10 Hz, but the lifts repeat at 30 Hz. Their fourth harmonic lands at 120 Hz. This coincidence calls for a dynamic check because a rigid spring model cannot predict internal motion, though frequency alone does not give the amplitude."
  },
  {
    "week": "05",
    "book": "shigley",
    "section": "13–4",
    "page": 685,
    "end": 686,
    "viewer": 706,
    "focus": "Track the common normal as contact travels along an involute. Find the perpendicular distance from a gear center to that line.",
    "ask": "A frictionless involute pinion has base radius 24 mm. At one instant a single tooth pair carries the full 6 N·m mesh torque. As the contact point moves farther from the pinion center, must the normal force fall to keep that torque constant?",
    "explain": "The normal acts along a line tangent to the base circle. Its moment arm stays at 0.024 m even while the distance to the contact point changes. The force remains 6/0.024 = 250 N while one pair carries the torque."
  },
  {
    "week": "06",
    "book": "shigley",
    "section": "13–13",
    "page": 708,
    "end": 709,
    "viewer": 729,
    "focus": "Express every planetary gear speed relative to the carrier. Check when a ratio of two such speeds can actually be evaluated.",
    "ask": "A simple planetary gearset has a 28-tooth sun and an 84-tooth internal ring. Both are driven at +90 rpm in the housing frame. A ratio calculation fails on division by zero. What motion satisfies both meshes without slip?",
    "explain": "Keep the relative-speed relation as 28(90 − c) + 84(90 − c) = 0, where c is carrier rpm. It gives c = 90 rpm. The train turns as a unit, so both relative speeds vanish and their quotient is undefined."
  },
  {
    "week": "07",
    "book": "shigley",
    "section": "14–11",
    "page": 765,
    "end": 765,
    "viewer": 786,
    "focus": "Compare the average tooth load per unit width with its peak along the face. Think about which one a width increase is guaranteed to reduce.",
    "ask": "A tooth carries 600 N distributed uniformly across a 20 mm face. A wider 30 mm version carries the same force, but misalignment gives a triangular load distribution rising linearly from zero at one edge. Which face has the higher peak line load?",
    "explain": "The original peak is 600/20 = 30 N/mm. The triangle must also enclose 600 N, so its height is 2 × 600/30 = 40 N/mm. Widening reduced the average but raised the peak by one third in this model."
  },
  {
    "week": "08",
    "book": "shigley",
    "section": "8–2",
    "page": 427,
    "end": 428,
    "viewer": 448,
    "focus": "Unroll one turn of a square thread. Compare the slope of the resulting ramp with the friction limit for a stationary load.",
    "ask": "A square-thread screw has mean diameter 16 mm and lead 4 mm. A model neglects collar friction and all locking devices. If the static thread friction coefficient changes from 0.10 to 0.06, does the ideal no-backdrive conclusion survive?",
    "explain": "The tangent of the lead angle is 4/(16π) ≈ 0.0796. The initial coefficient exceeds that threshold, but the second falls below it. Thread friction alone can no longer hold a positive axial load at rest under these assumptions."
  },
  {
    "week": "09",
    "book": "shigley",
    "section": "7–5",
    "page": 391,
    "end": 391,
    "viewer": 412,
    "focus": "Distinguish the slope of one shaft from the relative tilt of two mating gears. Establish a common angular reference before applying a limit.",
    "ask": "Two nominally parallel gear shafts tilt by +0.35 and −0.25 mrad in one plane under load, relative to the same housing axis. Each shaft meets its own 0.40 mrad limit. Does the pair meet a relative tilt limit of 0.50 mrad?",
    "explain": "The relative angle is 0.35 − (−0.25) = 0.60 mrad, above the limit. If the two tilts had the same sign the difference would be only 0.10 mrad. Checking each shaft in isolation loses this distinction."
  },
  {
    "week": "10",
    "book": "shigley",
    "section": "7–4",
    "page": 380,
    "end": 381,
    "viewer": 401,
    "focus": "Identify the frame in which the bending moment is stationary in the rotating-shaft argument. Then let the loading direction move.",
    "ask": "A circular shaft rotates at +900 rpm while a bending moment of fixed magnitude rotates at +600 rpm about the same axis in the housing frame. With no other stress, how many full bending cycles does one outer material point experience per second?",
    "explain": "The material point sweeps past the moment direction at 900 − 600 = 300 rpm. Its stress is a sinusoidal projection at 300/60 = 5 Hz. If the moment rotated with the shaft, the projection would stay fixed."
  },
  {
    "week": "11",
    "book": "shigley",
    "section": "7–8",
    "page": 409,
    "end": 410,
    "viewer": 430,
    "focus": "Check how the interference-fit equation defines its mismatch. The difference between a diameter change and a radial displacement matters here.",
    "ask": "At assembly temperature a shaft spans 25.016 to 25.024 mm in diameter and the hub bore 25.002 to 25.010 mm. All pairings are possible. A pressure model needs at least 5 µm of radial interference. Do the drawing limits guarantee it?",
    "explain": "The smallest shaft and largest bore differ by 6 µm on diameter. The corresponding radial interference is only 3 µm, below the target. Using the diameter difference as the radial value would incorrectly pass every pairing."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "11–6",
    "page": 585,
    "end": 586,
    "viewer": 606,
    "focus": "Follow the rotation factor through the branch test for combined bearing load. Check where it belongs again after selecting the branch.",
    "ask": "A bearing calculation uses rotation factor V = 1.20, radial load R = 2 kN and thrust A = 0.66 kN. If A/(VR) ≤ 0.30, take equivalent load as VR. Otherwise use 0.55VR + 1.50A. Which branch applies and what load follows?",
    "explain": "The adjusted radial term is 2.40 kN. The ratio 0.66/2.40 = 0.275 selects the first branch, giving 2.40 kN. Omitting the factor in the test would give 0.33 and select the wrong branch."
  },
  {
    "week": "13",
    "book": "shigley",
    "section": "11–7",
    "page": 590,
    "end": 591,
    "viewer": 611,
    "focus": "Read the damage sum in terms of revolutions. Decide how to count a drive that reverses its direction.",
    "ask": "A ball bearing runs steadily for 1000 revolutions in one direction at 2 kN equivalent load, then 1000 revolutions back at 4 kN. Ignore reversal transients and use cubic damage per revolution. What constant equivalent load over 2000 revolutions gives the same damage?",
    "explain": "Zero net angle still means 2000 loaded turns. Their average cubed load is (2³ + 4³)/2 = 36 kN³, giving an equivalent load of about 3.30 kN. The arithmetic mean of 3 kN would understate the influence of the heavier return."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "18–1",
    "page": 937,
    "end": 938,
    "viewer": 958,
    "focus": "Follow a change in bearing choice back into shaft layout. Identify a calculation that must be repeated even if the output torque stays fixed.",
    "ask": "A reducer shaft is simply supported at A and B, 200 mm apart. Its only transverse load is a 900 N gear force initially halfway between them. A wider package moves the force 30 mm toward B without moving the supports. Does the original 500 N radial reaction limit at each support still hold?",
    "explain": "Moments about A give 900 × 130/200 = 585 N at B, leaving 315 N at A. The original equal reactions of 450 N met the limit, but the new layout exceeds it at B. The gear ratio and total force alone would not expose this change."
  }
] satisfies ReadingCheck[]
