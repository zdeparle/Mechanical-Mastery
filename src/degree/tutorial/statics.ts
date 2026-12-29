import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'If you increase only the pull in the horizontal cable, how does the resultant move in a force plot?',
      options: [
        {text: 'It climbs along the diagonal', feedback: 'Only the diagonal cable changes the vertical component.'},
        {text: 'It moves right at constant height', feedback: 'The extra pull has positive x component and zero y component.'},
        {text: 'It turns toward vertical at constant length', feedback: 'Adding a rightward force to these pulls increases the horizontal component and generally changes the magnitude.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For a vertical demand of 400 N, which horizontal demand marks the boundary where the rightward cable is just slack?',
      options: [
        {text: '300 N', feedback: 'At zero horizontal cable tension, x/y must equal the diagonal’s ratio 3/4.'},
        {text: '150 N', feedback: 'That demand lies below the horizontal contribution already implied by the diagonal.'},
        {text: '500 N', feedback: 'This is the diagonal tension’s magnitude. Only a fraction of it acts horizontally.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 2, after: 1,
    start: {
      prompt: 'The first two anchors are mirror images. What breaks the symmetry of their required tensions?',
      options: [
        {text: 'The downward external force', feedback: 'The two mirrored cables have identical upward components per newton.'},
        {text: 'The external force in negative y', feedback: 'The third cable can supply y force without any x contribution.'},
        {text: 'The external force in positive x', feedback: 'Equal pulls on the mirrored cables cancel horizontally and could not oppose that load.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If just the external x component reverses, what changes?',
      options: [
        {text: 'A and B exchange values while C stays fixed', feedback: 'Their sum still handles the same vertical demand. Their difference must change sign.'},
        {text: 'C reverses its direction of pull', feedback: 'Its positive y component is still required and its x component remains zero.'},
        {text: 'A and B both increase by equal amounts', feedback: 'That would add vertical force without changing the net x force.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Which change leaves both components of the resultant unchanged but can move its line of action?',
      options: [
        {text: 'Reverse the applied couple', feedback: 'A pure couple changes the moment balance without adding any force.'},
        {text: 'Slide the rightward load along y = 0.300 m', feedback: 'Sliding along its own line preserves the moment and the force.'},
        {text: 'Reverse the downward load', feedback: 'That would reverse the vertical component of the resultant.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'To check the same moment at a crossing 0.300 m above the baseline, how should the crossing x coordinate change?',
      options: [
        {text: 'Move right by 0.125 m', feedback: 'The horizontal force now adds a clockwise moment. A larger x would add still more.'},
        {text: 'Keep x fixed', feedback: 'Changing the crossing height changes the horizontal component’s moment about the origin.'},
        {text: 'Move left by 0.125 m', feedback: 'The added clockwise 150 N·m calls for 150 N·m less from the downward component.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 1, after: 2,
    start: {
      prompt: 'Why does the roller’s horizontal reaction make no contribution to moment about A?',
      options: [
        {text: 'Every roller force passes through the pin', feedback: 'Only the horizontal component does so for this level bar.'},
        {text: 'Its line of action coincides with the bar through A', feedback: 'The perpendicular distance to A is zero for that component.'},
        {text: 'The roller is frictionless, so its horizontal component is zero', feedback: 'The given reaction direction is inclined and has a nonzero horizontal component.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A second roller design pushes along (−0.8, 0.6) instead. Keep the load and lever arms. What must stay fixed?',
      options: [
        {text: 'The magnitude of the roller reaction', feedback: 'The smaller upward fraction needs a larger total reaction.'},
        {text: 'The horizontal pin reaction', feedback: 'The horizontal part of the new roller reaction changes, so the pin must balance a different horizontal force.'},
        {text: 'The vertical roller reaction', feedback: 'The required counterclockwise moment is unchanged and the vertical component still has a 2 m arm.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 1, after: 1,
    start: {
      prompt: 'Why is the locator needed in addition to radial support at B?',
      options: [
        {text: 'Only the locator can oppose the axial load', feedback: 'The −100 N component acts along x, which the floating bearing leaves free.'},
        {text: 'Only the locator can resist a torsional couple', feedback: 'Neither ideal bearing transmits a couple. An applied shaft torque would require another reaction.'},
        {text: 'Only the locator can oppose a vertical force', feedback: 'B also has a vertical reaction component.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Increase the axial load magnitude by 50 N along the centerline. Which predicted reaction changes?',
      options: [
        {text: 'The transverse reaction at B gains a component', feedback: 'Changing a centerline axial force adds no moment about A to modify B’s transverse balance.'},
        {text: 'The locator reaction increases by 50 N in +x', feedback: 'The applied load becomes more negative along x. Only the axial balance changes.'},
        {text: 'Both bearings share the extra 50 N equally', feedback: 'The floating bearing has no modeled axial restraint.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'Before calculating a location, which bound follows from treating the load as a uniform base plus a rising triangle?',
      options: [
        {text: 'Left of 1.50 m', feedback: 'The extra load is concentrated toward the right and pulls the mean location rightward.'},
        {text: 'Exactly 2.00 m', feedback: 'That locates a rising triangle alone. There is also a nonzero uniform base.'},
        {text: 'Between 1.50 and 2.00 m', feedback: 'The two positive resultants act at midspan and two thirds of the span, so the combined location falls between them.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Now reverse the loading left to right. How can you obtain its first moment about the left end using W and Q?',
      options: [
        {text: 'Negate Q', feedback: 'The force still acts downward at a positive distance from the left end.'},
        {text: 'Use 3W − Q, with length in meters', feedback: 'Each original distance x becomes 3 − x. Summing those new lever arms gives the reflected first moment.'},
        {text: 'Keep Q because the total force is unchanged', feedback: 'The total determines vertical balance. Redistributing the load changes its first moment.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 2, after: 2,
    start: {
      prompt: 'Use a weightless pin-jointed truss with a 6 m base, a 4 m rise and end supports consisting of a pin and a vertical roller. Which isolated joint lets you determine the post force without a roof angle or a support reaction?',
      options: [
        {text: 'The tie midpoint', feedback: 'At this joint the two other member forces lie along the same horizontal line.'},
        {text: 'The peak', feedback: 'Here both roof slopes can contribute vertically alongside the post.'},
        {text: 'One end support', feedback: 'The post does not meet the end joint and its force does not appear there directly.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Which check on the 12 kN downward peak demand is independent of the member calculations?',
      options: [
        {text: 'The vertical supports together carry 14 kN', feedback: 'This counts the 2 kN transfer through the post in addition to the external load that caused it.'},
        {text: 'Each end supports 6 kN upward', feedback: 'The two external vertical loads lie at midspan. With pin and vertical roller at the ends, whole-truss moments split their sum equally.'},
        {text: 'The supports together carry 10 kN', feedback: 'The extra 2 kN is external at the tie midpoint, even though the post transfers it internally.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'Both applied forces on the lever point down. How can they balance in moment about O?',
      options: [
        {text: 'The pin must provide an opposing couple', feedback: 'An ideal pivot supplies a force through O and no resisting couple.'},
        {text: 'The contact force points up on the lever', feedback: 'The upward contact force is the one the lever exerts on the workpiece.'},
        {text: 'Their signed horizontal moment arms are opposite', feedback: 'A downward pull to the left of O turns the lever the other way from a downward pull to its right.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Which forces belong on the same free-body diagram to find the pin force?',
      options: [
        {text: 'The downward hand force and the downward workpiece reaction', feedback: 'Both act on the lever, so both must be supported by its pivot.'},
        {text: 'The downward hand force and the upward jaw force on the part', feedback: 'These forces act on different bodies. The jaw force on the part belongs on the part’s diagram.'},
        {text: 'The jaw force and its equal opposite reaction', feedback: 'The pair acts across an interface. Showing both on the lever would cancel a real applied force.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 2, after: 1,
    start: {
      prompt: 'Which edit preserves both the force and its moment about the rod section?',
      options: [
        {text: 'Move the force down to the axis without a couple', feedback: 'That removes the original vertical offset and its bending effect.'},
        {text: 'Slide the force horizontally at the same height', feedback: 'This keeps its line of action and perpendicular distance to the rod axis.'},
        {text: 'Move it to 60 mm below the axis', feedback: 'This reverses the moment even though the force is unchanged.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keep the tab side. Which physical couple must the cut exert on that piece? Use positive sagging M drawn clockwise on this cut face.',
      options: [
        {text: '24 N·m clockwise, so M is positive', feedback: 'A clockwise cut couple would reinforce the applied clockwise moment.'},
        {text: '24 N·m counterclockwise, so M is positive', feedback: 'The direction balances, but positive M on this retained piece points clockwise.'},
        {text: '24 N·m counterclockwise, so M is negative', feedback: 'Equilibrium sets the physical direction. The chosen cut convention then sets its algebraic sign.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 1, after: 1,
    start: {
      prompt: 'Which use of the uniform load’s full-span resultant is valid here?',
      options: [
        {text: 'Replace the whole distribution by a point force for every section cut', feedback: 'A cut through the load sees only the portion on the retained side.'},
        {text: 'Place the full resultant at the existing point load', feedback: 'That loses the original uniform load’s first moment.'},
        {text: 'Use its midspan resultant to find support reactions', feedback: 'For the entire beam the force and first moment are preserved.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The shear is positive just before the load. Which observation would let you identify a peak there without solving a smooth V = 0 equation?',
      options: [
        {text: 'The shear remains positive across the load', feedback: 'With positive shear on both sides the moment keeps increasing.'},
        {text: 'The shear jumps from positive to negative and no point couple acts', feedback: 'The bending moment is continuous while its slope changes from rising to falling.'},
        {text: 'The moment drops by the numerical value of the point force', feedback: 'A point force jumps the shear. A jump in bending moment requires a couple.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'The wall is smooth. Which reaction must therefore be carried entirely by the floor?',
      options: [
        {text: 'The horizontal force normal to the wall', feedback: 'The wall still pushes horizontally, and floor friction balances that push.'},
        {text: 'The upward support of the weight', feedback: 'The vertical direction is tangent to the wall and receives no friction there.'},
        {text: 'The moment about the foot', feedback: 'An ideal point contact at the foot supplies no couple. The wall force balances the weight moment.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For the same geometry in static equilibrium, suppose the actual floor coefficient is larger than the minimum. How does the required friction change?',
      options: [
        {text: 'It stays at 90 N', feedback: 'The wall force is fixed by moments and horizontal balance still requires the same floor friction.'},
        {text: 'It rises to the new limiting friction', feedback: 'A larger coefficient raises the available maximum. Static friction only supplies what balance demands.'},
        {text: 'It falls because the foot grips better', feedback: 'The needed horizontal reaction follows from the loads and geometry, which did not change.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Imagine unwrapping one turn of the thread at the mean radius. What forms the horizontal run of the equivalent ramp?',
      options: [
        {text: 'The circumference at 10.0 mm radius', feedback: 'One turn travels a complete circle around the axis while rising by one lead.'},
        {text: 'The 20.0 mm mean diameter', feedback: 'The run follows the path around the screw rather than crossing its axis.'},
        {text: 'The 4.00 mm lead', feedback: 'That is the axial rise of the unwrapped thread.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Under this ideal thread model, how would doubling only the lead affect self-locking?',
      options: [
        {text: 'It must disappear because the lead angle doubles exactly', feedback: 'The tangent doubles, and it must still be compared with the friction coefficient.'},
        {text: 'It becomes stronger because the load travels farther per turn', feedback: 'A steeper ramp makes gravity more effective at driving reverse motion.'},
        {text: 'It remains, with a smaller margin', feedback: 'The new slope 8/(20π) is about 0.127, still below 0.150.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 2, after: 2,
    start: {
      prompt: 'Suppose the square opening is reflected across the y-axis. Which property about the original axes must stay unchanged?',
      options: [
        {text: 'The first moment of remaining area about y', feedback: 'Mirroring reverses the horizontal centroid offset.'},
        {text: 'The signed product ∫xy dA', feedback: 'Changing x to −x reverses the sign of the integrand.'},
        {text: 'The second moment ∫y² dA', feedback: 'No area element changes its distance from the x-axis under this reflection.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Use Iₓᵧ = ∫xy dA. How can subtracting an opening increase Iₓᵧ?',
      options: [
        {text: 'Every cutout shifts the centroid, so the product increases', feedback: 'The sign depends on which quadrants lose area and the axes are fixed.'},
        {text: 'The opening lies entirely at positive x and negative y', feedback: 'Every removed contribution is negative. Removing it increases the signed integral.'},
        {text: 'The product must grow whenever Iₓ shrinks', feedback: 'One moment is signed and the other uses squared distance. There is no such inverse relation.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 2,
    start: {
      prompt: 'At the exact upright position, what makes a torque-balance test alone inconclusive?',
      options: [
        {text: 'Both gravity and spring torques vanish there for either stiffness', feedback: 'Equilibrium at the point says nothing about the direction of the torque after a small disturbance.'},
        {text: 'The relaxed spring produces a finite torque that cancels weight', feedback: 'The spring has zero twist and the weight passes through the pivot.'},
        {text: 'The gravitational torque cannot be found without the spring stiffness', feedback: 'The weight and its perpendicular lever set the gravitational torque independently.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'What if the spring stiffness is exactly 19.60 N·m per radian? Use cos θ = 1 − θ²/2 + θ⁴/24 + higher powers.',
      options: [
        {text: 'Upright is neutral for every small angle', feedback: 'The quadratic coefficient vanishes, but the potential still changes at higher order.'},
        {text: 'Upright is a shallow local minimum', feedback: 'The first surviving term in the energy change is +mgLθ⁴/24, positive on either side.'},
        {text: 'Upright is a local maximum', feedback: 'That would need a negative leading term after the cancellation. The quartic term is positive.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
