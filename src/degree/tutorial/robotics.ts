import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 1, after: 1,
    start: {
      prompt: "With unrestricted revolute joints and only planar tip position prescribed, what would testing just the two endpoints miss?",
      options: [
        {text: "An orientation limit at the second endpoint.", feedback: "The task specifies only tip position, and the joints have no angular stops."},
        {text: "A maximum radius larger than either endpoint radius.", feedback: "Every point of a straight segment in a disk remains in that disk. No larger outer radius is needed."},
        {text: "An interior point too close to the base.", feedback: "Unequal links cannot fold to zero reach. Interior points may be closer to the base than either endpoint."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose the whole segment moves up to y = 0.30 m with the same x endpoints. Does every point then pass the radial reach test?",
      options: [
        {text: "No, because the tip must cross the y-axis.", feedback: "The axis itself is accessible. The issue is the distance from the base at that crossing."},
        {text: "Yes, radii span 0.30 to 0.50 m.", feedback: "The closest point lies at the middle. The endpoints are farthest. Both bounds lie within the reachable band."},
        {text: "No, because the stroke is 0.80 m.", feedback: "Stroke length is a distance between endpoints. The radius limit is measured from the base to each individual point."},
      ],
      correct: 1,
    },
  },
  {
    week: "02", example: 2, after: 2,
    start: {
      prompt: "A second camera report would place the two marks 102 mm apart. Base separation is still 100 mm. What does that imply for an exact rigid registration?",
      options: [
        {text: "A different translation would align both marks.", feedback: "Adding one vector to both points cannot change their separation."},
        {text: "No proper rigid transform fits both exactly.", feedback: "The distance between corresponding points within each frame must agree because rotations preserve length."},
        {text: "A reflection followed by rotation would fit.", feedback: "A reflection also preserves distance and would violate the proper-rotation requirement."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Under the fitted transform, an unused mark lies 10 mm in camera +y from the first mark. Where should it appear in base coordinates?",
      options: [
        {text: "(390,300) mm.", feedback: "The relative vector rotates by +90° to (−10,0) mm. Translation is already included in the first base point."},
        {text: "(410,300) mm.", feedback: "That offset would result from a clockwise quarter turn of the local displacement."},
        {text: "(400,310) mm.", feedback: "Carrying over the displacement unchanged ignores the camera-to-base rotation."},
      ],
      correct: 0,
    },
  },
  {
    week: "03", example: 1, after: 2,
    start: {
      prompt: "For the positive z rotation in this example, in which quadrant does the moving body origin’s velocity point when expressed in space axes?",
      options: [
        {text: "Negative x, positive y.", feedback: "The tangent is a positive quarter-turn from the radius, whose two components are positive."},
        {text: "Positive x, negative y.", feedback: "That is the tangent for negative rotation about z."},
        {text: "Positive x, positive y.", feedback: "This would have a positive radial component, changing the distance from the axis."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Which check should hold when the origin velocity is re-expressed in body axes at the same instant?",
      options: [
        {text: "Its components stay unchanged.", feedback: "The body axes are turned relative to space. The same physical vector has different components in those axes."},
        {text: "Its magnitude becomes zero.", feedback: "The spatial twist’s zero linear part belongs to the field at the space origin, a different point."},
        {text: "Its speed stays about 1.34 m/s.", feedback: "Rotation into another orthonormal basis preserves the sum of the squared components."},
      ],
      correct: 2,
    },
  },
  {
    week: "04", example: 2, after: 1,
    start: {
      prompt: "The slide is carried by the first joint. Does extending it alone change the tool’s heading while that first joint stays fixed?",
      options: [
        {text: "Yes, by the angle subtended by the extension.", feedback: "Extension increases radial reach. No extra rotation is imposed by a prismatic joint."},
        {text: "Yes, because its axis has turned away from base x.", feedback: "The first joint turns the slide axis. Motion along that axis adds no further turn."},
        {text: "No, it preserves the tool’s heading.", feedback: "For any fixed first angle the slider adds a translation along the current radial direction."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "At +90° in the original example, increasing extension by another 0.02 m changes the space position by which vector?",
      options: [
        {text: "(+0.02,0,0) m.", feedback: "This is the motion at the home orientation. The carriage has already rotated."},
        {text: "(0,+0.02,0) m.", feedback: "The positive home slide axis has rotated into space +y, and the additional extension acts along it."},
        {text: "(0,−0.02,0) m.", feedback: "A clockwise quarter-turn would put the positive home axis along negative y."},
      ],
      correct: 1,
    },
  },
  {
    week: "05", example: 2, after: 1,
    start: {
      prompt: "Take the first links as 0.40 m and 0.30 m, with angles measured relative to the preceding link. Why determine the wrist center before choosing a posture?",
      options: [
        {text: "The heading fixes the final link vector.", feedback: "The tip and heading locate the endpoint of the first two links. The relative wrist angle then depends on their posture."},
        {text: "The wrist angle is always the required heading.", feedback: "The wrist angle is relative to link two. The absolute tool heading includes both earlier joint angles."},
        {text: "The wrist limit fixes the elbow sign directly.", feedback: "The elbow sign must be tested through the resulting heading and wrist angle, even when both branches reach the wrist."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "For one candidate the first two angles are +73.74° and −90°. Can a wrist within ±45° supply the requested +90° heading?",
      options: [
        {text: "Yes, by choosing +16.26°.", feedback: "This cancels the forearm heading, leaving the tool at zero degrees."},
        {text: "Yes, by choosing −16.26°.", feedback: "That repeats the forearm heading as a relative rotation and gives an even more negative heading."},
        {text: "No, the turn is too large.", feedback: "The forearm heads at −16.26°. The shortest turn to +90° is +106.26°, well outside the available range."},
      ],
      correct: 2,
    },
  },
  {
    week: "06", example: 2, after: 2,
    start: {
      prompt: "A collaborator takes endpoint positions at 90° ± 0.1°. Which divisor turns their difference into velocity per unit elbow rate in rad/s?",
      options: [
        {text: "0.2.", feedback: "This gives a derivative per degree. A radian spans many more degrees."},
        {text: "0.2 × π/180.", feedback: "The samples lie two half-steps apart. Express that total angular separation in radians."},
        {text: "0.1 × π/180.", feedback: "This converts correctly but only accounts for one half of the separation, doubling the result."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "For a symmetric angular step h in radians, which component of the centered difference vanishes exactly in ideal arithmetic here?",
      options: [
        {text: "The y component.", feedback: "The sine values at π/2 + h and π/2 − h are equal. Their difference is zero even at finite h."},
        {text: "The x component.", feedback: "The displacements from the vertical in x are opposite. Subtracting them doubles one offset."},
        {text: "Both components.", feedback: "The two endpoints have equal height but lie on opposite sides of the vertical forearm pose."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 1, after: 2,
    start: {
      prompt: "In this scalar update, keep the error fixed and let the positive gain approach zero. How should a least-squares update penalized by a fixed positive λ² times squared joint motion behave?",
      options: [
        {text: "It should approach zero.", feedback: "A joint step has diminishing influence on the task while its motion penalty remains. The optimum shrinks."},
        {text: "It should grow without bound.", feedback: "An exact inverse behaves that way. A fixed positive motion penalty changes the optimization."},
        {text: "It should approach the value of λ in radians.", feedback: "The damping constant has units of task displacement per radian. It does not specify a joint motion."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose a separate 0.03 rad increment limit applies. Which prediction follows if the shown damped increment is clipped to that limit with its sign unchanged?",
      options: [
        {text: "A residual of 0.0032 m.", feedback: "That retains the 0.040 rad update before clipping."},
        {text: "A residual of 0.0034 m.", feedback: "At gain 0.020 m/rad the clipped step removes 0.0006 m of the original 0.004 m."},
        {text: "A residual of zero.", feedback: "Exact first-order cancellation requires a much larger increment than the hard bound permits."},
      ],
      correct: 1,
    },
  },
  {
    week: "08", example: 1, after: 1,
    start: {
      prompt: "Use positive counterclockwise torque and the force the arm exerts. Suppose the downward force alone doubles at this same tool point. Which required joint moment changes?",
      options: [
        {text: "Elbow only.", feedback: "The vertical force line passes through the elbow. Its shoulder lever arm is the horizontal link length."},
        {text: "Both by the same amount.", feedback: "The vertical moment arms are different. At the elbow there is no horizontal offset to the force line."},
        {text: "Shoulder only.", feedback: "The extra downward force has a 0.4 m horizontal moment arm about the shoulder and zero about the elbow."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "For the original force, suppose both joint rates are zero while the tool holds contact. What does the shown shoulder demand imply for mechanical power?",
      options: [
        {text: "Zero mechanical joint power.", feedback: "Torque multiplied by zero angular speed gives zero power. That says nothing about electrical holding losses."},
        {text: "A continuous 10 W power output.", feedback: "A torque of magnitude 10 N·m would require an angular speed of 1 rad/s to give 10 W in magnitude."},
        {text: "A 10 W return of energy to the drive.", feedback: "A negative torque by itself does not imply negative power. Motion is needed to transfer energy through the joint."},
      ],
      correct: 0,
    },
  },
  {
    week: "09", example: 2, after: 1,
    start: {
      prompt: "Assume the usual rigid two-link model with gravity depending only on pose and velocity coupling quadratic in rates. If both joint rates reverse while pose and accelerations stay fixed, what changes in the torque balance?",
      options: [
        {text: "Only the velocity terms reverse.", feedback: "Each such product contains two rates. Reversing both leaves its sign unchanged."},
        {text: "All three stay fixed.", feedback: "The mass matrix and gravity depend on pose. Squares and pairwise products are unchanged under simultaneous rate reversal."},
        {text: "Only the inertia term reverses.", feedback: "The inertia term depends on the specified accelerations, which have been held fixed."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Hold pose and rates fixed. If the first acceleration alone increases by 1 rad/s², how does the inertia torque vector change in N·m?",
      options: [
        {text: "It increases by (0.57,0).", feedback: "The nonzero off-diagonal inertia couples the first acceleration to both joints."},
        {text: "It increases by (0.09,0.09).", feedback: "That is the effect of increasing the second acceleration by one unit."},
        {text: "It increases by (0.57,0.09).", feedback: "The acceleration change selects the first column of the displayed mass matrix."},
      ],
      correct: 2,
    },
  },
  {
    week: "10", example: 2, after: 1,
    start: {
      prompt: "With the indicated torque signs, which two limits are approached as path acceleration increases from zero at this fixed path state?",
      options: [
        {text: "Joint 1 positive, joint 2 negative.", feedback: "The first torque rises with acceleration while the second falls. The intercepts set their different starting points."},
        {text: "Both positive limits.", feedback: "Joint two has a negative coefficient of acceleration. Increasing acceleration takes it toward lower torque."},
        {text: "Both negative limits.", feedback: "The first torque already starts positive and increases as acceleration rises."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "The first joint allows −6 through +2 s⁻². Which trial exposes a restriction that the second joint adds?",
      options: [
        {text: "+3 s⁻².", feedback: "Joint one already excludes this acceleration. It cannot isolate an extra restriction from joint two."},
        {text: "0 s⁻².", feedback: "The two torques are 4 and 1 N·m at zero. Both are allowed."},
        {text: "−3 s⁻².", feedback: "Joint one would give −2 N·m, while joint two would require +4 N·m, above its +3 N·m limit."},
      ],
      correct: 2,
    },
  },
  {
    week: "11", example: 2, after: 2,
    start: {
      prompt: "Assume fixed obstacles. Why require each joint to vary monotonically when using just its endpoint angle change to bound travel?",
      options: [
        {text: "To keep every point moving on a straight line.", feedback: "Monotone joint changes can still trace curved trajectories in the work space."},
        {text: "To make net angle magnitude equal total angular travel.", feedback: "An intermediate swing and return could hide substantial travel from a calculation using only the endpoints."},
        {text: "To keep every point moving away from the obstacle.", feedback: "Monotone joint motion puts no such restriction on point-to-obstacle distance."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "A second calculation starts with 20 mm of clearance and keeps the 14.4 mm travel bound. What can it establish against fixed obstacles in this model?",
      options: [
        {text: "A gap, possibly less than 8 mm.", feedback: "At least 5.6 mm remains. The conservative bound excludes contact but does not guarantee the full required separation."},
        {text: "A definite violation of the 8 mm requirement.", feedback: "A lower bound below 8 mm need not be attained. A tighter geometric calculation might still pass."},
        {text: "A guaranteed 8 mm clearance.", feedback: "The original bound gave enough clearance only because the starting gap was larger."},
      ],
      correct: 0,
    },
  },
  {
    week: "12", example: 1, after: 2,
    start: {
      prompt: "The joint is at rest and its target is stationary. If the damping ratio alone doubles with the natural frequency fixed, how does the initial torque demand change?",
      options: [
        {text: "It doubles.", feedback: "Only the damping gain doubles. Its multiplier, the initial rate error, vanishes."},
        {text: "It drops by half.", feedback: "Higher damping resists motion once rate error appears. It cannot reduce an initial correction through a zero rate error."},
        {text: "It stays unchanged.", feedback: "The initial position error, gravity term and zero rate error are the same in both cases."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose the positive total actuator limit is 2 N·m. How much of the desired initial acceleration is available after gravity compensation?",
      options: [
        {text: "All of it.", feedback: "The actuator must also supply 1.5 N·m against gravity. The whole 2 N·m cannot accelerate the inertia."},
        {text: "Half of it.", feedback: "Only 0.5 N·m remains after gravity, compared with the requested 1.0 N·m corrective torque."},
        {text: "One fifth of it.", feedback: "Dividing the available corrective torque by total requested torque mixes two different torque budgets."},
      ],
      correct: 1,
    },
  },
  {
    week: "13", example: 2, after: 1,
    start: {
      prompt: "Take initial travel along +x, with +y to the robot’s left and positive yaw counterclockwise. Which side does the midpoint drift toward under the stated rolling model?",
      options: [
        {text: "Left, toward the shorter left-wheel path.", feedback: "The right wheel travels the larger arc. The turn center lies to the left."},
        {text: "Right, toward the longer right-wheel path.", feedback: "The wheel on the outside of a turn travels farther. It lies opposite the turn center."},
        {text: "Neither, because both distances are positive.", feedback: "Two forward wheel motions can still differ, creating yaw and lateral drift."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "For the shown +0.020 rad yaw, a tool is placed 0.60 m behind the midpoint on the centerline. Relative to midpoint drift, how does its lateral error change from the ideal straight path?",
      options: [
        {text: "It stays equal to the midpoint error.", feedback: "Rotation shifts a point that is longitudinally offset, even if it starts on the centerline."},
        {text: "It increases by about 12 mm.", feedback: "This sign would apply to a point ahead of the midpoint in a left turn."},
        {text: "It decreases by about 12 mm.", feedback: "The rotated negative longitudinal offset contributes −0.60 sin(0.020) m to the lateral coordinate."},
      ],
      correct: 2,
    },
  },
  {
    week: "14", example: 1, after: 2,
    start: {
      prompt: "Consider the planar position Jacobian with both joint columns, evaluated along this prescribed motion. How does a shoulder turn alone affect its signed determinant?",
      options: [
        {text: "It reverses sign when the tip crosses the y-axis.", feedback: "A coordinate changing sign does not reverse the orientation of a rigidly rotating pair of columns."},
        {text: "It preserves the determinant.", feedback: "Both columns rotate together by a proper planar rotation. Its determinant is +1."},
        {text: "It sends the determinant to zero.", feedback: "Holding elbow angle along this path prescribes one rate. It does not remove a column from the full position map."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If the controller interpolated a straight chord between the two positions shown, could it keep that same fixed elbow throughout?",
      options: [
        {text: "No, the chord cuts inside the arc.", feedback: "Distinct points of this circle are joined by a chord inside it. Keeping the elbow fixed restricts the radius to 0.50 m."},
        {text: "Yes, because both endpoints have the same radius.", feedback: "The endpoint constraint does not hold at interior points of the straight segment."},
        {text: "Yes, by changing shoulder speed.", feedback: "Timing can change where the tool lies on its arc at a given time. It cannot turn the arc into a chord."},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
