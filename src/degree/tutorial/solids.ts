import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 2,
    start: {
      prompt: 'On the transverse load-carrying section through the hole center, which area has been removed? The hole axis is normal to the broad face.',
      options: [
        {text: 'A circle of radius 5 mm', feedback: 'That is the opening seen from above. The stress section cuts through the plate thickness.'},
        {text: 'A rectangle 40 mm wide and 10 mm long', feedback: 'This uses the whole strip width and disregards the thickness of the material carrying the load.'},
        {text: 'A rectangle 10 mm wide and 6 mm thick', feedback: 'The section normal to the tensile force intersects the bore across a diameter through the thickness.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A report defines a peak-to-gross stress ratio of 2.0 for the same geometry and loading. What peak-to-net ratio would predict that identical peak?',
      options: [
        {text: '1.5', feedback: 'The implied peak is 100 MPa. Dividing by the larger net average gives a smaller multiplier.'},
        {text: '2.0', feedback: 'The same peak divided by two different reference stresses cannot give the same multiplier.'},
        {text: 'About 2.67', feedback: 'That scales in the wrong direction. A larger nominal stress requires a smaller ratio for a fixed peak.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 2, after: 1,
    start: {
      prompt: 'A short horizontal line in the original sheet points along +x. How does its direction change to first order?',
      options: [
        {text: 'It tilts counterclockwise by 0.002 rad', feedback: 'That gradient describes how horizontal displacement changes with y along a vertical line.'},
        {text: 'It tilts clockwise by 0.001 rad', feedback: 'The right endpoint moves downward relative to the left by 0.001 times their separation.'},
        {text: 'It keeps its direction since its axial strain is zero', feedback: 'A segment can rotate without changing length to first order.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Change only v to −0.002x. Which local motion remains to first order?',
      options: [
        {text: 'Pure engineering shear of 0.004 rad', feedback: 'The cross derivatives now cancel in the shear measure. Their difference measures rotation.'},
        {text: 'An undeformed and unrotated patch', feedback: 'The patch keeps its shape to first order, but its original lines still change their orientation.'},
        {text: 'A rigid clockwise rotation', feedback: 'The horizontal and vertical lines both turn clockwise by 0.002 rad, preserving the included angle.'},
      ],
      correct: 2,
    },
  },
  {
    week: '03', example: 1, after: 1,
    start: {
      prompt: 'In small-strain elasticity, how does doubling only the area of this uniform rod affect its top stress?',
      options: [
        {text: 'It stays the same', feedback: 'The supported weight and the load-bearing area both double.'},
        {text: 'It halves', feedback: 'That would hold for a prescribed hanging weight independent of the rod area.'},
        {text: 'It doubles', feedback: 'The weight doubles, but that extra force is shared by twice the section.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Why would applying the top tension uniformly over the whole length overpredict elongation?',
      options: [
        {text: 'The modulus drops toward the free end', feedback: 'The exercise specifies a common modulus. The position dependence comes from supported weight.'},
        {text: 'The average tension is half the top value', feedback: 'The tension rises linearly from zero to its top value, so the mean strain has the same half factor.'},
        {text: 'Only the top half of the rod stretches', feedback: 'Every interior section supports some weight. The lower half contributes less, but its contribution is positive.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'Assume the rigid plates remain parallel and are free to translate. Where should the common extension fall?',
      options: [
        {text: 'Below both free expansions', feedback: 'Both bars would then be in compression and their forces could not sum to zero.'},
        {text: 'Above both free expansions', feedback: 'Both would be in tension, requiring an external axial reaction.'},
        {text: 'Strictly between the two free expansions', feedback: 'The longer free expansion must be restrained while the shorter one is pulled farther.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose both free expansions increase by 0.10 mm with the stiffnesses unchanged. What changes in the force balance?',
      options: [
        {text: 'The common extension increases by 0.10 mm and both forces stay fixed', feedback: 'Each elastic extension is the common extension minus its own free expansion. The added shift cancels.'},
        {text: 'Both forces increase in proportion to stiffness', feedback: 'That would require fixing the plates against the added expansion.'},
        {text: 'The common extension stays fixed because the net external force is zero', feedback: 'Zero resultant permits motion. A fixed extension would give an unbalanced change in force.'},
      ],
      correct: 0,
    },
  },
  {
    week: '05', example: 1, after: 2,
    start: {
      prompt: 'At constant positive speed with no losses, how do the signs of the external station torques compare?',
      options: [
        {text: 'All three are positive because all stations rotate forward', feedback: 'The sign of angular velocity alone cannot tell whether a station adds or removes power.'},
        {text: 'The motor torque is positive and the takeoff torques are negative', feedback: 'Power into the shaft is torque times the common positive angular speed.'},
        {text: 'The last takeoff has zero torque because the shaft is steady', feedback: 'Steady rotation requires zero net torque, leaving room for nonzero station torques.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Double the torsional stiffness of only the second span. With the same speed and powers, what happens to the relative rotation?',
      options: [
        {text: 'The lag decreases by about 0.0167 rad', feedback: 'The second span’s contribution falls from about 100/3000 rad to 100/6000 rad. The first is unchanged.'},
        {text: 'The entire lag halves', feedback: 'The first span contributes a larger share and keeps its original stiffness.'},
        {text: 'The internal torques redistribute until both twists match', feedback: 'Station powers fix the torques in this series arrangement. Equal twist is not a required constraint.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'Use positive sagging bending. Why is the smaller compressive stress limit alone insufficient to identify the controlling face?',
      options: [
        {text: 'The stresses also scale with distance from the neutral axis', feedback: 'A face farther away sees greater stress magnitude for the same moment, even if its allowable stress is larger.'},
        {text: 'Compression and tension must have equal peak magnitudes', feedback: 'The resultant forces balance in pure bending. Unequal distances can still give unequal extreme stresses.'},
        {text: 'The channel’s neutral axis must lie halfway between its faces', feedback: 'Left-right symmetry fixes a vertical symmetry line. It does not put the horizontal centroidal axis at half the depth.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If you actually applied the top-face limit of 720000 N·mm, what would happen at the bottom?',
      options: [
        {text: 'The bottom would see 60 MPa in tension', feedback: 'That uses the top distance to estimate the opposite-face stress.'},
        {text: 'The bottom would see about 25.7 MPa in tension', feedback: 'This reverses the lever ratio. The bottom is farther from the neutral axis.'},
        {text: 'The bottom would see 140 MPa in tension', feedback: 'The bottom-to-top distance ratio is 35/15, so the nominal tensile limit would already be exceeded.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'What does the area under a shear-flow versus position curve represent over this seam interval?',
      options: [
        {text: 'An average stress in the connectors', feedback: 'Force per length times length gives force. A bearing or shear area would be needed to infer stress.'},
        {text: 'The force transferred across the seam', feedback: 'Each short length dx transfers q dx, so the contributions add along the joint.'},
        {text: 'A bending moment about the first connector', feedback: 'A moment would require an extra lever-arm factor inside the integral.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A stiffness mismatch sends 60% of the transfer to one row and 40% to the other. With one connector in each row, what must the more heavily loaded connector carry?',
      options: [
        {text: '1600 N', feedback: 'That assumes the equal sharing that the new condition replaces.'},
        {text: '2080 N', feedback: 'This would use the maximum flow everywhere followed by equal sharing, changing two assumptions.'},
        {text: '1920 N', feedback: 'The total is still 3200 N. The more heavily loaded connector now takes 0.60 of that total.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 2, after: 1,
    start: {
      prompt: 'Imagine two equal short slices with the same EI at x = 0.25 m and 0.75 m from the clamp. Which sees the greater curvature magnitude?',
      options: [
        {text: 'The slice nearer the tip, because its displacement is larger', feedback: 'Curvature depends on moment and stiffness, not on displacement alone.'},
        {text: 'Both equally, because the shear force is constant', feedback: 'Constant shear gives a linearly varying moment under a tip load.'},
        {text: 'The slice nearer the clamp, because its moment arm is longer', feedback: 'The load arm is 0.75 m there and only 0.25 m at the other slice.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Return to the given stepped stiffness. Compare those two equal short slices to first order in slice length. What is the ratio of their tip-displacement contributions, nearer clamp divided by nearer tip?',
      options: [
        {text: '0.75', feedback: 'This accounts for the moment ratio and stiffness change but omits the rotation-to-tip lever.'},
        {text: '2.25', feedback: 'The clamp-side slice gets a factor of three from moment and three from the tip lever, divided by its fourfold stiffness.'},
        {text: '9', feedback: 'That would follow for equal EI. The real clamp-side slice is stiffer.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 1, after: 1,
    start: {
      prompt: 'The desired displacement is inside the cantilever. Where and how should a virtual force act to measure it?',
      options: [
        {text: 'Downward at x = a', feedback: 'Its virtual work pairs directly with the requested downward translation.'},
        {text: 'Downward at the free end', feedback: 'That would measure the translation at the tip.'},
        {text: 'As a couple at x = a', feedback: 'A virtual couple selects rotation at that section.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If only the beam beyond a becomes stiffer while the same tip force remains, what happens to the displacement at a in this linear bending model?',
      options: [
        {text: 'It falls because the full beam now stores less bending energy', feedback: 'The total energy can change without changing this particular displacement.'},
        {text: 'It stays fixed', feedback: 'The real moments on the clamp side are unchanged, and the virtual moment vanishes beyond a.'},
        {text: 'It rises because the stiff portion passes a larger force to the clamp', feedback: 'The prescribed force and its lever arm already determine the clamp-side moment.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'What check on a pair of candidate in-plane principal stresses is independent of shear magnitude?',
      options: [
        {text: 'Their product must be −500 MPa²', feedback: 'The determinant also contains the negative square of the shear stress.'},
        {text: 'Their difference must be 60 MPa', feedback: 'Nonzero shear increases the separation compared with the difference of the original normal stresses.'},
        {text: 'Their sum must be 40 MPa', feedback: 'Rotation preserves the trace of the in-plane stress matrix.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For a normal n = (nₓ, nᵧ), use the first component of σn = 70n. Which slope selects the larger principal stress?',
      options: [
        {text: 'nᵧ/nₓ = 2', feedback: 'The equation −10nₓ + 40nᵧ = 70nₓ gives components with matching signs and twice as much y.'},
        {text: 'nᵧ/nₓ = −1/2', feedback: 'That perpendicular direction belongs to the smaller principal value.'},
        {text: 'nᵧ/nₓ = −4/3', feedback: 'This is the ratio in a doubled-angle tangent calculation. It is not the physical direction slope.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'In the small-strain model, what do the two zero readings along the coordinate axes leave unresolved?',
      options: [
        {text: 'A uniform expansion in both directions', feedback: 'A uniform in-plane expansion would appear directly in both readings.'},
        {text: 'A change in the right angle between the two directions', feedback: 'A shear deformation can leave both original line lengths unchanged to first order.'},
        {text: 'A positive axial strain along x canceled by compression along y', feedback: 'Separate grids measure their own projections, so one axial reading cannot cancel the other.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose a fourth grid lies perpendicular to the 45° grid. Which check predicts its reading without finding a principal angle?',
      options: [
        {text: 'The sum of perpendicular normal strains equals the original sum of zero', feedback: 'The trace is invariant, so the fourth grid must read −350 microstrain.'},
        {text: 'The two diagonal strains must both equal half the engineering shear', feedback: 'Their shear contributions have opposite signs in perpendicular directions.'},
        {text: 'Perpendicular grid readings must have zero product', feedback: 'Orthogonal directions can both stretch or contract. Perpendicularity constrains their sum here, not their product.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 2, after: 1,
    start: {
      prompt: 'Which free body isolates the load shared by the four ties?',
      options: [
        {text: 'One end closure with pressure on its projected disk', feedback: 'The pressure resultant normal to that disk must be balanced by the tie forces.'},
        {text: 'A longitudinal half-cylinder cut through its diameter', feedback: 'That split exposes the hoop force in the wall.'},
        {text: 'The complete closed assembly including both ends and all ties', feedback: 'The opposing pressure resultants cancel and the tie forces become internal.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If only two ties shared the same end thrust equally instead, what would the ideal model predict?',
      options: [
        {text: 'Half the force per tie with unchanged hoop stress', feedback: 'Fewer ties share an unchanged resultant, so each takes more.'},
        {text: 'The same force per tie with twice the hoop stress', feedback: 'The diametral split still sees the same pressure, radius and wall thickness.'},
        {text: 'Twice the force per tie with unchanged hoop stress', feedback: 'The end thrust and circumferential balance use separate free bodies. Only the division of the end thrust changes.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 1, after: 2,
    start: {
      prompt: 'To compare Tresca and von Mises for this pure shear, which reference state should calibrate both models?',
      options: [
        {text: 'A shear stress of 240 MPa', feedback: 'The supplied 240 MPa is a uniaxial stress at yield. Treating it as a shear threshold changes the calibration.'},
        {text: 'A hydrostatic pressure of 240 MPa', feedback: 'These criteria depend on stress differences. Hydrostatic pressure alone does not reach their yield surfaces.'},
        {text: 'A uniaxial tensile stress of 240 MPa', feedback: 'The measured tensile result provides the common reference for their different shear predictions.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose a design report is required to meet both ideal yield criteria. What is the largest pure shear at the boundary?',
      options: [
        {text: 'About 138.6 MPa', feedback: 'This is the von Mises threshold alone. The maximum stress difference would already exceed 240 MPa.'},
        {text: '120 MPa', feedback: 'The largest principal difference is twice the pure shear. At 120 MPa it reaches 240 MPa while the von Mises measure is lower.'},
        {text: '130 MPa', feedback: 'The current stress passes just one of the two required checks.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 2,
    start: {
      prompt: 'A displacement gauge was zeroed before applying force. What exactly did that operation remove?',
      options: [
        {text: 'The physical bow from the stress-free column', feedback: 'Changing the instrument reference does not straighten the member.'},
        {text: 'The initial offset from subsequent readings', feedback: 'The display now measures motion relative to the initially bowed shape.'},
        {text: 'The bending moment induced by compression', feedback: 'The reference affects reported displacement, without changing the load line or the section location.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Within the same first-mode model, halve the initial bow at fixed load and zero the gauge again. What happens?',
      options: [
        {text: 'Both the total offset and the indicated travel halve', feedback: 'The load ratio is unchanged, so the amplification stays fixed and both lengths scale with the initial bow.'},
        {text: 'The total offset halves but indicated travel stays fixed', feedback: 'The indicated change is the amplified offset minus the initial bow. Both terms halve.'},
        {text: 'The total offset remains fixed because the Euler load is unchanged', feedback: 'That load sets amplification at fixed compression. The original imperfection sets the length scale.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
