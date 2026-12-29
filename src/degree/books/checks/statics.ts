import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "giancoli",
    "section": "3–4",
    "page": 54,
    "end": 54,
    "viewer": 75,
    "focus": "Trace the axis from which an angle is measured. A component diagram should still make sense as the angle approaches zero.",
    "ask": "A cable leaves a clevis upward and left at 30° from vertical. Its tension is 240 N. A bracket accepts at most 150 N of horizontal pull. Does this cable alone exceed that limit?",
    "explain": "The horizontal component is opposite the given angle, so its magnitude is 240 sin 30° = 120 N. It acts to the left and stays within the limit. As the cable approaches vertical this component vanishes."
  },
  {
    "week": "02",
    "book": "giancoli",
    "section": "9–1",
    "page": 232,
    "end": 232,
    "viewer": 253,
    "focus": "Isolate a knot and sum the horizontal and vertical forces separately. A cable can only pull toward its anchor.",
    "ask": "A small pulley hanger modeled as a point bears a 420 N downward load. Its two cables rise at equal angles of 30° above horizontal, one left and one right. Can two cables rated at 300 N each hold it?",
    "explain": "Horizontal balance requires equal tensions. Each cable must provide 210 N vertically, but only half of its tension acts upward. The required 420 N in each cable exceeds its rating."
  },
  {
    "week": "03",
    "book": "colley",
    "section": "1.4",
    "page": 34,
    "end": 34,
    "viewer": 56,
    "focus": "Follow how the cross product retains the sense of a torque. A force offset and a free couple can have different effects on a machine.",
    "ask": "On a flat xy plate, a force of 80 N in +x acts along y = +60 mm. A technician proposes replacing it by the same force through the origin plus a 4.8 N·m couple about +z. Will this preserve the external effect?",
    "explain": "The original moment is −0.060 × 80 = −4.8 N·m about z. The replacement gets the magnitude right but the sense wrong. Its error is 9.6 N·m, so the added couple must be reversed."
  },
  {
    "week": "04",
    "book": "hibbeler",
    "section": "1.2",
    "page": 5,
    "end": 6,
    "viewer": 30,
    "focus": "Translate each support symbol into the motions it blocks. Check whether a one-sided contact can exert the computed reaction.",
    "ask": "A weightless 2 m bar is pinned at its left end and sits on a smooth horizontal pad at its right end. An upward 90 N force acts at midspan. Can the bar stay horizontal without a hold-down?",
    "explain": "A moment balance at the pin requires the right support to supply 90 × 1/2 = 45 N downward. A pad underneath can push only upward. The assumed contact cannot sustain equilibrium and the bar starts to lift."
  },
  {
    "week": "05",
    "book": "hibbeler",
    "section": "1.2",
    "page": 6,
    "end": 6,
    "viewer": 31,
    "focus": "In spatial equilibrium, take moments about a chosen axis to remove reactions that cannot produce a moment about it.",
    "ask": "A door pivots freely about the vertical z-axis. At position (0.80, 0, 1.0) m from a point on the hinge, an operator applies (10, 25, −40) N. What signed torque must a brake supply about z to hold the door still if gravity is the only other applied force?",
    "explain": "Only the y component has a moment arm about z here. The operator contributes 0.80 × 25 = +20 N·m. Gravity is parallel to the axis, so the brake must provide −20 N·m."
  },
  {
    "week": "06",
    "book": "hibbeler",
    "section": "1.2",
    "page": 9,
    "end": 9,
    "viewer": 34,
    "focus": "Treat a distributed load diagram as an area with a centroid. Check the side on which the heavy end lies.",
    "ask": "A 3 m rail carries a downward line load that falls linearly from 8 kN/m at the left end to zero at the right. If a single upward force must cancel both the load and its moment, where should it act?",
    "explain": "The load triangle has area 3 × 8/2 = 12 kN. Its centroid lies one third of the length from the heavy end, 1 m from the left. A 12 kN upward force there cancels both effects."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "9–1",
    "page": 232,
    "end": 232,
    "viewer": 253,
    "focus": "Apply the two component balances at one truss joint. Follow a member force to the opposite end before naming tension or compression.",
    "ask": "At a weightless pin joint, one bar runs left horizontally and another runs down and right at 45°. A 60 N downward load acts there. With no other forces at the pin, could a tension-only tie replace the horizontal bar?",
    "explain": "The diagonal must push up and left to supply the missing 60 N upward. Its horizontal component is 60 N left, demanding 60 N right from the horizontal bar. That bar must push the joint, so a tie would fail to support it."
  },
  {
    "week": "08",
    "book": "shigley",
    "section": "3–1",
    "page": 95,
    "end": 95,
    "viewer": 116,
    "focus": "Compare a free-body diagram of a whole machine with that of one moving part. Use the same interface force with opposite directions on the two diagrams.",
    "ask": "A horizontal lever pivots on a fixed pin. A downward 85 N hand force acts 210 mm right of the pin. A vertical two-force link 35 mm right of the pin joins the lever to a lower slider. Does the link pull the slider up or press it down?",
    "explain": "Balancing moments requires the link to push up on the lever with 85 × 210/35 = 510 N. The link is in compression, so it pushes down on the slider with 510 N. Reversing the interface arrow is essential when changing bodies."
  },
  {
    "week": "09",
    "book": "hibbeler",
    "section": "1.2",
    "page": 8,
    "end": 8,
    "viewer": 33,
    "focus": "Resolve an internal moment into twisting and bending components using the member axis. The full vector magnitude is a different quantity.",
    "ask": "An instrument reports the internal moment (12, −5, 0) N·m at a section normal to the x-axis of a straight shaft. Separate limits are 12 N·m in torsion and 6 N·m in bending, both inclusive. Does the reading exceed either?",
    "explain": "The axial component gives 12 N·m of torsion. The transverse components give 5 N·m of bending, so neither separate limit is exceeded. The resultant magnitude of 13 N·m belongs to neither check."
  },
  {
    "week": "10",
    "book": "shigley",
    "section": "3–2",
    "page": 97,
    "end": 98,
    "viewer": 118,
    "focus": "Translate the area beneath a shear diagram into a change in moment. Check whether opposing signed areas conceal an interior peak.",
    "ask": "On a 4 m beam segment with no applied couples, shear falls linearly from +5 to −5 kN. At both ends the measured moment is +2 kN·m. If dM/dx = V, can the moment exceed 6 kN·m between the gauges?",
    "explain": "At the midpoint the shear reaches zero. The positive triangle before it adds 5 × 2/2 = 5 kN·m, bringing moment to +7 kN·m. The second triangle removes that increase before the other gauge."
  },
  {
    "week": "11",
    "book": "giancoli",
    "section": "4–8",
    "page": 94,
    "end": 94,
    "viewer": 115,
    "focus": "Read the static friction condition as a range of available forces. The normal reaction can change with the applied load.",
    "ask": "A broad 200 N crate on a level floor is pulled through its center with components 60 N right and 80 N up. The coefficient of static friction is 0.45. Ignoring tipping, can the floor hold the crate at rest?",
    "explain": "The upward pull reduces the normal reaction to 120 N. Static friction can supply at most 0.45 × 120 = 54 N, short of the 60 N needed. Using the full weight would overstate the friction available."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "8–2",
    "page": 427,
    "end": 428,
    "viewer": 448,
    "focus": "Read the lowering torque of a square thread as a sign test. The axial travel in one revolution sets the slope of the unwrapped thread.",
    "ask": "A two-start square thread has pitch 3 mm and mean diameter 20 mm. With friction coefficient 0.08 and negligible collar friction, will the thread alone be self-locking under an axial load?",
    "explain": "The lead is 2 × 3 = 6 mm per turn. The threshold π × 0.08 × 20 is about 5.03 mm, below that lead. The ideal thread can back-drive, whereas substituting the pitch would falsely predict self-locking."
  },
  {
    "week": "13",
    "book": "hibbeler",
    "section": "A.4",
    "page": 799,
    "end": 799,
    "viewer": 824,
    "focus": "On rotating a pair of centroidal axes, trace what happens to the sum of the two area moments. The principal values are extrema of the same transformation.",
    "ask": "A section has centroidal area moments 18 and 30 cm⁴ about perpendicular axes. A report lists principal moments 12 and 38 cm⁴ about that same centroid. Can these records describe the same section?",
    "explain": "Every area element contributes its squared distance from the centroid to the sum, independent of axis direction. The first pair totals 48 cm⁴ and the second 50 cm⁴. They cannot both describe that section about the stated origin."
  },
  {
    "week": "14",
    "book": "hibbeler",
    "section": "14.5",
    "page": 755,
    "end": 757,
    "viewer": 780,
    "focus": "Identify which force multiplies a displacement and which moment multiplies an angle. Apply the same work pairing to a rigid mechanism in equilibrium.",
    "ask": "In a small compatible motion, a frictionless linkage raises a 250 N load by 0.30 mm while the input shaft turns +0.015 rad. Neglect member weight, inertia and elastic storage. What holding torque is required, positive in the input direction?",
    "explain": "The load does −250(0.00030) = −0.075 J of virtual work. The shaft must contribute +0.075 J along the same motion. Dividing by 0.015 rad gives +5 N·m at that configuration."
  }
] satisfies ReadingCheck[]
