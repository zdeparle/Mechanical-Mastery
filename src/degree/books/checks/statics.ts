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
    "focus": "Identify which component of a displacement changes the moment when a force moves to another point on a rigid body.",
    "ask": "A force (60, 80) N acts in a right-handed xy plane. A clamp redesign shifts its point of application by either (15, 20) mm or (15, −20) mm with no change in the force. Which shift preserves the moment about any fixed origin without adding a couple?",
    "explain": "The moment change about +z is Δx Fᵧ − Δy Fₓ. The first shift gives 0.015(80) − 0.020(60) = 0 N·m because it runs along the force. The second gives +2.4 N·m and would need a compensating negative couple."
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
    "explain": "A moment balance at the pin requires the right support to supply 90 × 1/2 = 45 N downward. A pad underneath can push only upward. The bar cannot stay horizontal in static equilibrium under this load."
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
    "focus": "Identify which features of a load diagram survive when you replace it with a single external resultant.",
    "ask": "A weightless horizontal beam spans 2 m between a pin and a roller on level ground. Two records suggest either 300 N/m downward over the full span or 600 N/m downward over just the central meter. Could exact vertical reaction measurements at both ends identify the true loading?",
    "explain": "Either load totals 600 N with a centroid 1 m from the left support by symmetry. Each gives 600 N·m clockwise about that support, requiring a 300 N upward reaction at the right and another 300 N at the left. The readings cannot distinguish the loads. An internal shear measurement 0.25 m from the left would."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "9–1",
    "page": 232,
    "end": 232,
    "viewer": 253,
    "focus": "Apply the two component balances at one truss joint. Follow a member force to the opposite end before naming tension or compression.",
    "ask": "At a weightless pin joint, one ideal two-force bar runs left horizontally and another runs down and right at 45° below horizontal. A 60 N downward load acts there. With no other forces at the pin, could a tension-only tie replace the horizontal bar?",
    "explain": "The diagonal must push up and left to supply the missing 60 N upward. Its horizontal component is 60 N left, demanding 60 N right from the horizontal bar. That bar must push the joint, so a tie would fail to support it."
  },
  {
    "week": "08",
    "book": "shigley",
    "section": "3–1",
    "page": 95,
    "end": 95,
    "viewer": 116,
    "focus": "Isolate the connecting link. Distinguish its own weight from the forces that reverse at the pins.",
    "ask": "An 85 N hand force presses down on a weightless horizontal lever 210 mm right of the pivot. A vertical link at 35 mm right connects the lever to a stationary slider below. All joints are ideal pins. The link weighs 20 N on its centerline. What vertical force does it apply to the slider in equilibrium?",
    "explain": "Moments about the pivot require the link to push up on the lever with 85 × 210/35 = 510 N. On the link that force acts downward, alongside its 20 N weight. The slider must support 530 N upward at the lower pin. The link therefore presses down on the slider with 530 N."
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
    "focus": "Use both measured moments to check the area under a shear diagram. Then find where the corrected shear changes sign.",
    "ask": "Over 3 m of beam, indicated shear falls linearly from +6 to −4 kN with an unknown constant zero offset. The actual end moments from left to right are +2 and +8 kN·m. With dM/dx = V and no applied couples, could the actual moment exceed 9 kN·m between the gauges?",
    "explain": "The 6 kN·m rise requires mean shear 2 kN, while the indicated mean is 1 kN. Add 1 kN throughout, giving endpoints +7 and −3 kN. Shear vanishes 2.1 m from the left. The positive triangle gives a peak of 2 + 7 × 2.1/2 = 9.35 kN·m, above the limit."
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
    "focus": "Trace how thread geometry enters both travel per turn and resistance to back-driving. Identify which end of the friction range controls the latter.",
    "ask": "A simulated square thread of pitch 2 mm and mean diameter 22 mm must advance at least 5 mm per turn and resist back-driving under an axial load. The static thread friction coefficient ranges from 0.10 to 0.12. Ignore collar friction. Which positive integer number of starts gives both with a strict self-locking margin?",
    "explain": "With n starts the lead is 2n mm, so travel needs at least three starts. At the lowest friction, self-locking requires lead below π × 22 mm × 0.10, about 6.91 mm. Three starts give 6 mm. Four would give 8 mm and lose the guarantee, leaving three as the only choice."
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
    "focus": "Track the sign of each weight’s virtual work before converting the sum to an input torque.",
    "ask": "In one compatible virtual displacement of a frictionless single-input linkage, the shaft turns +0.015 rad, a 250 N load rises 0.30 mm and a 150 N counterweight drops 0.60 mm. Neglect other weights and elastic storage. What signed shaft torque holds the linkage in equilibrium?",
    "explain": "The load does −250(0.00030) = −0.075 J of virtual work. The counterweight does +150(0.00060) = +0.090 J. The shaft must supply −0.015 J, so the holding torque is −0.015/0.015 = −1 N·m. The descending counterweight would otherwise drive the lift."
  }
] satisfies ReadingCheck[]
