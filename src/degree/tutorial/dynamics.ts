import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 1,
    start: {
      prompt: 'Draw the link from the horizontal slider to the vertical one. Which test must their relative velocity pass?',
      options: [
        {text: 'It must point along the link.', feedback: 'A velocity along the link would immediately change the distance between the pins.'},
        {text: 'Its two components must sum to zero.', feedback: 'Equal and opposite rates would preserve x + y, as for two straight cable segments. The link has a fixed diagonal length.'},
        {text: 'Its projection along the link must vanish.', feedback: 'Differentiating the squared pin spacing gives twice the dot product of separation and relative velocity. That derivative vanishes.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The horizontal drive has zero acceleration. What happens to the signed slope ẏ/ẋ as the horizontal slider travels farther right from here?',
      options: [
        {text: 'It moves toward zero.', feedback: 'The horizontal distance increases while the vertical distance decreases. Their ratio grows in magnitude.'},
        {text: 'It becomes more negative.', feedback: 'The slope is −x/y. Increasing x and decreasing positive y both make the downward motion steeper.'},
        {text: 'It stays at the current value.', feedback: 'A fixed slope would trace a straight line in the x,y plane. The squared-distance constraint is curved.'},
      ],
      correct: 1,
    },
  },
  {
    week: '02', example: 2, after: 1,
    start: {
      prompt: 'Suppose the trolley coasts for an instant at the top. At the same speed, what changes in the inward force balance when a purely tangential drive is switched off?',
      options: [
        {text: 'The required track force stays the same.', feedback: 'At a given speed and curvature the inward acceleration is fixed. The drive has no projection onto that direction.'},
        {text: 'The track force increases by the drive force.', feedback: 'At the crest the drive acts horizontally. It does not supply any of the vertical resultant.'},
        {text: 'The inward acceleration vanishes.', feedback: 'The velocity changes direction along the curved rail even if its magnitude is instantaneously constant.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'For an ordinary supporting rail with no hold-down, what would an inward demand larger than the weight tell you?',
      options: [
        {text: 'The upward track force has to grow.', feedback: 'Increasing the upward force would reduce the downward resultant still further.'},
        {text: 'The trolley would press harder into the rail.', feedback: 'More pressure on the rail means a larger upward reaction on the trolley by action and reaction.'},
        {text: 'The assumed circular contact path would fail.', feedback: 'The weight is the most downward force available here. A larger demand would require the supporting surface to pull.'},
      ],
      correct: 2,
    },
  },
  {
    week: '03', example: 1, after: 1,
    start: {
      prompt: 'The slider moves outward at fixed angular speed. What happens to its angular momentum about the slot axis?',
      options: [
        {text: 'It stays fixed because the angular speed is fixed.', feedback: 'Moving outward increases both the lever arm and transverse speed. A constant angular speed alone does not fix angular momentum.'},
        {text: 'It increases because both radius and transverse speed grow.', feedback: 'The transverse speed is rω. Multiplying by mr gives an angular momentum proportional to r² at this fixed positive ω.'},
        {text: 'It decreases because the slider moves away from the drive.', feedback: 'Angular speed would fall if there were no external torque. Here the slot is driven at a prescribed angular speed.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which acceleration component would reverse if the slider began moving inward at the same constant rate through this radius?',
      options: [
        {text: 'Only the transverse component.', feedback: 'Its factor 2ṙω changes sign with ṙ. The radial contribution still points inward and depends on r and ω².'},
        {text: 'Only the radial component.', feedback: 'Centripetal acceleration points toward the axis during inward and outward travel at the same radius.'},
        {text: 'Both components.', feedback: 'Reversing the slide rate changes the rate at which the rotating radius grows. It leaves the turning rate and the inward term intact.'},
      ],
      correct: 0,
    },
  },
  {
    week: '04', example: 1, after: 1,
    start: {
      prompt: 'Assume the guide is level. How can you use a force–displacement graph to account for the preload?',
      options: [
        {text: 'Start the spring line at zero and use the stated stiffness.', feedback: 'This omits the spring force already present when cart travel starts.'},
        {text: 'Start the spring line above zero and integrate it over the cart travel.', feedback: 'The initial compression already produces a resisting force. The area under the shifted line gives the added spring energy.'},
        {text: 'Use the final spring force over the whole travel.', feedback: 'The force reaches that value only at the end. A constant rectangle would overestimate the work absorbed.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The work comparison gives a positive kinetic energy at the proposed end. What additional check rules out an earlier turning point?',
      options: [
        {text: 'Check that the spring force stays positive.', feedback: 'A compressed spring can resist motion throughout, even on an interval the cart traverses successfully.'},
        {text: 'Require the net force to point forward at every position.', feedback: 'The cart can slow down and still complete the travel. A forward force throughout is stronger than necessary.'},
        {text: 'Check that accumulated net work stays positive at every intermediate position.', feedback: 'Starting from rest, the kinetic energy equals that running area. A zero inside the travel would require closer examination.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'If a camera moves beside the cart at its current speed, what change should you expect in the ejection thrust inferred in that frame?',
      options: [
        {text: 'The thrust should vanish.', feedback: 'The cart is instantaneously stationary in this frame, but material still leaves with a nonzero speed relative to it.'},
        {text: 'The thrust should grow because the recorded exhaust speed is higher.', feedback: 'The camera changes both the cart and exhaust readings by the same amount. Their difference stays fixed.'},
        {text: 'The thrust should stay the same.', feedback: 'Use the velocity difference across the moving boundary. A constant shift of the observer’s velocity cancels from that difference.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The discharge has negative ground velocity. How should its signed momentum flux enter a balance for the momentum of everything still on the cart?',
      options: [
        {text: 'Subtract the negative outgoing flux from the applied external force.', feedback: 'Removing negative momentum increases the momentum left behind relative to what the external force alone would produce.'},
        {text: 'Subtract a positive flux based on the speed magnitude.', feedback: 'Momentum carries direction. Replacing the negative velocity by a positive speed reverses the flux correction.'},
        {text: 'Add thrust to the external force and use that as the momentum derivative.', feedback: 'That sum gives mass times acceleration. Differentiating cart momentum also includes velocity times the rate of change of onboard mass.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'Before computing any speeds, where must a finite instantaneous center of rotation lie relative to point A?',
      options: [
        {text: 'On the vertical through A.', feedback: 'A rotating point’s velocity is perpendicular to its radius. Horizontal velocity therefore requires a vertical radius.'},
        {text: 'On A’s horizontal guide.', feedback: 'That would give A a horizontal radius and hence a vertical velocity.'},
        {text: 'Halfway between A and B.', feedback: 'A midpoint center would require equal and opposite endpoint velocities. The guides require perpendicular directions.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A colleague treats the center you found as a fixed pin. What can the two guide directions actually establish?',
      options: [
        {text: 'The point at the origin has zero velocity and zero acceleration.', feedback: 'Only the velocity follows from the instantaneous construction. The zero-velocity center can move as the link changes pose.'},
        {text: 'The center can be used for instantaneous velocities only, unless further motion data support more.', feedback: 'The crossing of the two velocity normals gives the zero-velocity location now. It says nothing about a permanent attachment.'},
        {text: 'The origin cannot serve as a velocity center because it lies off the link.', feedback: 'A rigid motion extends to a whole plane. Its zero-velocity point may lie outside the material.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'The tool is sliding along the rotating slot. Which motion creates an acceleration contribution even if the slide speed and turning rate are both held constant?',
      options: [
        {text: 'Only changes in the magnitude of the slide speed.', feedback: 'Constant relative speed removes relative acceleration along the slot, but the direction of that speed still rotates.'},
        {text: 'Only the translation of the slot origin.', feedback: 'Even a slot pinned to a stationary origin can require cross-slot acceleration as the tool moves outward.'},
        {text: 'Turning the slide direction while the distance from the axis changes.', feedback: 'Rotation turns the relative velocity and the changing radius modifies the transport velocity. Both contributions point across the slot.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'At this instant, reverse only the 0.50 m/s sliding velocity. Keep the given relative acceleration and all frame data. Which term changes sign?',
      options: [
        {text: 'The acceleration along x due to the turning radius.', feedback: 'That term depends on radius and squared angular speed. Neither changes when the slide velocity reverses.'},
        {text: 'The cross-slot term proportional to the product of the two rates.', feedback: 'The product contains one factor of signed slide velocity. Its contribution changes from +3 to −3 m/s² along y.'},
        {text: 'The tangential acceleration due to the frame slowing down.', feedback: 'Angular acceleration and position set that contribution. Both are held fixed here.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'Compare a solid disk of the same mass and outer radius with this annulus. Which requires more torque at the same angular acceleration?',
      options: [
        {text: 'The annulus, since more of its mass lies at larger radii.', feedback: 'Redistributing inner material outward increases the average of r² for the same total mass.'},
        {text: 'The solid disk, since it contains material at more radii.', feedback: 'Filling the center at the same mass requires a lower areal density elsewhere. The added inner mass contributes little per kilogram.'},
        {text: 'Both require the same torque, since they share an outer radius.', feedback: 'A common rim radius fixes the largest distance, while the mass-weighted mean square radius sets the torque demand.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Imagine keeping the mass and outer radius fixed while the inner radius approaches the outer one. What should happen to the inertia calculation?',
      options: [
        {text: 'The value diverges as the areal density increases.', feedback: 'The shrinking area offsets the density increase. Every mass element remains within the same finite outer radius.'},
        {text: 'The value approaches zero as the material width vanishes.', feedback: 'The mass is fixed. A narrow ring at nonzero radius still resists angular acceleration.'},
        {text: 'The value approaches the mass multiplied by the outer radius squared.', feedback: 'The inner and outer bounds on every r² coalesce at R². The mass-weighted integral must approach mR².'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 1, after: 1,
    start: {
      prompt: 'At release the rod is at rest. Which free-body choice can still give its angular acceleration without first solving for pin forces?',
      options: [
        {text: 'Balance all vertical forces and impose zero resultant.', feedback: 'Rest at one instant fixes velocity. The center can begin accelerating immediately.'},
        {text: 'Take moments about the fixed pin and keep the weight’s lever arm.', feedback: 'The unknown reactions pass through the fixed pin. Gravity supplies a moment about that point.'},
        {text: 'Take moments about the mass center and discard the pin forces.', feedback: 'Gravity passes through the center, while the vertical pin force generally has a lever arm about it.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which acceleration belongs on the right side of the rod’s vertical force equation at release?',
      options: [
        {text: 'The free end’s vertical acceleration.', feedback: 'The free end is twice as far from the pin as the mass center. Its acceleration would overstate the center’s value.'},
        {text: 'Zero, since the centripetal term vanishes.', feedback: 'Vanishing angular speed removes only the radial contribution. The angular acceleration still gives tangential acceleration.'},
        {text: 'The signed angular acceleration multiplied by half the rod length.', feedback: 'The center is halfway along the horizontal rod. Its tangential direction is vertical at this instant.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'With +x rightward and positive rotation counterclockwise, what should you compare to choose the initial friction direction?',
      options: [
        {text: 'The center velocity and zero, ignoring the spin.', feedback: 'Even a wheel moving right can slide left at its lower surface if the clockwise rotation is fast enough.'},
        {text: 'The angular velocity and zero, ignoring the translation.', feedback: 'Spin alone determines the surface velocity relative to the center. The ground sees the translating center too.'},
        {text: 'The instantaneous lower surface velocity relative to the ground and zero.', feedback: 'Combine the center velocity with the signed rotational velocity of the point touching the ground. Friction opposes that slip.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The friction force points left. How does its torque affect the clockwise spin while sliding continues?',
      options: [
        {text: 'It weakens the spin because friction removes energy.', feedback: 'Total energy falls, yet the translation can supply an increase in rotational kinetic energy.'},
        {text: 'It increases the clockwise spin magnitude.', feedback: 'A leftward force below the center has a negative moment. The angular velocity is already negative, so its magnitude grows.'},
        {text: 'It leaves the spin unchanged because the contact point has no lever arm.', feedback: 'The moment about the wheel center uses the radius to the contact. The lever arm is the full radius.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'If you moved this impulse to a parallel line below the center at the same distance, which response would reverse?',
      options: [
        {text: 'The center velocity only.', feedback: 'The impulse vector still points in +x. Moving its line of action does not reverse linear momentum.'},
        {text: 'The spin only.', feedback: 'The moment arm changes sign while the linear impulse stays fixed. Starting from rest makes the two spins equal and opposite.'},
        {text: 'Both center velocity and spin.', feedback: 'Shifting the line reverses angular impulse about the center. Its +x component of linear impulse is unchanged.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For the original impulse, which term sets the sign of the angular impulse about the center?',
      options: [
        {text: 'The positive product of x position and x impulse.', feedback: 'Sliding along the line of action changes x position but cannot change its moment about the center.'},
        {text: 'The positive product of y position and x impulse.', feedback: 'A push toward the right above the center rotates a free plate clockwise, opposite the positive direction.'},
        {text: 'The negative product of y position and x impulse.', feedback: 'The z component of r × J is xJᵧ − yJₓ. The first term vanishes for this horizontal impulse.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Treat the three components as central principal-axis data. If angular velocity stayed in this same direction but the first two inertias became equal, what alignment would follow?',
      options: [
        {text: 'Momentum would point on the first principal axis.', feedback: 'The second component of angular velocity would still carry momentum. Equal inertias do not discard it.'},
        {text: 'Momentum would point on the third principal axis.', feedback: 'There is no spin component on the third axis, and principal-axis inertia introduces no cross terms.'},
        {text: 'Momentum would be parallel to angular velocity.', feedback: 'In the occupied plane both velocity components would be multiplied by the same positive inertia.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Return to the reported unequal inertias. The components of H are constant in body axes. How can a torque still be required?',
      options: [
        {text: 'The frame rotation changes the direction of H in space.', feedback: 'The body derivative is zero, but the transport contribution ω × H survives because the two vectors are inclined.'},
        {text: 'A constant angular speed continuously increases rotational energy.', feedback: 'In this case the body components and inertias stay fixed, so their energy sum stays fixed too.'},
        {text: 'A nonzero torque would require a change in the body components of H.', feedback: 'That would be necessary in nonrotating axes. The body axes rotate with the rigid body.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'What does the stationary guide do to the slider’s kinetic energy as it turns through the vertex?',
      options: [
        {text: 'It keeps kinetic energy fixed because the reaction is normal to the motion.', feedback: 'The frictionless stationary constraint supplies force perpendicular to the allowed displacement. There is no other in-plane force.'},
        {text: 'It adds energy on the steeper side of the curve.', feedback: 'A larger slope changes the split between velocity components. The reaction still has zero power.'},
        {text: 'It removes energy on the approach to the vertex.', feedback: 'The guide can redirect the velocity without doing negative work. The vertex introduces no impact on this smooth path.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'For a nonzero curvature parameter a, a moving slider travels from x = 0 toward positive x. What must happen to the magnitude of ẋ?',
      options: [
        {text: 'It grows as the effective mass grows.', feedback: 'Increasing both factors in the kinetic energy would require work that this guide cannot supply.'},
        {text: 'It decreases as the effective mass grows.', feedback: 'The product of the effective mass and ẋ² stays fixed. More of the speed now lies along y.'},
        {text: 'It stays fixed because the total speed is fixed.', feedback: 'Away from the vertex, a nonzero y component shares the same total speed.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'For the ideal yoke with x = r cos θ, which part of acceleration can survive at 90° when crank speed is changing?',
      options: [
        {text: 'Only the contribution proportional to the square of angular speed.', feedback: 'Its horizontal projection contains cos θ. That factor vanishes at 90°.'},
        {text: 'Only the contribution proportional to angular acceleration.', feedback: 'Differentiating twice gives a term in −rα sin θ. At this pose the sine has full magnitude.'},
        {text: 'Neither contribution, since the yoke crosses x = 0.', feedback: 'Zero displacement is a geometric fact. A changing crank speed can still change the yoke’s velocity here.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The yoke is moving left and accelerating left. What sign should each term have in the motor’s instantaneous power budget?',
      options: [
        {text: 'The damper supplies power while the yoke loses kinetic energy.', feedback: 'The damper opposes velocity. The yoke gains speed because acceleration and velocity point together.'},
        {text: 'Only the rotor requires positive input because the displacement is zero.', feedback: 'Yoke kinetic energy depends on speed, and damping also responds to velocity. Neither vanishes at midstroke.'},
        {text: 'The rotor, the yoke and the dissipative loss all require positive input.', feedback: 'The crank speeds up, the yoke gains kinetic energy and the damper removes energy at a rate proportional to speed squared.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
