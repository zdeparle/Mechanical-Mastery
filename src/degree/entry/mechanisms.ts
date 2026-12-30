import figuresE1 from '../figures/returns/mechanisms/E1'
import figuresE2 from '../figures/returns/mechanisms/E2'
import figuresE3 from '../figures/returns/mechanisms/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Check whether a pair of links can close',
    repair: {
      title: 'Compare joint distance with the extreme reaches',
      why: 'The position constraints from Dynamics apply before any velocity calculation. A linkage must first fit between its fixed pivots.',
      url: '/courses/dynamics/01',
      steps: [
        text('Two rigid links of 70 and 40 mm meet at a free pin. Their remote ends can be 110 mm apart when extended and 30 mm apart when folded back.'),
        text('A spacing strictly between those extremes allows two mirror positions of the free pin in a plane if there are no stops or interference.'),
        text('At either extreme the pin lies on the pivot line. A change that lengthens one link can also increase the minimum reach.')
      ]
    },
    checks: [
      decide('A planar chain has two rigid links 55 and 35 mm long and one free pin between them. With freely rotating joints and no interference, which fixed-pivot spacing gives exactly one possible location of the free pin?',
        [['20 mm', 'The links are fully folded and the two circles touch internally.'],
         ['60 mm', 'Two distinct mirror positions satisfy the length constraints.'],
         ['95 mm', 'The fully extended links reach only 90 mm.']],
        0, 'The two circles centered at the fixed pivots can cross, touch or miss one another.',
        [text('The extreme spacings are 55 − 35 = 20 mm and 55 + 35 = 90 mm.'),text('Only 20 mm among the candidates is an extreme. The free pin is then collinear with the pivots.')],
        'At 20 mm separation, the distance along the pivot line from the first pivot to the free pin is 55 mm, leaving 35 mm to the second pivot.'),
      {...numerical("A 95 mm link and a 62 mm link join two adjustable mounting pivots through one free pin. The pivots are initially 40 mm apart. Ignoring interference, by how much does the pivot spacing decrease when the linkage reaches its fully folded pose?",
        "Available approach", "mm", 7, 0,
        "Compute the smallest permitted separation, then compare it with the current one.", [
          text("The folded spacing is the difference of the lengths, 95 − 62 = 33 mm."),
          text("The remaining approach is 40 − 33 = 7 mm."),
        ],
        "Another 1 mm of approach beyond that would require the 95 mm link to span more than 62 + 32 mm.",
        [[33, "33 mm is the final separation. The requested value is the change in separation."], [117, "117 mm is the motion available toward full extension."]]),context:"length limit",
        limitFeedback:{
          below:"Subtract this approach from the initial spacing. The pivots are still farther apart than at the fully folded pose.",
          above:"This would take the spacing below the link-length difference. Check the last pose where the two pin circles can still touch.",
        }}
    ]
  },
  {
    drawings:figuresE2,
    skill: "Check a tie driven through a fixed stroke",
    repair: {
      title: "Distinguish imposed motion from imposed force",
      why: "Materials gives the modulus and permissible stress different jobs. A mechanism can prescribe a tie’s motion and leave the force to be determined.",
      url: "/courses/materials/01",
      steps: [
        text("A 500 mm tie extends 0.10 mm. Its modulus is 100 GPa. Under linear axial elasticity the strain is 0.0002 and the stress is 20 MPa."),
        text("A 30 mm² section then carries 600 N. Replacing it with 60 mm² doubles the force required for the same travel and leaves stress at 20 MPa."),
        text("Under a fixed 600 N force the larger section would instead see just 10 MPa. Identify what the linkage actually controls before using the material data.")
      ]
    },
    checks: [
      numerical("Two straight tie links run perpendicular to the same pair of parallel rigid plates. Both start unstressed at 400 mm length. One has area 20 mm² and modulus 70 GPa, the other 12 mm² and 180 GPa. The plates move apart by 0.20 mm without tilting. Assuming uniform linear elastic tension, what total force do the links exert on one plate in magnitude?",
        "Combined tension", "N", 1780, 0.01,
        "The plate travel sets a common strain. Work out the stress and then the force in each link.", [
          text("Each strain is 0.20/400 = 0.0005. The moduli are 70,000 and 180,000 MPa. The stresses are therefore 35 and 90 MPa."),
          text("The two forces on the same plate point the same way. Their sum is 35 × 20 + 90 × 12 = 1780 N, since 1 MPa = 1 N/mm²."),
        ],
        "The two axial stiffnesses add to 3500 + 5400 = 8900 N/mm. Multiplying by the imposed travel recovers the force.",
        [[700, "The first link supplies this force by itself. The same extension also loads the second link."], [2000, "Using the simple mean modulus for the full area gives this value. The stiffer material occupies a smaller share of that area."]]),
      decide("A linkage imposes a 0.18 mm extension on a single 300 mm tie. Compare two uniform elastic candidates. X has modulus 80 GPa and permissible tensile stress 45 MPa. Y has modulus 120 GPa and permissible stress 80 MPa. Check nominal axial stress alone. Which ties meet their limits?", [
          ["Only X meets its limit.", "X develops less stress, but its allowable stress is lower still. Compare each material to its own limit."],
          ["Only Y meets its limit.", "At the same strain Y develops more stress, yet it is the only one with positive stress margin."],
          ["Both can pass with larger areas.", "The imposed extension determines strain. Changing area changes the reaction force but leaves nominal stress unchanged."],
        ], 1, "Decide whether this mechanism prescribes the force or the strain. Convert each modulus to MPa.", [
          text("The common strain is 0.18/300 = 0.0006. In X the stress is 80,000 × 0.0006 = 48 MPa, above its 45 MPa limit."),
          text("In Y the stress is 120,000 × 0.0006 = 72 MPa, below its 80 MPa limit. Only Y satisfies the stated criterion."),
        ],
        "The permissible extensions are 0.16875 mm for X and 0.20 mm for Y. The imposed travel lies between them.")
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Track torque through a stepped load path',
    repair: {
      title: 'Cut a shaft between torque inputs and outputs',
      why: 'The torsion calculation in Mechanics of Materials requires the torque crossing each section. Several driven components can share one shaft without carrying equal torques.',
      url: '/courses/solids/05',
      steps: [
        text('A motor supplies 90 N·m to a shaft at constant speed. Two pulleys in sequence remove 35 and 55 N·m. Ignore drag.'),
        text('A cut before both pulleys transmits 90 N·m. A cut between them transmits 55 N·m because the first pulley has taken 35 N·m.'),
        text('A cut beyond both pulleys transmits zero torque if that end is free.')
      ]
    },
    checks: [
      decide('Two coaxial torques of equal magnitude and opposite sign act at opposite ends of a stationary uniform shaft. No other torques act. What is the internal torque magnitude between them?',
        [['Zero at every section', 'The external sum is zero for the whole shaft. An isolated end still needs a balancing torque.'],
         ['Twice one applied magnitude', 'Each isolated end carries just one applied torque.'],
         ['One applied magnitude', 'A cut must balance the torque on either retained end.']],
        2, 'Cut through the shaft and keep just the left portion.',
        [text('Only one external end torque acts on the retained piece.'),text('Static equilibrium requires an equal and opposite torque across the cut.')],
        'The internal torques on the two faces cancel on reassembly, leaving the original pair of external torques.'),
      numerical('A motor at the left end delivers 160 N·m to a shaft turning at steady speed. Three successive outputs remove 45, 35 and 80 N·m. Ignore other torques. What torque magnitude crosses a cut between the first two outputs?',
        'Transmitted torque', 'N·m', 115, 0.01, 'Compare the torque entering the first output with the torque it removes.',
        [text('The motor supplies 160 N·m before any output. The first removes 45 N·m.'),text('The next segment must carry 160 − 45 = 115 N·m.')],
        'A cut viewed from the other end gives 35 + 80 = 115 N·m.',
        [[80, '80 N·m is the torque left after two outputs.'], [160, '160 N·m reaches the first output before it draws torque.']])
    ]
  }
] satisfies Entry[]
