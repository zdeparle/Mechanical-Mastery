import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "shigley",
    "section": "1–3",
    "page": 6,
    "end": 6,
    "viewer": 27,
    "focus": "Follow the change from a request to a specification someone can test. Decide which operating conditions must travel with a drawing.",
    "ask": "A camera’s lens center must stay within 0.10 mm of a fixed target under a horizontal 20 N load there. A test applies the same load at the bracket foot, 150 mm directly below the lens, and records 0.06 mm of foot movement. Does the test establish compliance?",
    "explain": "The force at the lens adds a 20 × 0.15 = 3 N·m moment about the foot that the test omits. It also matters where displacement is measured because rotation moves the lens. Apply the specified force at lens height and measure target-relative lens motion."
  },
  {
    "week": "02",
    "book": "shigley",
    "section": "1–4",
    "page": 8,
    "end": 9,
    "viewer": 29,
    "focus": "A CAD system generates several views from a single solid. Trace which coordinates survive projection into each view.",
    "ask": "A rectangular housing has front width 70 mm and height 36 mm. A proposed top view shows width 72 mm and depth 40 mm. Both are full size with width along the same horizontal axis. Can changing the housing depth reconcile these two nominal views?",
    "explain": "The front and top views must share the same width. The 2 mm discrepancy persists at any depth because the front view projects depth away. Check the model revision and dimension references before editing the solid."
  },
  {
    "week": "03",
    "book": "hibbeler",
    "section": "1.2",
    "page": 7,
    "end": 7,
    "viewer": 32,
    "focus": "Borrow the imaginary cut used to expose internal forces. For a section drawing, trace exactly which material the cutting plane intersects.",
    "ask": "A 44 mm wide plate has a centered slot 10 mm wide through its thickness. The slot starts at the near edge and ends 26 mm into the plate. A transverse section is taken 20 mm from the near edge, looking farther into the plate. The back of the slot is visible. Should hatching cross the opening?",
    "explain": "No. The plane cuts two strips, each (44 − 10)/2 = 17 mm wide. The solid face 6 mm behind the plane can appear in the view but contributes no cut material. Moving the section to 30 mm from the near edge would give an unbroken 44 mm cut."
  },
  {
    "week": "04",
    "book": "shigley",
    "section": "1–14",
    "page": 29,
    "end": 29,
    "viewer": 50,
    "focus": "Find the dimension in a chain that absorbs the sum of the individual variations. Check both ends of its allowed range.",
    "ask": "Five successive hole centers on a rail define four pitches, each currently 25.00 ± 0.03 mm. The span from the first center to the fifth must stay within 100.00 ± 0.08 mm. If errors may align, what is the largest equal symmetric pitch tolerance that guarantees that span?",
    "explain": "Four positive errors can add to 0.12 mm, and four negative errors produce the opposite extreme. Dividing the permitted 0.08 mm among four pitches gives ±0.02 mm each. A direct span requirement could instead control the assembled function."
  },
  {
    "week": "05",
    "book": "shigley",
    "section": "20–7",
    "page": 1004,
    "end": 1004,
    "viewer": 1025,
    "focus": "Identify the surfaces that locate the part in service. A convenient shop reference may move relative to those surfaces.",
    "ask": "A guide pin must sit 35.00 ± 0.04 mm from an internal stop face. The outside edge is nominally 5.00 mm behind that face, varying by ±0.06 mm. Would holding the pin perfectly at 40 mm from the outside edge guarantee function?",
    "explain": "The pin could still lie anywhere from 34.94 to 35.06 mm from the stop. That already exceeds the allowed band. Locate and inspect the pin from the stop face that seats the mating part."
  },
  {
    "week": "06",
    "book": "shigley",
    "section": "7–8",
    "page": 406,
    "end": 407,
    "viewer": 427,
    "focus": "Distinguish the width of a size zone from its placement relative to the nominal diameter. Either can change how a pair fits.",
    "ask": "A straight round shaft spans 19.97 to 19.99 mm in diameter and its round hole spans 20.00 to 20.03 mm. If a uniform 0.008 mm coating is added to the shaft on every side, is free clearance still guaranteed at the same temperature?",
    "explain": "The coating adds 0.016 mm to diameter, moving the largest shaft to 20.006 mm. Pairing it with the smallest hole gives 0.006 mm interference. The shaft tolerance width stays the same while the fit changes."
  },
  {
    "week": "07",
    "book": "shigley",
    "section": "20–5",
    "page": 993,
    "end": 994,
    "viewer": 1014,
    "focus": "Compare checking one round section at a time with enclosing the whole surface between coaxial cylinders.",
    "ask": "A turned roller is an exact circular cone frustum, with end diameters 30.00 and 30.12 mm. Every cross section normal to its axis is circular. Can a 0.04 mm cylindricity zone placed coaxially enclose the surface?",
    "explain": "Each section can be perfectly round while its radius varies along the roller. The radii differ by 0.06 mm, so the coaxial zone needs 0.06 mm of radial width. A separate circularity check at each end misses that taper."
  },
  {
    "week": "08",
    "book": "shigley",
    "section": "20–5",
    "page": 995,
    "end": 995,
    "viewer": 1016,
    "focus": "Locate the parallel planes used to control orientation. Distinguish their prescribed direction from their freedom to move together.",
    "ask": "A flat face must be parallel to datum plane A within 0.05 mm. Its measured heights above A range from 22.10 to 22.13 mm over the entire face. An independent height limit is 22.00 ± 0.04 mm. Which requirement fails?",
    "explain": "The 0.03 mm spread fits between planes parallel to A spaced 0.05 mm apart. The lowest point is already above the 22.04 mm height ceiling. Parallelism passes while height fails."
  },
  {
    "week": "09",
    "book": "shigley",
    "section": "1–14",
    "page": 28,
    "end": 28,
    "viewer": 49,
    "focus": "Follow a redundant drawing dimension into a parametric sketch. Decide which dimensions should drive the geometry and which should merely report it.",
    "ask": "A bar of width W has a centered slot of length L with equal end margins m. Its sketch lists W = 60 mm, L = 42 mm and m = 9 mm as driving dimensions. W will increase to 64 mm while L must stay 42 mm. Which variable should become a reference?",
    "explain": "Leave width and slot length driving the sketch and enforce equality of the margins. Report the margin as a reference, which becomes (64 − 42)/2 = 11 mm. Holding it at 9 mm would conflict with the new width."
  },
  {
    "week": "10",
    "book": "shigley",
    "section": "1–4",
    "page": 9,
    "end": 9,
    "viewer": 30,
    "focus": "Use a mass property as an independent test of what a solid feature removed. Check the direction of a predicted centroid shift first.",
    "ask": "A uniform plate has mass 600 g with its center at x = 0. A pocket should remove 60 g centered at x = +45 mm. The revised CAD model reports x = +5 mm for the remaining centroid. Is that consistent with the specified cut?",
    "explain": "The removed material carried a positive first moment of 60 × 45 = 2700 g·mm. The remaining 540 g must have the opposite moment, putting its centroid at −5 mm. Check the cut side and the coordinate convention."
  },
  {
    "week": "11",
    "book": "shigley",
    "section": "20–3",
    "page": 985,
    "end": 985,
    "viewer": 1006,
    "focus": "Use the six rigid-body motions as a checklist for a joint. An assembly can deliberately retain motion that an inspection setup would suppress.",
    "ask": "A guided table must slide along x without turning. Its underside stays seated on a horizontal plane and one long straight side stays flush against a vertical guide parallel to x. In the ideal frictionless model, should a permanent stop normal to x also remain engaged?",
    "explain": "The underside removes vertical motion and two tilts. The side guide removes sideways motion and yaw, leaving just translation along x. The stop would block the sixth motion and prevent the intended stroke."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "20–8",
    "page": 1009,
    "end": 1009,
    "viewer": 1030,
    "focus": "Distinguish a model’s exact geometry from the permitted variation carried by its annotations. Identify the controlling release before comparing files.",
    "ask": "A release rule makes the annotated model authoritative. Revision D keeps a nominal 16 mm bore and tightens its upper limit from 16.05 to 16.02 mm. A checklist built from revision C accepts a 16.04 mm bore. Can the checklist support release to D?",
    "explain": "The measured bore exceeds the new upper limit by 0.02 mm. Matching nominal geometry cannot validate a checklist that missed an annotation change. Update the checklist against D and reassess affected records."
  },
  {
    "week": "13",
    "book": "shigley",
    "section": "20–5",
    "page": 1001,
    "end": 1001,
    "viewer": 1022,
    "focus": "Inspect what the indicator measures during a rotation and what stays fixed when it moves to a second axial station.",
    "ask": "A cylindrical shaft surface has a total radial runout limit of 0.05 mm. An ideal indicator reads 0.00 to 0.02 mm during a full rotation at one station and 0.06 to 0.07 mm at another. Both scans use one zero and the specified datum axis. Do those readings suffice for rejection?",
    "explain": "The readings already span 0.07 mm across the surface, so the limit fails. Rezeroing at each station would hide that difference. Two stations can reveal a violation even though they could never certify the entire surface."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "20–7",
    "page": 1004,
    "end": 1005,
    "viewer": 1025,
    "focus": "When two locations refer to the same stop, separate motion of that reference from relative motion of the features it locates.",
    "ask": "A camera projects a 12 mm diameter circular beam through a 14 mm diameter port. In the port plane the centers have equal heights and lie 40.60 and 40.00 mm from the same stop, respectively. The only uncertainty is a shared horizontal shift of that stop by up to 1.2 mm. Is the beam guaranteed clear?",
    "explain": "The stop moves both centers by the same amount. Their separation remains 0.60 mm, below the available radial margin of (14 − 12)/2 = 1.00 mm. The worst edge gap is 0.40 mm. An independent motion of the port relative to the stop would require a separate allowance."
  }
] satisfies ReadingCheck[]
