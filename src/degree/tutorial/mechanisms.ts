import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'If you temporarily remove the second ideal guide, what motion can you use as a test of whether the two guides are compatible?',
      options: [
        {text: 'Rotation about either end of the first guide.', feedback: 'An ideal planar prismatic joint fixes the orientation of the carriage. A rotation would violate the first guide alone.'},
        {text: 'Pure translation along the first guide.', feedback: 'The remaining guide fixes orientation and transverse position. Try that permitted translation against the geometry of the second guide.'},
        {text: 'Translation in any direction that preserves carriage orientation.', feedback: 'Parallel orientation is only one restriction. The first guide also fixes the transverse position.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The count is negative. How could you test whether adding the second guide actually removes an independent motion?',
      options: [
        {text: 'Count only the moving carriage and repeat the same formula.', feedback: 'Ground belongs in the link count. Dropping it changes the arithmetic without examining which restrictions are repeated.'},
        {text: 'Assign one constraint to each guide because each allows one motion.', feedback: 'A free planar body has three coordinates. Each guide alone removes two motions, and the removed motions may overlap.'},
        {text: 'Check whether the second guide adds independent constraint equations.', feedback: 'For perfectly matching guides, a translation along one satisfies the other. Their transverse and rotational restrictions coincide.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 1, after: 2,
    start: {
      prompt: 'What geometric test tells you whether these two rigid lengths can locate the moving pin in two different positions?',
      options: [
        {text: 'Check whether the center spacing is less than either radius.', feedback: 'Two circles can intersect even when neither center lies inside the other circle. Both radii contribute to the reach.'},
        {text: 'Check whether their center spacing equals the sum of the lengths.', feedback: 'Equality gives an external tangency, leaving just one collinear position.'},
        {text: 'Check whether the spacing lies strictly between the radius difference in magnitude and the radius sum.', feedback: 'These strict triangle inequalities leave room for a triangle on either side of the line through the two centers.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A coupler transmits a fixed tensile force along BA to the rocker at B. What does reflection from the upper assembly to the lower assembly do to its moment about D?',
      options: [
        {text: 'It preserves the magnitude and reverses the sense.', feedback: 'Reflection preserves the perpendicular distance to the line of force and flips the signed moment about the fixed pivot.'},
        {text: 'It preserves both magnitude and sense.', feedback: 'Force and lever arm are reflected together. Their cross product changes sign in the plane under reflection.'},
        {text: 'It reverses the sense and reduces the magnitude.', feedback: 'The force is unchanged in magnitude and the mirrored triangle has the same dimensions. No shorter lever arm is introduced.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Place the slider to the right of the crank, with +x to the right, +y up and the crank pin above the axis. What kind of axial rod force can balance the external load?',
      options: [
        {text: 'Tension, pulling the slider toward the pin.', feedback: 'The pin is to the left of the slider, so a tensile rod supplies the required leftward component. The frictionless guide offers no axial support.'},
        {text: 'Compression, pushing the slider away from the pin.', feedback: 'A push away from this pin would add a rightward component to the external force.'},
        {text: 'Zero rod force, since the guide maintains the path.', feedback: 'A frictionless straight guide acts normal to the path. It cannot oppose the specified rightward force.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose the rod length doubles at the same crank angle and load. How does the transverse guide force change in magnitude?',
      options: [
        {text: 'It stays fixed because the rod’s horizontal component stays at 400 N.', feedback: 'The same horizontal component can accompany a different vertical component when the rod inclination changes.'},
        {text: 'It falls to slightly less than half its original magnitude.', feedback: 'The vertical offset remains 30 mm, while the new horizontal projection is slightly more than twice the original projection.'},
        {text: 'It doubles because the longer rod increases the lever arm.', feedback: 'The slider sees a force along the rod. The longer rod lies closer to horizontal and demands less transverse restraint.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'The guide is frictionless. Which force component must cover both the spring resistance and the outward acceleration?',
      options: [
        {text: 'The guide reaction along the travel direction.', feedback: 'The guide exerts a force normal to its allowed motion. It supplies no drive along the path.'},
        {text: 'The cam normal projected onto the line of travel.', feedback: 'Only the axial share of the cam force opposes the spring and provides a net outward force to accelerate the follower.'},
        {text: 'The entire cam normal, applied along the line of travel.', feedback: 'The common normal is inclined. Treating its full magnitude as axial would leave its side component unaccounted for.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The pressure angle changes to 40° at the same follower acceleration and spring force. Which loads increase in magnitude?',
      options: [
        {text: 'Both the normal force and the side force.', feedback: 'The required axial component stays fixed. A smaller cosine demands a larger normal, and a larger tangent raises the side force.'},
        {text: 'Only the side force.', feedback: 'Increasing the angle at a fixed normal force would reduce the axial component. The normal must rise as well.'},
        {text: 'Only the normal force.', feedback: 'The larger normal also points farther across the guide, so its transverse projection grows.'},
      ],
      correct: 0,
    },
  },
  {
    week: '05', example: 1, after: 2,
    start: {
      prompt: 'An external spur mesh runs at standard centers. Which motion must agree at the pitch point, despite the different tooth counts?',
      options: [
        {text: 'Both shafts must rotate through equal angles per second.', feedback: 'Each tooth advances the same pitch distance, but the larger gear has more teeth per revolution. Its angle per tooth is smaller.'},
        {text: 'The shafts must turn in the same sense because their teeth touch.', feedback: 'Points on facing sides of two externally meshing gears need opposite angular senses to move together.'},
        {text: 'The tangential velocities of the two pitch circles must agree.', feedback: 'At their pitch point the reference circles roll together. Equal surface speeds link shaft rates to the two radii.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A second ideal pair has the same pitch radii, load torque and center distance but a larger standard pressure angle. What happens to the mesh loads?',
      options: [
        {text: 'The tangential force falls and the separating force stays fixed.', feedback: 'Output torque at a fixed radius still requires the same tangential component. The new force direction changes the radial component.'},
        {text: 'The tangential force stays fixed and the separating force increases.', feedback: 'The torque fixes the tangential component. Multiplying it by a larger pressure-angle tangent increases the radial load.'},
        {text: 'Both components stay fixed because transmitted power stays fixed.', feedback: 'A radial component contributes no moment about the shaft. It can change while the transmitted torque stays fixed.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 2, after: 2,
    start: {
      prompt: 'Assume steady motion. Why can you use only the sun and carrier to balance shaft power even though three members can exchange torque?',
      options: [
        {text: 'The ring has zero angular speed.', feedback: 'Power is the product of a member’s torque and angular velocity. The fixed ring can still contribute to torque equilibrium.'},
        {text: 'The ring is stationary, so its teeth carry no force.', feedback: 'A fixed gear can carry a tangential load through its teeth. The restraint prevents the resulting torque from moving it.'},
        {text: 'The ring and sun carry equal and opposite torques.', feedback: 'The rotating carrier supplies a third torque to the balance. Equality of just the sun and ring torques has no general basis.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The mount is instrumented to measure torque applied by the train to the mount. With the given positive sense, which value should it report?',
      options: [
        {text: '+15 N·m.', feedback: 'This is the restraining torque needed on the train to balance the motor and load. The instrument reports the torque on the other body.'},
        {text: '−20 N·m.', feedback: 'That is the carrier load on the train. The mount balances its combination with the motor torque.'},
        {text: '−15 N·m.', feedback: 'The motor and load sum to −15 N·m on the train. The mount supplies +15 N·m to it and receives the opposite torque.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 2, after: 2,
    start: {
      prompt: 'Assume the usual elastic line-contact model. Why should the effective radius be smaller than either individual radius for two external convex profiles?',
      options: [
        {text: 'The larger radius is divided by the smaller one.', feedback: 'A ratio of radii is dimensionless. The local gap still needs a dimensional curvature scale.'},
        {text: 'Both surfaces curve away from the common tangent, so their curvatures add.', feedback: 'Each profile contributes to the local opening of the gap. Summing the two positive inverse radii gives a smaller equivalent radius.'},
        {text: 'The two curvatures oppose and partly cancel.', feedback: 'A difference of curvatures can occur when a convex surface nests in a concave one. Here both surfaces open the gap.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The same total force is now spread evenly over twice the axial length, with unchanged profiles and material. How do the strip half-width and peak pressure scale?',
      options: [
        {text: 'Each becomes 1/√2 of the original.', feedback: 'Line load halves. The half-width follows its square root, and peak pressure is proportional to line load divided by half-width.'},
        {text: 'Half-width stays fixed and peak pressure halves.', feedback: 'The width is an elastic response to the load per unit length. It also changes when the load spreads farther along the contact.'},
        {text: 'Half-width halves and peak pressure stays fixed.', feedback: 'A linear relation between half-width and line load would give this result. The elastic relation involves a square root.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'If you increase the pretension at fixed transmitted torque under the constant-mean model, how does this affect the competing limits?',
      options: [
        {text: 'It helps both because the two span tensions become more equal in magnitude.', feedback: 'Their ratio moves toward unity, but the absolute tight-side tension increases. The upper force limit becomes harder to meet.'},
        {text: 'It hurts both because the pulley carries a larger transverse force.', feedback: 'Higher pretension raises transverse loading. It also makes the required ratio of tight to slack tension smaller.'},
        {text: 'It improves the slip margin while reducing the tight-side strength margin.', feedback: 'Fixed torque holds the tension difference constant. Adding equally to both spans lowers their ratio and raises the larger tension.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose wrap is reduced until the limiting tight-to-slack ratio is 2.0. Is the same torque still possible within the 380 N limit?',
      options: [
        {text: 'Yes, by setting both tensions equal to 380 N.', feedback: 'Equal tensions produce no torque. The required 200 N difference must remain.'},
        {text: 'No, even a 380 N tight span would need a ratio greater than 2.0.', feedback: 'The slack span then carries 180 N. The ratio 380/180 is already above two and only worsens at lower pretension.'},
        {text: 'Yes, by reducing the pretension until the slack span is nearly unloaded.', feedback: 'As slack tension approaches zero, a positive fixed tension difference makes the ratio grow without bound.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 1, after: 2,
    start: {
      prompt: 'Take the bearings as two force supports that can act in either vertical direction and supply no couples. Which observation determines the direction of the reaction at A before solving for its magnitude?',
      options: [
        {text: 'About B, an upward force at A would turn the shaft in the same sense as the overhung load.', feedback: 'A lies left of B and the pulley lies right. To oppose the load’s moment, the reaction at A must act downward.'},
        {text: 'The nearest bearing must take less than the whole load.', feedback: 'Overhang geometry permits one reaction larger than the applied load, balanced by an opposite reaction at the other bearing.'},
        {text: 'Both bearings must push upward because the only applied load points down.', feedback: 'Force balance alone permits many distributions. The moment about B also has to vanish.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'How could the internal bending moment at B be nonzero if bearing B itself supplies no couple?',
      options: [
        {text: 'The ideal bearing must actually resist rotation.', feedback: 'Rotation can remain free at a support while the continuous shaft transmits a bending moment through the section.'},
        {text: 'The negative reaction at A acts as a pure couple.', feedback: 'A single force has a moment about a chosen point, but it remains a force. The overhang alone provides a direct section check.'},
        {text: 'A cut just beyond B must balance the overhung pulley’s moment.', feedback: 'Isolate the short piece between B and the load. The cut transmits a moment even though the bearing applies no concentrated couple.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'Use the course model in which notch sensitivity q adjusts the alternating stress concentration, and local elastic peaks enter the yield screen. What would setting q to zero change at fixed geometry?',
      options: [
        {text: 'The local elastic peak would equal nominal stress.', feedback: 'The elastic geometry factor is unchanged. Sensitivity describes how fatigue responds to the notch.'},
        {text: 'The effective alternating factor would fall to one.', feedback: 'With zero sensitivity, none of the excess elastic concentration enters the fatigue amplitude. The separate elastic peak remains.'},
        {text: 'The steady local shear would disappear.', feedback: 'The applied torque and torsional geometry factor still determine steady shear. Adjusting bending sensitivity cannot remove them.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keep bending amplitude fixed and reverse the steady torque for an otherwise identical separate run. Under equivalent-stress screens based on squared shear, which result changes?',
      options: [
        {text: 'Neither screen changes.', feedback: 'Both use the same steady shear magnitude. Its sign reverses between runs while each run still has constant torque.'},
        {text: 'Only the fatigue screen changes because the shear is now compressive.', feedback: 'Reversing shear direction does not turn it into compressive normal stress. The equivalent mean term uses its magnitude here.'},
        {text: 'Only the yield screen changes because the peak shear reverses.', feedback: 'The squared shear contribution is invariant to sign. With fixed bending the peak equivalent stress stays the same.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'Imagine removing all geometric clearance while keeping the output locked and the stiffness finite. What would a switch between the two specified torques still require?',
      options: [
        {text: 'No input travel, since the flanks touch.', feedback: 'Contact removes free travel. The engaged coupling still twists when it carries torque.'},
        {text: 'Travel equal to the elastic deflection at +12 N·m.', feedback: 'This reaches zero torque. Building the opposite torque requires a second elastic displacement.'},
        {text: 'Travel through the difference of the two signed elastic deflections.', feedback: 'The two loaded states lie on opposite sides of zero twist. Moving between them spans the sum of their magnitudes.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'With the original clearance, a second test starts at +12 N·m but ends at −6 N·m. What part of the travel changes?',
      options: [
        {text: 'The geometric free play halves.', feedback: 'Once the direction changes, the input must cross the full gap to reach the opposite flank. Torque magnitude does not set the clearance.'},
        {text: 'The final elastic movement halves.', feedback: 'The initial load and the opposite contact position are unchanged. Only the final engaged torque has half the magnitude.'},
        {text: 'Both elastic movements halve.', feedback: 'The initially stored twist still corresponds to +12 N·m. Only the opposite loading stage is shortened.'},
      ],
      correct: 1,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Assume both components are located at a common end, extend along the same axis and heat uniformly. Which comparison determines the sign of the travel at the far end?',
      options: [
        {text: 'Compare expansion coefficient times temperature rise for each member.', feedback: 'The product gives free thermal strain. Equal starting lengths let those strains determine which seat moves farther from the common end.'},
        {text: 'Compare expansion coefficients alone.', feedback: 'The coefficients describe response per kelvin. The two components experience different temperature changes.'},
        {text: 'Add the two growth magnitudes because they belong to separate parts.', feedback: 'Both far seats move in the same axial direction. Their separation changes by the difference in those movements.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Keep the shaft at its stated temperature rise. Roughly what housing temperature rise would make the two free seat movements coincide?',
      options: [
        {text: '15 K.', feedback: 'At 15 K the housing moves only 0.1725 mm. The shaft still advances farther from the locating end.'},
        {text: '40 K.', feedback: 'Equal temperature rises would cause the higher-coefficient housing to expand more than the shaft.'},
        {text: '20.9 K.', feedback: 'The housing needs a strain equal to the shaft’s 0.240/500. Divide this strain by 23 × 10⁻⁶ per kelvin to obtain the required rise.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'What permits the minute fractions in this duty record to serve as fractions of the total bearing revolutions?',
      options: [
        {text: 'Each interval occurs exactly once per hour.', feedback: 'Equal occurrence counts do not imply equal revolutions. Each duration and speed determine its turn count.'},
        {text: 'The rotational speed is constant across the load intervals.', feedback: 'Every minute then contributes the same number of turns. Weighting by minutes preserves the share of revolutions at each load.'},
        {text: 'The life exponent is the same in both intervals.', feedback: 'The exponent describes load sensitivity. It gives no information about how many turns occur in a given minute.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Now suppose the 3 kN interval runs at twice the original speed while the lower-load interval stays unchanged. Under the same per-revolution model, how much of the damage comes from the high-load interval?',
      options: [
        {text: 'Six sevenths.', feedback: 'The two contributions are proportional to 54 × 1³ and 12 × 3³. The high-load term is six times the low-load term.'},
        {text: 'Three quarters.', feedback: 'That share applies when the two intervals have equal speed. Double speed adds high-load revolutions in the same six minutes.'},
        {text: 'Two elevenths.', feedback: 'This is the high-load share of turns after the speed change. Each of those turns is also weighted by the cube of the load.'},
      ],
      correct: 0,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'Suppose bearing load scales directly with transmitted torque, the rating stays fixed and the life law is proportional to (rating/load)³. How would you compare the quoted life reserve with a torque increase?',
      options: [
        {text: 'Treat 40% extra life as permission for 40% extra torque.', feedback: 'A percentage change in life and the same percentage change in load are different under a cubic relationship.'},
        {text: 'Cube the 1.40 life ratio to recover the torque allowance.', feedback: 'This applies the load exponent twice. The quoted quantity already describes life.'},
        {text: 'Take the cube root of the life ratio to express the limiting torque factor.', feedback: 'Increasing the load by a factor multiplies the required original life reserve by that factor cubed. Invert that relationship to compare margins.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the basic bearing life were restored by changing only the dynamic rating, which of the other three checks would become critical first under a further proportional torque increase? Hold limits and geometry fixed.',
      options: [
        {text: 'Contact pressure.', feedback: 'Its current utilization is about 0.997. Even with square-root scaling, reaching unity needs less than 1% extra torque, while both linear checks have more room.'},
        {text: 'Root bending.', feedback: 'Bending grows faster with torque, but its present gap to unity is much larger. Compare the extra torque factors required by each limit.'},
        {text: 'Shaft deflection.', feedback: 'Its present utilization is below the bending value and both grow linearly. It cannot cross unity before bending under this scaling.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
