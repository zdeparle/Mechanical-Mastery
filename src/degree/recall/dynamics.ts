import figures01 from '../figures/returns/dynamics/01'
import figures06 from '../figures/returns/dynamics/06'
import figures07 from '../figures/returns/dynamics/07'
import figures08 from '../figures/returns/dynamics/08'
import figures09 from '../figures/returns/dynamics/09'
import figures10 from '../figures/returns/dynamics/10'
import figures11 from '../figures/returns/dynamics/11'
import figures12 from '../figures/returns/dynamics/12'
import figures14 from '../figures/returns/dynamics/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:2, objective:"Differentiate a fixed-length constraint while retaining the signs of dependent coordinates.",
    checks:[
      decide("Two sliders at positive coordinates (x, 0) and (0, y) are joined by a rigid rod of fixed length. At an instant x = 2y and x increases at speed u. Which vertical velocity is compatible?", [
          ["−u/2","This inverts the instantaneous ratio of the two coordinates."],
          ["−2u","The vertical leg shortens twice as fast as the horizontal leg grows."],
          ["+2u","With both coordinates positive, increasing both would lengthen the link."],
        ], 1, "Write the squared rod length in terms of the two positions.", [
          text("Differentiate x² + y² = L² to get xẋ + yẏ = 0."),
          text("With x = 2y, the vertical velocity must be −2u. The result is valid away from y = 0."),
        ], "The relative velocity of the rod ends is perpendicular to the rod, as a fixed length requires."),
      numerical("A moving guide is at (x, 0), while a fixed eye is at (0, 0.30) m. A taut cable runs straight from the eye to the guide, which is currently at x = 0.40 m and moving right at 0.75 m/s. How fast must the straight cable span lengthen? Positive means payout.",
        "Payout rate", "m/s", .6, .001,
        "Only motion along the instantaneous cable direction changes length.", [
          text("The span length is √(0.40² + 0.30²) = 0.50 m. Differentiate L² = x² + 0.30²."),
          text("The length rate is xẋ/L = 0.40 × 0.75/0.50 = +0.600 m/s."),
        ], "The payout rate is below the guide speed. At x = 0 the first-order length rate would vanish.",
        [[.75, "The guide velocity is horizontal. Project it onto the inclined cable to obtain the span rate."]]),
    ]
  },
  {
    week:"02", anchor:2, objective:"Obtain tangential acceleration from a spatial speed law and combine it with curvature acceleration.",
    checks:[
      numerical("A trolley’s speed satisfies v² = 36 + 8s in SI units along its path, with s in meters increasing in the direction of travel. At s = 3 m the local radius of curvature is 20 m. Find the magnitude of its acceleration.",
        "Acceleration", "m/s²", 5, .005,
        "Differentiate squared speed with respect to path distance to find twice the tangential acceleration.", [
          text("The tangential acceleration is half the slope of v², or 4 m/s². At this station v² = 60 m²/s², giving normal acceleration 60/20 = 3 m/s²."),
          text("The two components are perpendicular. Their combined magnitude is √(4² + 3²) = 5 m/s²."),
        ], "The result must exceed either component and stay below their arithmetic sum.",
        [[7, "Adding the two magnitudes treats the tangent and inward directions as parallel."]]),
      decide("A particle advances along a smooth curved track with nonzero speed. The recorded v² versus path length has a horizontal tangent at a point of finite positive curvature radius. What follows there?", [
          ["Acceleration points inward toward the curvature center.","The tangential component vanishes while the normal component remains positive."],
          ["Acceleration vanishes because speed is locally stationary.","Even at constant speed, turning the velocity requires acceleration."],
          ["Acceleration is tangent to the track.","The zero spatial derivative of v² rules out a tangential component here."],
        ], 0, "Separate a change in speed from a change in direction.", [
          text("The derivative of v² with respect to path distance equals twice the tangential acceleration."),
          text("It is zero here. The inward term v²/R is positive because the speed and curvature are nonzero."),
        ], "On a straight segment the curvature term would vanish too."),
    ]
  },
  {
    week:"03", anchor:3, objective:"Use angular momentum conservation without assuming mechanical energy is fixed under a radial pull.",
    checks:[
      decide("A small sliding mass moves outward on a smooth horizontal table. Its only horizontal force comes from a stretched ideal spring pinned at a fixed center. The spring is pulling inward and the mass also has a nonzero transverse speed. During this outward motion, what happens to the mass’s angular momentum about the center and its kinetic energy?", [
          ["Angular momentum and kinetic energy both stay fixed.", "The spring stores more energy as its extension grows. Include that storage when stating an energy conservation law."],
          ["Angular momentum rises while kinetic energy falls.", "The spring acts through the center, so it cannot increase the angular momentum there."],
          ["Angular momentum stays fixed while kinetic energy falls.", "The inward force has no lever arm about the center and does negative work on the mass."],
        ], 2, "Compare the spring’s moment arm with the direction of motion along the spring.", [
          text("The force points opposite the radial position vector. The torque about the center vanishes, so the angular momentum is constant."),
          text("The radial velocity points out while the force points in. Their scalar product is negative. The mass loses kinetic energy as the spring gains elastic energy."),
        ],
        "At a turning point of the radius the radial speed vanishes. The spring then does zero instantaneous work even if the mass is moving sideways."),
      numerical("A small mass slides under a central force in a fixed plane. At radius 0.60 m its angular velocity is −3 rad/s, with counterclockwise positive. At radius 0.45 m what is its signed transverse velocity component? The mass stays constant.",
        "Transverse velocity", "m/s", -2.4, .005,
        "Write angular momentum per unit mass once with angular velocity and once with transverse velocity.", [
          text("Initially the specific angular momentum is 0.60² × (−3) = −1.08 m²/s."),
          text("At the new radius divide by 0.45 m to obtain −2.40 m/s. The radial velocity is irrelevant to this moment."),
        ], "The direction stays clockwise and transverse speed grows as radius shrinks.",
        [[-1.35, "This holds angular velocity fixed. The conserved product here is radius squared times angular velocity."]]),
    ]
  },
  {
    week:"04", anchor:3, objective:"Apply force and power limits together, including resistance, to predict acceleration.",
    checks:[
      {...numerical("A level-track drive can exert at most 450 N and supply at most 1.80 kW of forward mechanical power. At 6 m/s the moving mass is 100 kg and the opposing force is 80 N. What is the greatest instantaneous forward acceleration? Assume the drive can reach either ceiling when the other permits it. Neglect rotating inertia.",
        "Acceleration", "m/s²", 2.2, 0,
        "Convert the power limit into a force at the given speed.", [
          text("At 6 m/s the power ceiling permits 1800/6 = 300 N, below the 450 N force limit."),
          text("The available net force is 300 − 80 = 220 N. Divide by 100 kg to obtain 2.20 m/s²."),
        ],
        "At 450 N and this speed the drive would need 2.70 kW, exceeding its rating.",
        [[3.7, "Using the full force limit at 6 m/s exceeds the specified power ceiling."]]),context:"specified limit",
        limitFeedback:{
          below:"Recover the required thrust by adding resistance to mass times acceleration. This value still leaves room under both drive ceilings.",
          above:"Multiply the thrust needed at this acceleration by track speed. The required mechanical power exceeds the rating.",
        }},
      decide("A drive has constant positive force and mechanical power ceilings. It is commanded to deliver its maximum permissible forward force at each positive speed with no other limiting effects. What happens as speed passes above power ceiling divided by force ceiling?", [
          ["Drive force falls inversely with speed.","At higher speeds the power constraint becomes the tighter of the two."],
          ["Drive force stays at its low-speed limit.","At that force, required power would exceed the ceiling."],
          ["Drive force increases in proportion to speed.","A growing force would make power grow even faster."],
        ], 0, "Compare the force limit with available power divided by speed.", [
          text("At the crossover the product of force ceiling and speed equals the power ceiling."),
          text("Above it, allowable force equals the power ceiling divided by speed. Doubling speed halves the permitted force in this region."),
        ], "As speed approaches zero the force ceiling prevents an infinite command."),
    ]
  },
  {
    week:"05", anchor:4, objective:"Account for incoming momentum in a vehicle that collects material while moving.",
    checks:[
      decide("A horizontal cart collects material falling from a conveyor. The incoming material already has exactly the same horizontal velocity as the cart. The cart has no external horizontal force and the load sticks. What happens to cart speed?", [
          ["It falls as mass increases.","The entering material brings in horizontal momentum with its mass."],
          ["It stays fixed.","The incoming material requires no change of horizontal velocity to join the cart."],
          ["It rises as momentum enters.","The added momentum is exactly what is required for the additional mass at the same speed."],
        ], 1, "Compare incoming velocity with the velocity required after capture.", [
          text("An added mass dm already brings horizontal momentum v dm. The combined mass increases by dm."),
          text("Dividing the combined horizontal momentum by m + dm returns the same speed v. Vertical momentum exchange is a separate issue."),
        ], "Collecting material with zero horizontal velocity would reduce speed instead."),
      numerical("A cart moves right at 4 m/s and collects 8 kg/s of material moving left at 1 m/s just before capture. All incoming mass sticks. Neglect rolling resistance. What signed external horizontal force maintains constant speed? Right is positive.",
        "Applied force", "N", 40, .01,
        "Find how much horizontal momentum each incoming kilogram gains.", [
          text("The captured material changes horizontal velocity from −1 to +4 m/s, a gain of 5 m/s."),
          text("At 8 kg/s the needed momentum transfer is 8 × 5 = 40 N. The applied force must supply +40 N."),
        ], "Incoming material moving at the cart’s own speed would require zero capture force.",
        [[32, "This assumes zero incoming horizontal velocity. The leftward motion must also be reversed."]]),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:3, objective:"Reconstruct rigid-body velocity from one known point and the angular velocity.",
    checks:[
      numerical("A plate rotates at +5 rad/s, counterclockwise positive, while point A moves at (+0.40, −0.10) m/s. Point B lies 120 mm right and 60 mm above A. What is the signed horizontal velocity of B, with right positive?",
        "Horizontal velocity", "m/s", .1, .0005,
        "A point above A moves left relative to A during positive rotation.", [
          text("The horizontal component of the relative velocity is −ω times the vertical separation, or −5 × 0.060 = −0.300 m/s."),
          text("Add A’s +0.400 m/s to get B’s horizontal velocity +0.100 m/s."),
        ], "The relative velocity (−0.30, +0.60) m/s is perpendicular to the line AB.",
        [[-.3, "This is the horizontal velocity relative to A. The entire reference point also translates right."]]),
      decide("Two dots on a rigid plate move in the xy plane. At one instant B is 160 mm right and 120 mm above A. A tracker reports velocity of B minus velocity of A as (+0.15, −0.20) m/s, with right and up positive. What do you conclude about the motion?", [
          ["The plate is translating without rotating.", "Translation alone gives zero velocity difference, even when both dots move rapidly."],
          ["The readings would require the distance AB to change.", "Check the projection along AB. The two contributions cancel."],
          ["The plate is rotating clockwise.", "The relative velocity is perpendicular to AB and points right and down."],
        ], 2, "Subtracting the velocities removes any translation. What direction would positive rotation give B relative to A?", [
          text("The product sum 0.160 × 0.15 + 0.120 × (−0.20) is zero. No stretching is required."),
          text("The vertical component of the relative velocity equals angular velocity times horizontal separation. With counterclockwise positive, the angular velocity is −0.20/0.160 = −1.25 rad/s."),
        ],
        "The horizontal component is −(−1.25) × 0.120 = +0.15 m/s. Both components give the same sense of rotation."),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Include the signed Coriolis acceleration of a slider in a rotating radial slot.",
    checks:[
      decide("A radial slot points right at the instant considered. It rotates counterclockwise at constant positive angular velocity about a fixed center. A slider moves inward at constant speed relative to the slot. Which direction is the transverse acceleration?", [
          ["Downward","The angular velocity points out of the plane and the relative velocity points left."],
          ["Upward","That sign would apply to outward sliding during counterclockwise rotation."],
          ["Zero","Constant angular speed removes angular acceleration but leaves the Coriolis term."],
        ], 0, "At this instant the positive transverse direction is upward. What is the sign of the radial speed?", [
          text("The transverse acceleration is r times angular acceleration plus twice angular velocity times radial speed."),
          text("The first term is zero. A negative radial speed makes the second term negative, or downward here."),
        ], "Reversing either rotation or sliding reverses the transverse component. Reversing both preserves it."),
      numerical("A radial guide at radius 0.25 m rotates with angular velocity +6 rad/s and angular acceleration −4 rad/s². A collar moves outward at 0.30 m/s relative to the guide. What is its signed transverse acceleration in the direction of increasing angle? The pivot is fixed.",
        "Transverse acceleration", "m/s²", 2.6, .005,
        "There is one contribution from angular acceleration and another from changing radius.", [
          text("The angular contribution is 0.25 × (−4) = −1.00 m/s². The Coriolis contribution is 2 × 0.30 × 6 = +3.60 m/s²."),
          text("Their sum is +2.60 m/s². The centripetal acceleration belongs to the radial component."),
        ], "The positive sign is possible even while the guide’s spin rate is decreasing.",
        [[.8, "Differentiating only the transverse speed rω misses the transverse effect of the rotating radial basis."]]),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:4, objective:"Compute inertia after material removal using the removed mass’s moment about the correct axis.",
    checks:[
      numerical("A plate originally has inertia 0.48 kg·m² about a fixed axis perpendicular to it. Cutting a circular hole removes a uniform disk of mass 0.60 kg and radius 0.10 m. The hole center is 0.40 m from the axis. Find the remaining inertia about that same fixed axis.",
        "Remaining inertia", "kg·m²", .381, .0001,
        "Find the removed disk’s moment about the plate axis before subtracting.", [
          text("The disk’s own central moment is 0.60 × 0.10²/2 = 0.003 kg·m². The offset adds 0.60 × 0.40² = 0.096 kg·m²."),
          text("Subtract their sum from 0.48 to obtain 0.381 kg·m²."),
        ], "Treating the disk as a point at its center would leave 0.384 kg·m², slightly too large.",
        [[.477, "This subtracts the disk’s central inertia alone, leaving the much larger offset contribution in the plate."]]),
      decide("A thin uniform plate permits identical small circular holes to be cut at two different radii from a fixed spin axis normal to the plate. Which single cut decreases inertia about that axis more?", [
          ["The closer hole because it leaves less central material.","A unit of mass near the center has less leverage in the inertia integral."],
          ["The farther hole because its mass has a larger offset term.","The removed disks have equal central inertia but different squared center distances."],
          ["Both cuts remove the same inertia because the masses match.","Equal mass alone does not fix its distribution around the spin axis."],
        ], 1, "Compare the same removed disk translated to each center location.", [
          text("For a disk mass m at center distance d, the removed inertia is its centroidal moment plus md²."),
          text("The centroidal terms match. Increasing d increases the removed moment and decreases the remaining moment."),
        ], "This comparison keeps the original axis fixed. A new axis through the altered centroid would need a separate calculation."),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:4, objective:"Transfer a moment balance to an accelerating material point without dropping the translation term.",
    checks:[
      numerical("On a rigid planar link the mass center is 0.25 m right of material point A. The mass is 4 kg, inertia about A is 0.60 kg·m², angular acceleration is −2 rad/s², and A accelerates upward at 3 m/s². Find the signed sum of external moments about A, counterclockwise positive.",
        "Net moment", "N·m", 1.8, .005,
        "A is accelerating. Its transverse acceleration contributes to the moment equation.", [
          text("The rotational term is 0.60 × (−2) = −1.20 N·m. The moment from A’s acceleration is 0.25 × 4 × 3 = +3.00 N·m."),
          text("Add the signed contributions to get +1.80 N·m. Centripetal acceleration along the link gives no moment about A."),
        ], "The center has vertical acceleration 3 − 0.5 = 2.5 m/s². Its own inertia is 0.35 kg·m², giving the same total −0.70 + 2.50.",
        [[-1.2, "Using inertia about A times angular acceleration alone omits the upward acceleration of A."]]),
      decide("A rolling wheel has zero instantaneous velocity at the material point touching a stationary floor. For a general rigid planar body, what condition actually allows the equation ΣMₐ = Iₐα about a material point A away from its mass center G?", [
          ["A has zero instantaneous velocity.","A point can have zero velocity and nonzero transverse acceleration."],
          ["The body has constant angular speed.","That removes angular acceleration but may leave a moment from translation."],
          ["A’s acceleration has no component perpendicular to AG.","The cross product of the center offset and the acceleration of A then vanishes."],
        ], 2, "Inspect the translational correction in a moment transfer to A.", [
          text("For a material point A the additional term is the offset from A to G crossed with mass times the acceleration of A."),
          text("The term is zero for zero acceleration or an acceleration along AG. Velocity alone cannot decide this."),
        ], "A translating plate starting from rest can have a nonzero net moment about an off-center point even when angular speed stays zero."),
    ]
  },
  {
    drawings:figures10,
    week:"10", anchor:4, objective:"Compute the contact-point slip velocity before assigning kinetic friction direction.",
    checks:[
      decide("A wheel center moves right at 2 m/s above a stationary level floor. Clockwise spin makes the lowest point move left at 3 m/s relative to the center. Contact is sliding. Which way does kinetic friction act on the wheel?", [
          ["Right","The contact material slips left relative to the floor."],
          ["Left","Left would oppose the center’s motion, but the contact point itself moves left."],
          ["Neither direction because the wheel is rotating","Rotation can coexist with slip. The contact velocity is nonzero here."],
        ], 0, "Add the translational and relative velocities at the bottom.", [
          text("The contact velocity in the floor frame is +2 − 3 = −1 m/s, so the tire surface slides left."),
          text("Kinetic friction on the wheel acts right. Its direction can match the center velocity while opposing local slip."),
        ], "The wheel exerts an equal leftward friction force on the floor."),
      numerical("A rigid roller of radius 75 mm touches two parallel horizontal belts, one above it and one below. The upper belt runs at +0.70 m/s and the lower at −0.20 m/s, right positive. The center is free to translate. If neither contact slips, what is the signed angular velocity of the roller, counterclockwise positive?",
        "Angular velocity", "rad/s", -6, 0.002,
        "Assign one unknown horizontal velocity to the center. What happens to that term when you subtract the two contact velocities?", [
          text("With center speed v signed to the right, the upper contact has velocity v − Rω and the lower has v + Rω. Each must match its own belt."),
          text("Lower minus upper gives 2Rω = −0.20 − 0.70 = −0.90 m/s. The contact spacing is 0.150 m, so ω = −6 rad/s, clockwise."),
        ],
        "The center velocity is the mean, +0.25 m/s. Adding and subtracting the 0.45 m/s rim speed recovers the two signed belt velocities.",
        [[-12, "The two belt speeds differ across the full diameter. Dividing by the radius alone would give twice the needed spin."]]),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:2, objective:"Use angular impulse about a fixed bearing while accounting for which impulses carry a moment.",
    checks:[
      numerical("A planar rotor has inertia 0.25 kg·m² about its fixed ideal axle and initially turns at +4 rad/s. A horizontal impulse of 8 N·s to the right acts 0.20 m above the axle. Other impulses have zero moment about the axle. Find the final angular velocity, counterclockwise positive.",
        "Angular velocity", "rad/s", -2.4, .005,
        "The impulse above the axle gives a clockwise angular impulse.", [
          text("Initial angular momentum is +1.00 N·m·s. The applied angular impulse is −0.20 × 8 = −1.60 N·m·s."),
          text("Final angular momentum is −0.60 N·m·s. Divide by 0.25 kg·m² to get −2.40 rad/s."),
        ], "A 5 N·s impulse at this height would stop the rotor. The larger pulse reverses it.",
        [[-6.4, "This is the change in angular velocity. The rotor already had +4 rad/s before the impulse."]]),
      decide("A small latch hits a stationary arm and stays attached. The arm rotates about a fixed frictionless pin. During the short impact the only significant external impulse on the combined system is at that pin. Which quantity is conserved across impact?", [
          ["Total linear momentum","The pin can supply a nonzero external linear impulse."],
          ["Angular momentum about the pin","The external impulse has zero arm about the fixed pin."],
          ["Total kinetic energy","Sticking permits energy loss through deformation and other internal processes."],
        ], 1, "Which moment center eliminates the external impulse?", [
          text("Treat the arm and latch together so their mutual contact impulses cancel."),
          text("The pin impulse can change linear momentum. Its angular impulse about the pin is zero, so the total angular momentum there is conserved."),
        ], "The captured latch contributes to the final inertia. Leaving it out could give the right conserved quantity but the wrong speed."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:3, objective:"Use the change in direction of angular momentum to infer torque and distinguish the reaction.",
    checks:[
      decide("A rotor at a stationary center has angular momentum along +x. Its angular momentum vector turns at constant magnitude about +z in the positive right-handed sense. Only the mount applies a moment about the center. Which way does the mount’s torque on the rotor point?", [
          ["Along +x","An axial torque would change angular momentum magnitude at this instant."],
          ["Along −y","That is the reaction exerted back on the mount."],
          ["Along +y","The vector derivative follows positive z crossed with positive x."],
        ], 2, "Which direction does the tip of the vector start moving?", [
          text("The required moment is the inertial derivative of angular momentum. For steady turning of a vector this is the turning-rate vector crossed with the angular momentum."),
          text("Positive z crossed with positive x gives positive y. The rotor applies the opposite moment to its mount."),
        ], "The derivative is perpendicular to angular momentum, consistent with constant magnitude."),
      numerical("A supported rotor has angular momentum 18 N·m·s at a fixed center. That vector maintains a 30° angle with the vertical while turning about the vertical at 2 rad/s with constant magnitude. What net torque magnitude is needed about the center?",
        "Torque", "N·m", 18, .01,
        "Only the component perpendicular to the vertical turns in a circle.", [
          text("The horizontal projection of angular momentum is 18 sin 30° = 9 N·m·s."),
          text("Multiplying the radius of the vector-tip circle by 2 rad/s gives 18 N·m of net torque."),
        ], "When the vector points exactly along the vertical, the same turning rate would give no change of direction.",
        [[36, "Multiplying by the full magnitude assumes the angular momentum is perpendicular to the turning axis."]]),
    ]
  },
  {
    week:"13", anchor:2, objective:"Reflect inertia and stiffness into one generalized coordinate using the squares of motion ratios.",
    checks:[
      numerical("An ideal linkage makes a 2 kg slider move at three times the speed of a 5 kg slider. Use the 5 kg slider’s displacement as coordinate q. The links have negligible mass. What effective mass multiplies half the square of the coordinate speed in total kinetic energy?",
        "Effective mass", "kg", 23, .005,
        "Write both kinetic energies using the same speed.", [
          text("The slower slider contributes 5 times half the squared coordinate speed. The faster one contributes 2 × 3² = 18 times the same factor."),
          text("The effective mass is 5 + 18 = 23 kg."),
        ], "At coordinate speed 1 m/s the actual kinetic energy is 2.5 + 9 = 11.5 J, exactly half the effective mass times the squared speed.",
        [[11, "A linear speed ratio applies to velocity. Kinetic energy contains its square."]]),
      decide("A massless lever imposes a signed spring extension of −2q for generalized displacement q. The linear spring has stiffness k in both tension and compression and is relaxed at q = 0. What is the equivalent stiffness in q?", [
          ["4k","The spring energy uses the square of its signed extension ratio."],
          ["2k","This counts the extension ratio once and misses the change in mechanical leverage."],
          ["−2k","The motion reversal does not turn a relaxed positive spring into negative stored energy."],
        ], 0, "Equate spring energy before and after the coordinate change.", [
          text("The physical energy is k(−2q)²/2 = 2kq². The equivalent form is kₑq²/2."),
          text("Matching coefficients gives kₑ = 4k. Reversing the sign of q does not change this energy."),
        ], "The generalized restoring force is −4kq and points back toward zero."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:2, objective:"Translate signed yoke force to crank torque using the instantaneous displacement derivative.",
    checks:[
      decide("An ideal balanced crank drives a frictionless translating yoke with x = r cos θ. At θ = 0 the pin pushes the yoke horizontally with nonzero force. Angular speed is constant and no other drive load acts. What is the required shaft torque at that instant?", [
          ["Maximum magnitude because pin force is nonzero","The line of force passes through the shaft at this position."],
          ["Zero despite nonzero bearing load","The moment arm and yoke velocity both vanish at this dead center."],
          ["Equal in magnitude to force times crank radius","The full radius acts as a moment arm only when perpendicular to the force."],
        ], 1, "Where is the pin relative to the shaft when θ is zero?", [
          text("The torque required to supply the yoke force is the force times dx/dθ. Here dx/dθ = −r sin θ."),
          text("At zero angle the derivative vanishes. The pin can still load the bearings because it transmits a radial force."),
        ], "Mechanical power to the yoke is also zero because its instantaneous velocity vanishes."),
      numerical("A balanced crank drives a frictionless yoke with x = 0.080 cos θ in meters. At θ = 210° it turns steadily counterclockwise, and the shaft meter records a drive torque of −6.0 N·m. No other shaft loads act. What signed force is the pin applying to the yoke along x?",
        "Pin force", "N", -150, .05,
        "Use power balance. Express the yoke speed as a multiple of the shaft speed.", [
          text("The displacement derivative is −0.080 sin 210° = +0.040 m per radian. The yoke therefore moves toward positive x."),
          text("Equate drive and transmitted power. Dividing −6.0 N·m by +0.040 m per radian gives −150 N on the yoke."),
        ], "The pin opposes the positive yoke velocity. The negative reading means the drive absorbs power at that instant.",
        [[150, "This is the opposite force, applied by the yoke to the crank. The requested force acts on the translating yoke."]]),
    ]
  },
] satisfies RecallPair[]
