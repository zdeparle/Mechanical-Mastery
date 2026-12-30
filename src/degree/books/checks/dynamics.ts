import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "stewart",
    "section": "3.9",
    "page": 247,
    "end": 248,
    "viewer": 282,
    "focus": "Write the geometric constraint before substituting instantaneous dimensions. For acceleration, distinguish a constant rate from a constant ratio.",
    "ask": "Two sliding walls vary the width x and height y of a rectangular opening while keeping area fixed. At x = 0.40 m and y = 0.20 m, x increases steadily at 0.10 m/s. Can the height actuator also move at constant speed through this instant?",
    "explain": "Differentiating xy gives a height rate of −0.050 m/s. Differentiating again leaves x times the height acceleration plus twice the product of the two rates equal to zero. The height actuator needs +0.025 m/s², slowing its descent as the opening widens."
  },
  {
    "week": "02",
    "book": "stewart",
    "section": "13.4",
    "page": 919,
    "end": 920,
    "viewer": 954,
    "focus": "Separate the change in the magnitude of velocity from the change in its direction. Keep track of what happens when the path curvature changes abruptly.",
    "ask": "A 1.5 kg carriage travels at a steady 6 m/s on a level guide. The guide supplies all lateral force. Its signed normal force can change by at most 90 N/s. Can a 0.90 m transition connect a straight to a circular arc of radius 3 m without exceeding that limit?",
    "explain": "On the straight the side force is zero. On the arc it must reach 1.5 × 6²/3 = 18 N. The proposed transition lasts only 0.15 s, allowing a change of at most 13.5 N. Even a uniform rise needs 0.20 s, or 1.2 m of travel."
  },
  {
    "week": "03",
    "book": "giancoli",
    "section": "5–8",
    "page": 126,
    "end": 126,
    "viewer": 147,
    "focus": "Translate the equal-area construction into an instantaneous sweep rate. Separate the roles of radial and transverse velocity.",
    "ask": "A test particle moves under a central force about a fixed origin. At radius 0.80 m it has outward speed 3 m/s and transverse speed 2 m/s. Later its radius is 1.00 m and its total speed is reported as 1.50 m/s. Is that report possible?",
    "explain": "A central force has zero moment about the pole, so angular momentum per unit mass stays fixed. Its magnitude is radius times transverse speed, twice the area swept per second, here 1.60 m²/s. At 1.00 m the transverse component alone must be 1.60 m/s. No radial velocity can reduce the total speed to 1.50 m/s."
  },
  {
    "week": "04",
    "book": "giancoli",
    "section": "6–10",
    "page": 160,
    "end": 160,
    "viewer": 181,
    "focus": "Mark where the resisting force enters the drive power. Compare instantaneous motor demand with the rate of change of kinetic energy.",
    "ask": "A motor pulls a 5 kg trolley from rest on a level track with a constant 20 N pull. Resistance in newtons is twice the speed in m/s. A report places the fastest increase of kinetic energy at the limiting speed. At what speed does it really occur?",
    "explain": "With speed v in m/s the net power in watts is (20 − 2v)v = 50 − 2(v − 5)². It peaks at 50 W at 5 m/s. At the limiting 10 m/s the motor still supplies 200 W, all spent against resistance."
  },
  {
    "week": "05",
    "book": "giancoli",
    "section": "7–3",
    "page": 176,
    "end": 177,
    "viewer": 197,
    "focus": "Relate the area under a force pulse to a signed change in momentum. Separate what that area tells you from the peak reading alone.",
    "ask": "A 0.30 kg slider moves right at 2 m/s before a bumper exerts the only horizontal force. The leftward pulse is triangular, with base 12 ms and peak 120 N. Could the slider finish at rest when the pulse ends?",
    "explain": "The pulse removes 0.5 × 120 × 0.012 = 0.72 N·s of rightward momentum. Only 0.60 N·s would stop the slider. It ends moving left at 0.40 m/s, so some rebound is necessary under this force history."
  },
  {
    "week": "06",
    "book": "stewart",
    "section": "13.2",
    "page": 900,
    "end": 901,
    "viewer": 935,
    "focus": "Apply the constant-length vector result to the separation of each pair of markers. Check whether a third marker adds information.",
    "ask": "A planar bracket has markers A at the origin, B at (1, 0) m and C at (0, 1) m. At one instant A is stationary, B moves up at 2 m/s and C moves left at 3 m/s. Can these be velocities of a single rigid bracket?",
    "explain": "AB and AC separately have zero rates of length change. For BC the separation (−1, 1) m dotted with relative velocity (−3, −2) m/s gives 1 m²/s. That nonzero result means BC is lengthening, which rules out the record."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "8–1",
    "page": 202,
    "end": 202,
    "viewer": 223,
    "focus": "Compare the radial and tangential acceleration of a point fixed to a rotating body. Track what changes at a reversal.",
    "ask": "A rocker turns about a fixed pivot. At the instant its angular velocity passes through zero the angular acceleration is 12 rad/s² clockwise. A tip 0.25 m directly below the pivot is reported to accelerate straight upward. What acceleration should it have instead?",
    "explain": "The inward component is zero at zero speed. The tangential component is 12 × 0.25 = 3 m/s², directed to the left for a clockwise acceleration there. An upward acceleration would need an additional contribution such as pivot motion."
  },
  {
    "week": "08",
    "book": "giancoli",
    "section": "8–5",
    "page": 209,
    "end": 209,
    "viewer": 230,
    "focus": "In the sum for rotational inertia, locate the distance to the chosen axis. Compare averaging distances with averaging their squares.",
    "ask": "An axisymmetric rotor is modeled by two thin coaxial rings of equal mass at radii 30 and 90 mm. To preserve its spin inertia, can the same total mass be placed at a single radius of 60 mm?",
    "explain": "The mean squared radius is (30² + 90²)/2 = 4500 mm², so the replacement radius is about 67.1 mm. At 60 mm the squared radius is only 3600 mm². That model underestimates both inertia and the torque needed for a given angular acceleration by 20%."
  },
  {
    "week": "09",
    "book": "giancoli",
    "section": "8–5",
    "page": 208,
    "end": 209,
    "viewer": 229,
    "focus": "Check the axis conditions on the torque equation. For a freely moving plate, separate the rotation about its mass center from the translation of that center.",
    "ask": "A flat 2 kg plate rests on a frictionless horizontal table. Its planar mass moment about its center is 0.08 kg·m². A 4 N force acts rightward at a point 0.20 m directly above the center in plan view. Can that application point initially accelerate rightward at the same rate as the center?",
    "explain": "The center accelerates rightward at 2 m/s². The 0.80 N·m clockwise moment produces 10 rad/s², adding 2 m/s² rightward at the point directly above the center. With zero initial spin there is no radial term, so that point starts at 4 m/s²."
  },
  {
    "week": "10",
    "book": "giancoli",
    "section": "8–3",
    "page": 205,
    "end": 205,
    "viewer": 226,
    "focus": "Read the contact condition in the frame of the surface. Consider whether two moving surfaces can impose compatible conditions at once.",
    "ask": "A free roller of radius 50 mm fits between horizontal belts. The upper belt moves right at 0.80 m/s and the lower moves left at 0.20 m/s. If neither contact slips, could the roller center stay fixed?",
    "explain": "The center speed is the average of the signed belt speeds, 0.30 m/s rightward. Rotation contributes 0.50 m/s rightward at the top and the opposite at the bottom, giving 10 rad/s clockwise. A fixed center would require equal and opposite belt speeds."
  },
  {
    "week": "11",
    "book": "giancoli",
    "section": "8–8",
    "page": 215,
    "end": 215,
    "viewer": 236,
    "focus": "Integrate the torque law over time. Check which parts of a torque record matter for angular momentum and which for work.",
    "ask": "A flywheel of inertia 0.25 kg·m² spins at +4 rad/s about a fixed axis. A constant net torque of −2 N·m acts for 1 s. Does its negative sign mean that the wheel loses kinetic energy throughout the interval?",
    "explain": "Angular momentum changes by −2 N·m·s, carrying it from +1 to −1 kg·m²/s. The wheel stops halfway and ends at −4 rad/s with its initial 2 J of kinetic energy. Torque opposes motion before reversal and supplies energy afterward."
  },
  {
    "week": "12",
    "book": "giancoli",
    "section": "8–9",
    "page": 217,
    "end": 218,
    "viewer": 238,
    "focus": "Read angular momentum as a directed quantity. Compare the length of its path during a turn with its net vector change.",
    "ask": "A rotor with fixed center is steered over 2 s. Its angular momentum about that center starts at 6 N·m·s along +x and ends at 6 N·m·s along +y. What is the magnitude of the time-averaged net torque vector?",
    "explain": "Subtract the initial vector from the final one to get angular impulse (−6, 6, 0) N·m·s. Dividing by 2 s gives (−3, 3, 0) N·m with magnitude 4.24 N·m. Equal endpoint magnitudes do not imply zero turning effort."
  },
  {
    "week": "13",
    "book": "nise",
    "section": "2.7",
    "page": 74,
    "end": 75,
    "viewer": 94,
    "focus": "Reflect both inertia and spring stiffness through a lossless gear pair. Check which ratios survive the change of coordinate.",
    "ask": "A spring of stiffness 9 N·m/rad restrains a rotor of inertia 0.18 kg·m². Through ideal massless gears an input shaft of negligible inertia turns three times as far as the rotor. Does measuring the motion at that shaft change the natural frequency as much as attaching a 0.020 kg·m² flywheel to it?",
    "explain": "At the input both spring stiffness and rotor inertia divide by nine. Their ratio stays fixed, so observing that shaft alone leaves the frequency unchanged. Adding the flywheel doubles the input inertia from 0.020 to 0.040 kg·m² at the same stiffness. The frequency falls to 1/√2 of its original value."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "13–14",
    "page": 711,
    "end": 711,
    "viewer": 732,
    "focus": "Resolve a spur gear tooth force into radial and tangential components. Distinguish torque delivered by the mesh from torque left to accelerate the shaft.",
    "ask": "A driven gear has pitch radius 50 mm and rotates forward against a constant 3 N·m resisting torque. Its total shaft inertia is 0.040 kg·m². With no other torques, how does tangential tooth force compare between portions of a cycle at +20 and −20 rad/s²?",
    "explain": "The mesh must deliver 3 + 0.040 × 20 = 3.8 N·m during acceleration and 2.2 N·m during deceleration. Dividing by 0.050 m gives 76 N and 44 N. Both mesh loads remain forward because inertia supplies only part of the resistance during deceleration."
  }
] satisfies ReadingCheck[]
