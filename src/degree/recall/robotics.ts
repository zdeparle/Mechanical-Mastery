import figures01 from '../figures/returns/robotics/01'
import figures02 from '../figures/returns/robotics/02'
import figures03 from '../figures/returns/robotics/03'
import figures04 from '../figures/returns/robotics/04'
import figures05 from '../figures/returns/robotics/05'
import figures08 from '../figures/returns/robotics/08'
import figures11 from '../figures/returns/robotics/11'
import figures12 from '../figures/returns/robotics/12'
import figures13 from '../figures/returns/robotics/13'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:1, objective:"Test both radial limits of an unrestricted two-link arm before promising point coverage.",
    checks:[
      decide("An ideal planar arm has two links of 420 and 180 mm with unrestricted revolute joints. The tip must visit every point of a centered disk of radius 500 mm. There are no obstacles or tool offsets. Does the tip cover that disk?", [
          ["Yes, since both joints can turn fully.","Rotation supplies direction but cannot remove the minimum span of unequal links."],
          ["No, there is an unreachable central region.","The fully folded links still leave the endpoint 240 mm from the base."],
          ["Yes, since maximum reach is 600 mm.","The outer boundary is clear. The missing inner disk still violates full coverage."],
        ], 1, "Compare a fully extended pose with a fully folded one.", [
          text("The endpoint distance ranges from the absolute length difference, 240 mm, to the sum, 600 mm."),
          text("Points closer than 240 mm are unavailable. One such point, the base center, already disproves complete disk coverage."),
        ], "Equal link lengths could remove the radial hole. Separate constraints would still need checking in a real mechanism."),
      {...numerical("An ideal two-link arm has lengths 320 and 200 mm with unrestricted joints. A part may be placed anywhere in a closed disk centered 310 mm from the base. Ignoring orientation, obstacles and singularity margins, what largest disk radius keeps every point reachable?",
        "Disk radius", "mm", 190, 0,
        "Compare the distances from the disk center to both circles bounding the workspace.", [
          text("Reachable radii run from 120 to 520 mm. The placement center has 310 − 120 = 190 mm of inward room and 520 − 310 = 210 mm outward."),
          text("Choose the smaller allowance, 190 mm. The disk reaches the folded boundary but stays inside the extended boundary."),
        ],
        "Its farthest point is at 500 mm. A radius of 210 mm would instead bring the nearest point inside the unreachable hole.",
        [[210, "This protects only the extended boundary. The fully folded arm reaches no closer than 120 mm."]]),context:"length limit",
        limitFeedback:{
          below:"The disk can still grow. Compare the center’s distances to the inner and outer radii of the reachable annulus.",
          above:"This disk contains points inside the unreachable inner circle. Check the difference of link lengths as well as their sum.",
        }},
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:1, objective:"Transform measured directions and point differences without adding an origin offset twice.",
    checks:[
      numerical("A camera frame has origin (80, 120) mm in the base and is rotated +90° counterclockwise from it. In camera coordinates a mark moves from (15, 20) to (47, 14) mm while the camera stays fixed. Find the signed base X component of the displacement.",
        "Base X increment", "mm", 6, .005,
        "Form the camera-frame difference before changing axes.", [
          text("The measured displacement is (+32, −6) mm. Translation of the frame cancels between the two point measurements."),
          text("A +90° rotation maps (x, y) to (−y, x). The base displacement is therefore (+6, +32) mm."),
        ], "Transforming both positions gives base X coordinates 60 and 66 mm, the same difference.",
        [[86, "This adds the camera origin to a displacement. The origin is common to both observations and cancels."]]),
      decide("A robot program converts a unit surface normal from a rigid tool frame into the base frame. The orientation is unchanged when the tool translates 100 mm to the right. How should the base components of that normal change?", [
          ["They remain unchanged.","The normal is a direction. Only the rotation enters this rigid transformation."],
          ["The X component increases by 100.","That translation belongs to a point position. Adding millimeters to a unit direction is inconsistent."],
          ["The components must be recomputed from the new tool position.","Tool position alone cannot change the direction of a normal fixed in a nonrotating tool."],
        ], 0, "Construct a direction using the difference of two points fixed in the tool.", [
          text("Both points acquire the same added translation. Subtracting their transformed positions cancels that vector."),
          text("The direction is rotated by the frame orientation alone, which is unchanged here."),
        ], "The point where the normal is attached does move, even though the normal direction is preserved."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:1, objective:"Recover point velocity from an offset rotation axis and distinguish it from rotation about the coordinate origin.",
    checks:[
      decide("A rigid plate rotates instantaneously about the positive z direction through point Q in its plane. There is no axial sliding, and velocities are relative to a fixed base. Which statement identifies the physical point with zero velocity in the plate plane?", [
          ["It lies at the origin of any reporting frame.","Changing coordinates does not move the actual rotation axis."],
          ["It lies farthest from Q.","Speed grows with perpendicular distance from the axis in this pure rotation."],
          ["It is Q itself.","The radius vector from the axis to Q is zero, so its rotational velocity vanishes."],
        ], 2, "Use the offset from the axis to each physical point.", [
          text("The velocity field is angular velocity crossed with the point position relative to Q."),
          text("At Q that relative position is zero. At other in-plane points the radius is perpendicular to the nonzero angular velocity."),
        ], "Choosing Q as the reporting origin simplifies the coordinates without changing the field."),
      numerical("A rigid calibration plate has instantaneous counterclockwise angular velocity 2.5 rad/s in the base XY plane. At (0.32, 0.18) m a marker has instantaneous velocity (+0.20, −0.10) m/s. With X right and Y up, find the base Y coordinate of the instantaneous center of rotation.",
        "Center Y coordinate", "m", 0.26, 0.0002,
        "Draw the radius from the unknown center to the marker. Which component of that radius sets the signed horizontal velocity?", [
          text("Call the coordinates of the center Q (x, y). The marker velocity is perpendicular to the radius from Q, so its horizontal component is −2.5(0.18 − y) m/s with coordinates in meters."),
          text("The measured +0.20 m/s puts the marker 0.080 m below the center. Thus y = 0.18 + 0.080 = 0.260 m."),
        ],
        "The vertical component gives x = 0.360 m. The radius (−0.040, −0.080) m is perpendicular to the measured velocity.",
        [[0.1, "For counterclockwise rotation a point above the center moves left. Here the positive X velocity puts the marker below the center."]]),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:4, objective:"Accumulate relative joint rotations before placing a tool offset given in local coordinates.",
    checks:[
      numerical("A planar serial arm starts with both links and the tool X axis horizontal to the right. Its relative joint turns are +30° and +60°, counterclockwise positive. A probe mount places the tip 18 mm along tool X and 7 mm along tool Y from the wrist, with Y 90° counterclockwise from X. Find tip X minus wrist X in base axes.",
        "Base X offset", "mm", -7, .005,
        "Find the absolute tool orientation before projecting either offset.", [
          text("The tool has turned +90° overall. Its X axis now points up and its Y axis points left."),
          text("The 18 mm local X term contributes no horizontal shift. The local Y term contributes −7 mm."),
        ], "The base offset (−7, +18) mm has the same length as the supplied local offset.",
        [[18, "This would be the horizontal projection at the home orientation. The tool rotates with both joints."]]),
      decide("A planar arm with two positive link lengths starts straight along base X. The shoulder turns +40° and the relative elbow turns −40°. What can be concluded about the final link and its endpoint?", [
          ["Both orientation and endpoint return to home.","The elbow cancels the orientation change, but the first link has moved the elbow position."],
          ["The final link is parallel to its home axis but translated.","The relative rotations sum to zero. Its origin moved with the shoulder rotation."],
          ["The final heading is −40° relative to base X.","The elbow turn is relative to the first link, which already rotated +40°."],
        ], 1, "Track the elbow point separately from the last link’s heading.", [
          text("The absolute final-link heading is +40° − 40° = 0°. The first link still places the elbow above its home position."),
          text("The final link points right from that new elbow. Its endpoint is above home even though its orientation is restored."),
        ], "With a first link of length a the endpoint’s height is a sin 40°, which is positive."),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:3, objective:"Remove the oriented tool offset before testing planar wrist reach.",
    checks:[
      decide("A planar manipulator has links 200, 150 and 100 mm long. The base is at the origin. The last link points along the requested tool heading. Can the tip reach (300, 0) mm while pointing along negative X? Ignore joint limits and obstacles.", [
          ["No, the wrist would need to reach 400 mm.","The final 100 mm link points back toward the base. Its start must lie beyond the first pair’s 350 mm reach."],
          ["Yes, because total arm length exceeds 300 mm.","The required heading fixes the last link’s contribution, reducing the freedom to use the full reach."],
          ["Yes, because the wrist would be at 200 mm.","That wrist location places the tip at 300 mm only if the tool points in the positive X direction."],
        ], 0, "Work back from the tip along the opposite of the last link direction.", [
          text("The desired tip is the wrist plus (−100, 0) mm. Subtracting this offset puts the wrist at (400, 0) mm."),
          text("No choice of the first two angles brings their 350 mm combined length to 400 mm."),
        ], "Changing only the final heading to positive X puts the wrist at 200 mm, inside the first pair’s radial workspace."),
      numerical("A planar arm must place its tip at (180, 300) mm. The last link has length 150 mm and points along the specified unit heading (0.6, 0.8). With the base at (0, 0), what radial distance must the preceding wrist reach?",
        "Wrist radius", "mm", Math.hypot(90,180), .01,
        "Subtract both components of the last link before computing a distance.", [
          text("The final link contributes (90, 120) mm. Removing this from the target leaves the wrist at (90, 180) mm."),
          text("The radial distance is √(90² + 180²) ≈ 201.25 mm."),
        ], "Adding the oriented offset to the wrist exactly reconstructs the requested tip. A separate branch check would still be needed.",
        [[Math.hypot(180,300)-150, "Subtracting the link length from the tip radius assumes the link is radial. Its given heading is not parallel to this target vector."]]),
    ]
  },
  {
    week:"06", anchor:4, objective:"Scale a commanded velocity direction together when a Jacobian solution reaches a joint-rate limit.",
    checks:[
      numerical("At a nonsingular pose a desired tool velocity of (60, 80) mm/s needs joint rates (−1.8, +0.80) rad/s. Independent magnitude limits are 1.2 and 0.90 rad/s respectively. For this fixed pose and direction with no redundant motion, find the greatest tool speed.",
        "Tool speed", "mm/s", 200/3, .01,
        "Compare the allowed rate multiplier from each joint.", [
          text("The nominal speed is 100 mm/s. The first joint permits scaling by 1.2/1.8 = 2/3 and the second by 0.90/0.80 = 1.125."),
          text("Apply the smaller factor to the full velocity vector. The greatest speed is 200/3 mm/s, approximately 66.67 mm/s."),
        ], "The adjusted rates are approximately (−1.20, +0.533) rad/s. The first joint reaches its limit and the other stays inside.",
        [[112.5, "This uses only the second joint’s allowance and exceeds the first limit. Every joint must admit the same multiplier."]]),
      decide("An invertible two-joint position Jacobian maps a desired pair of nonzero joint rates to a straight-line tool velocity. Only joint two exceeds its speed limit. Why can clipping just joint two bend the commanded direction?", [
          ["Clipping makes the Jacobian singular.","The matrix is evaluated at the same configuration. Rate limiting alone does not change its rank."],
          ["The revised joint-rate pair is no longer a common multiple.","For an invertible linear map, preserving the nonzero tool direction requires a single common positive multiplier on both rates."],
          ["Any decrease of both rates changes tool direction.","A common positive decrease scales the tool vector without turning it at that pose."],
        ], 1, "Apply the inverse Jacobian to two tool velocities that differ only by speed.", [
          text("At fixed pose, a scalar multiplying the desired velocity passes through the inverse linear map to both joint rates."),
          text("Leaving one nonzero rate unchanged while clipping the other violates that proportionality. The tool direction therefore changes."),
        ], "The argument uses full rank and no redundant joint freedom. With redundancy, other rate combinations could give the same tool velocity."),
    ]
  },
  {
    week:"07", anchor:3, objective:"Interpret the residual left deliberately by a damped inverse step near weak task sensitivity.",
    checks:[
      decide("A scaled linearized task has one small but nonzero sensitivity. A damped least-squares update under-corrects a nonzero task error in that direction. What happens to this single update as the positive damping parameter increases?", [
          ["The task correction grows toward the full requested change.","Increasing the penalty on joint motion suppresses the step in that direction."],
          ["The task correction stays fixed and only its sign changes.","A positive quadratic penalty changes the magnitude. The task correction keeps its original direction."],
          ["The joint step shrinks and the residual grows.","More damping places greater cost on joint travel, allowing more residual for this step."],
        ], 2, "Use one scalar coordinate along the weak direction and hold the requested correction fixed.", [
          text("For positive sensitivity magnitude σ, the achieved fraction is σ²/(σ² + λ²)."),
          text("As λ increases the fraction decreases, leaving more of the original task error. This is a property of the single step."),
        ], "When λ approaches zero and σ remains nonzero, the linearized correction approaches the full request."),
      numerical("For a scaled linear slide, a joint shift d in mm changes the measured task by 0.4d mm. An update minimizes (5 − 0.4d)² + (0.2d)². What signed residual, target minus achieved change, remains after this single step?",
        "Task residual", "mm", 1, .002,
        "Optimize the shift first and then evaluate only the task error.", [
          text("Differentiation gives (0.4² + 0.2²)d = 0.4 × 5. The minimizing shift is 10 mm."),
          text("The achieved change is 4 mm. The remaining task error is +1 mm."),
        ], "An undamped shift of 12.5 mm would close the task error but incur a larger movement penalty in this objective.",
        [[4, "This is the change achieved in task space. The remaining error is measured relative to the requested 5 mm."]]),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:2, objective:"Use virtual work to combine a point force and an applied tool couple in joint effort.",
    checks:[
      numerical("A planar robot is to exert a force (+15, −20) N and a counterclockwise couple +1.2 N·m on a part at its tool point. One joint’s Jacobian column at that point is (+0.12, +0.05) m/rad for translation and +1 rad/rad for rotation. Ignore other loads. Find the signed actuator torque contribution for that joint.",
        "Joint torque", "N·m", 2, .002,
        "Pair each component of the wrench with the motion caused by a unit positive joint turn.", [
          text("The force contribution is 15 × 0.12 − 20 × 0.05 = +0.80 N·m per unit joint rotation."),
          text("The tool couple adds +1.20 N·m through the angular row. The total actuator torque is +2.00 N·m."),
        ], "At +0.5 rad/s with other joints fixed the commanded wrench receives 1 W, matching actuator power.",
        [[.8, "This accounts for translation only. The applied tool couple also performs work through this joint."]]),
      decide("A robot transmits a pure couple to a rigid part with zero resultant force. The reference point for the same wrench is shifted to another point on the part with axes kept parallel. How does the moment vector change?", [
          ["It remains unchanged.","The moment-transfer correction is a lever arm crossed with the zero force resultant."],
          ["It scales with distance to the new point.","That reasoning needs a nonzero resultant force. A pure couple has no net force arm."],
          ["It reverses if the new point crosses the old one.","The same signed couple acts about either reference when resultant force is zero."],
        ], 0, "Write the moment about a second point as the old moment plus the resultant-force correction.", [
          text("Changing the reference adds a cross product involving the reference displacement and total force."),
          text("With no total force this correction vanishes, so the moment vector is unchanged for any shift."),
        ], "An equal and opposite force pair has the same couple about either origin because the extra reference terms cancel."),
    ]
  },
  {
    week:"09", anchor:3, objective:"Put rotor inertia on one side of an ideal transmission and include its acceleration torque exactly once.",
    checks:[
      decide("A simulated joint turns in the positive direction with acceleration −10 rad/s². It needs +0.60 N·m applied at the joint, excluding the rotor. An ideal massless reducer gives five positive motor turns per positive joint turn. Rotor inertia is 0.005 kg·m². With no losses, what signed torque must the motor field apply to the rotor?", [
          ["+0.12 N·m", "This balances the transmitted load alone and leaves zero net torque to slow the rotor."],
          ["+0.37 N·m", "Adding both magnitudes makes the rotor speed up. Its angular acceleration is negative."],
          ["−0.13 N·m", "The rotor is slowing fast enough to supply the positive load torque and still need a braking torque from the motor field."],
        ], 2, "Draw the rotor alone. The load reaction on it opposes the positive torque delivered through the reducer.", [
          text("The reducer takes 0.60/5 = 0.12 N·m from the rotor. The rotor accelerates at 5 × (−10) = −50 rad/s²."),
          text("The rotor needs net torque 0.005 × (−50) = −0.25 N·m. Adding the outgoing 0.12 N·m gives a motor field torque of −0.13 N·m."),
        ],
        "At joint speed +2 rad/s, the outgoing power is 1.2 W and the motor field absorbs 1.3 W. The rotor loses kinetic energy at 2.5 W."),
      numerical("An ideal reducer has motor speed six times joint speed, with matching positive directions. Rotor inertia is 0.0015 kg·m². An output-side inverse-dynamics result of +3.60 N·m already includes the reflected rotor during joint acceleration +20 rad/s². What part of this output-side result is due to the load alone?",
        "Load-only joint torque", "N·m", 2.52, .002,
        "Reflect the rotor contribution to the same side as the quoted result before subtracting.", [
          text("The reflected inertia is 6² × 0.0015 = 0.054 kg·m². Its joint-side acceleration torque is +1.08 N·m."),
          text("The remaining load demand is +3.60 − 1.08 = +2.52 N·m."),
        ], "At the motor the load needs 0.42 N·m and the rotor needs 0.18 N·m. Together they recover 3.60/6 N·m.",
        [[3.42, "The 0.18 N·m rotor term is motor-side. Subtracting it directly from output-side torque mixes two reference shafts."]]),
    ]
  },
  {
    week:"10", anchor:2, objective:"Keep both the path curvature and timing contributions when differentiating joint motion twice.",
    checks:[
      numerical("A joint follows q(s) = 2s − s² radians for dimensionless path progress s. At s = 0.25 the progress rate is 0.60 s⁻¹. What signed progress acceleration makes the joint acceleration zero at this instant?",
        "Progress acceleration", "s⁻²", .48, .0005,
        "The progress acceleration must cancel the path-curvature term in the joint acceleration.", [
          text("The local slope is 2 − 2s = 1.5 rad and the second derivative is −2 rad. Traversing this path at the given progress rate contributes −2(0.60)² = −0.72 rad/s²."),
          text("The remaining contribution is slope times progress acceleration. Solving 1.5s̈ − 0.72 = 0 gives +0.48 s⁻²."),
        ], "Positive progress acceleration compensates a decreasing path slope. Joint velocity remains positive at this instant.",
        [[-.48, "A negative progress acceleration would reinforce the negative curvature term. The two contributions need opposite signs."]]),
      decide("A joint path has positive second derivative with respect to progress at a point where its first derivative is zero. Progress speed there is nonzero and progress acceleration is finite. What is the joint acceleration at this point?", [
          ["Positive, even though joint velocity is zero","The curvature term multiplies squared progress speed. The timing-acceleration term vanishes at zero slope."],
          ["Zero because joint velocity is zero","An instant of zero velocity can be a turning point with finite acceleration."],
          ["Its sign must equal the sign of progress acceleration","Progress acceleration is multiplied by the zero path slope at this point."],
        ], 0, "Apply the chain rule at the specified point before taking signs.", [
          text("The velocity is zero because path slope vanishes. Differentiating once more gives a slope term and a curvature term."),
          text("Only curvature times squared progress speed survives. Both factors are positive under the given conditions."),
        ], "A path shaped locally like a parabola at its minimum has precisely this behavior."),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:2, objective:"Check the swept path between poses using the closest point on a finite segment.",
    checks:[
      decide("A point tool follows a straight line between sampled poses on opposite sides of a circular keep-out region. Both endpoints are outside. Which calculation directly checks this intervening motion in the planar model?", [
          ["Compare endpoint distances and use the smaller one.","The perpendicular foot inside the segment may lie closer than either endpoint."],
          ["Evaluate the minimum distance over the segment.","Project the center onto the line and clamp its segment parameter to the interval from zero to one."],
          ["Check only the segment midpoint in addition to the endpoints.","The closest approach can occur anywhere along the segment, including far from its midpoint."],
        ], 1, "Minimize squared distance with a scalar path parameter.", [
          text("The unconstrained minimizer is the perpendicular projection onto the infinite line."),
          text("If that projection falls outside the segment, the nearest endpoint governs. Otherwise use the interior projection and compare with the excluded radius."),
        ], "Endpoints on a diameter line can both be outside while the connecting segment passes through the center."),
      {...numerical("In an ideal planar simulation a circular tool of radius 5 mm moves with center from (0, 0) to (60, 80) mm along a straight segment. A fixed circular obstacle of radius 7 mm is centered at (14, 52) mm. Find the smallest signed surface gap, positive for separation.",
        "Minimum gap", "mm", 8, 0,
        "Resolve the vector to the obstacle along and perpendicular to the path’s unit vector.", [
          text("The path direction is (0.6, 0.8). The projection length is 0.6 × 14 + 0.8 × 52 = 50 mm, inside the 100 mm segment."),
          text("The closest tool center is (30, 40) mm. Its distance from the obstacle center is 20 mm. Subtract both radii to get 8 mm."),
        ],
        "The separation vector (−16, +12) has zero dot product with the path direction. Neither endpoint is closer.",
        [[20, "This is the closest center distance. Surface clearance must account for both bodies."]]),context:"length limit",
        limitFeedback:{
          below:"The tool center never comes that close. Locate the perpendicular foot on the segment and subtract the two radii once.",
          above:"The surfaces come closer at the interior projection. Check that the perpendicular foot lies on the segment and include both radii.",
        }},
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:2, objective:"Combine robot compliance with contact compliance when mapping approach into a static normal force.",
    checks:[
      numerical("A positioning head has normal stiffness 120 N/mm and an elastic contact has stiffness 60 N/mm. Both deform in series under the same compressive force. After first touch, what total commanded approach gives a steady force of 18 N under this linear model?",
        "Commanded approach", "mm", .45, .0005,
        "Add the two deflections at the required force.", [
          text("The head elastically yields 18/120 = 0.15 mm. The contact compresses 18/60 = 0.30 mm."),
          text("The commanded approach must accommodate both deflections, totaling 0.45 mm."),
        ], "The combined stiffness is 40 N/mm, lower than either element by itself. At 0.45 mm it produces 18 N.",
        [[.30, "This accounts only for the contact. The head also deflects under load."]]),
      decide("An idealized press holds a constant positive approach beyond first touch. Its linear contact stiffness rises while finite positive robot stiffness stays fixed. What happens to static contact force?", [
          ["It falls toward zero.","A stiffer contact removes some series compliance, which increases force at fixed approach."],
          ["It grows without an upper limit.","The robot remains compliant and can absorb the full approach in the rigid-contact limit."],
          ["It rises toward robot stiffness times approach.","The series compliance tends to that of the robot alone as the contact stiffens."],
        ], 2, "Write the total deflection as force times the sum of two compliances.", [
          text("Increasing contact stiffness reduces its reciprocal. A fixed positive displacement divided by the smaller total compliance gives greater force."),
          text("In the rigid-contact limit only robot compliance remains. This sets a finite limiting force."),
        ], "If both stiffnesses rose without bound, a displacement-only model could predict very large forces. That is a different assumption."),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:1, objective:"Invert differential-drive kinematics with a stated wheel and yaw convention.",
    checks:[
      decide("A differential-drive base rolls without slip at both wheels. Positive wheel speeds are forward. Viewed from above, counterclockwise yaw is positive. Which wheel-speed pattern produces positive yaw with zero axle-midpoint speed?", [
          ["Right forward and left backward at equal magnitudes","The average vanishes and the right-minus-left difference is positive."],
          ["Left forward and right backward at equal magnitudes","The average vanishes, but the yaw sign is negative."],
          ["Both wheels forward at equal magnitudes","The difference vanishes, so the base translates without yaw."],
        ], 0, "Use the average for forward speed and the signed difference for turning.", [
          text("To keep the midpoint stationary the forward speeds must sum to zero. To turn counterclockwise the right wheel must advance farther than the left."),
          text("Equal and opposite speeds with the right wheel moving forward satisfy both conditions."),
        ], "Swapping the two signs reverses the rotation without moving the axle midpoint."),
      numerical("A differential-drive base has 0.60 m between wheel paths. Positive wheel speeds are forward. The commanded axle-midpoint speed is +0.24 m/s and counterclockwise yaw rate is +1.10 rad/s. With ideal rolling, find the signed left wheel speed.",
        "Left wheel speed", "m/s", -.09, .0005,
        "At the left wheel, positive yaw contributes velocity opposite the forward translation.", [
          text("The wheel is 0.30 m from the midpoint. Rotation contributes −1.10 × 0.30 = −0.33 m/s on the left."),
          text("Adding forward motion gives +0.24 − 0.33 = −0.09 m/s."),
        ], "The right speed is +0.57 m/s. The average is +0.24 m/s and the difference divided by track is +1.10 rad/s.",
        [[.57, "This is the right wheel’s speed. Positive yaw adds forward speed on the right and subtracts it on the left."]]),
    ]
  },
  {
    week:"14", anchor:2, objective:"Combine motion-dependent and fixed torque terms at the same pose before assessing a drive limit.",
    checks:[
      numerical("For an ideal repeatable transfer at one particular pose, all dynamic torque terms scale with inverse duration squared. At that pose the original signed dynamic contribution is +4.8 N·m and a fixed opposing gravity contribution is −1.1 N·m. If duration doubles with identical normalized timing and path, what signed total torque is needed at the same path point?",
        "Joint torque", "N·m", .1, .001,
        "Scale only the motion-dependent terms before recombining their signs.", [
          text("Doubling time reduces the dynamic contribution by a factor of four, to +1.2 N·m. The arm orientation at this point is unchanged."),
          text("Add the same −1.1 N·m gravity term. The signed total is +0.10 N·m."),
        ], "Slowing further would let the negative gravity term dominate here. Check the rest of the motion separately for the absolute peak.",
        [[.925, "This divides the original total by four, incorrectly reducing the gravity term along with acceleration demands."]]),
      decide("A simulated maneuver consists of two intervals. Throughout the first, dynamic and gravity torque magnitudes are bounded by 2.8 and 0.7 N·m respectively. Throughout the second, the bounds are 1.2 and 2.5 N·m. All transitions are included. No other torque acts. With signs unknown, which conclusion follows for an absolute limit of 4.0 N·m?", [
          ["A violation is certain since the overall bounds sum to 5.3 N·m.", "The two largest component bounds come from different intervals. Adding them does not establish an attained peak."],
          ["Both intervals meet the limit for every allowed sign combination.", "The interval sums are 3.5 and 3.7 N·m. Each bounds the torque magnitude throughout its corresponding interval."],
          ["The limit is unresolved without the sign of each contribution.", "Within each interval even perfect reinforcement stays below the limit. Opposite signs could only reduce the magnitude."],
        ], 1, "Form a worst-case sum at each phase before maximizing over the entire maneuver.", [
          text("At any instant the absolute sum is no larger than the sum of magnitudes. During the first interval this gives 2.8 + 0.7 = 3.5 N·m."),
          text("During the second interval it gives 1.2 + 2.5 = 3.7 N·m. The larger of these bounds covers the entire maneuver."),
        ],
        "The model certifies at least 0.3 N·m of margin. It does not establish that the peak actually reaches 3.7 N·m."),
    ]
  },
] satisfies RecallPair[]
