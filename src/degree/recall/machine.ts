import figures03 from '../figures/returns/machine/03'
import figures07 from '../figures/returns/machine/07'
import figures08 from '../figures/returns/machine/08'
import figures14 from '../figures/returns/machine/14'
import {reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Determine drive force from signed acceleration and the actual direction of resistance throughout a move.",
    checks:[
      decide("A conveyor carriage is still moving left when a commanded stop begins. Left is negative. Drag opposes motion and its magnitude is smaller than the force needed for the prescribed deceleration. In which direction must the drive act?", [
          ["Right, adding to the drag","The required acceleration is positive and drag supplies only part of it."],
          ["Left, opposing the drag","This would weaken the rightward net force just when additional braking is needed."],
          ["Neither, since the drive is at a stop command","A zero target speed says little about the force needed before the carriage stops."],
        ], 0, "Follow the sign of velocity separately from the sign of acceleration.", [
          text("Slowing leftward motion requires rightward acceleration. The drag already points right while the carriage moves left."),
          text("Subtract the available drag from the required rightward resultant. By assumption a positive drive contribution remains."),
        ], "If drag alone exceeded the required resultant, a leftward drive could soften the stop."),
      numerical("A 16 kg horizontal slide moves right at the start of braking. A constant 12 N resistance acts against the motion. Right is positive. What signed drive force gives acceleration −2.5 m/s² while motion is still rightward?",
        "Drive force", "N", -28, .02,
        "Place the resistance on the same force balance as the unknown drive.", [
          text("The required net force is −40 N. During rightward travel the signed resistance is −12 N."),
          text("Write Fdrive − 12 = −40 in newtons. The drive contributes −28 N."),
        ], "Both the drive and the resistance are absorbing mechanical power during this part of the stroke.",
        [[-52, "This would assign resistance a rightward sign. The slide is still moving right, so resistance already contributes to braking."]]),
    ]
  },
  {
    week:"02", anchor:1, objective:"Keep fixed and adjustable loads separate when a calculated margin applies to just one part of the demand.",
    checks:[
      {...numerical("Assembly leaves a tensile stress of 32 MPa in a link. A reversible test load adds ±55 MPa at unit load factor. For linear superposition and equal tensile and compressive allowable magnitudes of 120 MPa, find the largest nonnegative factor multiplying only the test load.",
        "Load factor", "", 1.6, 0,
        "Apply the allowable to both ends of the stress cycle.", [
          text("At factor λ the endpoints are 32 + 55λ and 32 − 55λ MPa. The tensile endpoint reaches +120 MPa first."),
          text("The governing bound is (120 − 32)/55 = 1.60. The other bound is (120 + 32)/55, which is larger."),
        ],
        "At the selected factor the other endpoint is −56 MPa, well within the assumed compressive limit.",
        [[1.3793103448275863, "This ratio scales the assembly stress with the test load. Assembly stress stays fixed here."]]),context:"specified limit",
        limitFeedback:{
          below:"There is tensile reserve at the positive load peak. Check whether both load signs allow a larger multiplier.",
          above:"The positive peak exceeds the allowable stress. Keep the assembly stress fixed and scale only the reversible term.",
        }},
      decide("At nominal duty a bonded tie section has −80 MPa from assembly and +60 MPa from the drive, using tension positive. The clamp contribution stays fixed while the drive effort doubles. Under linear superposition, how does the section stress change?", [
          ["It becomes −40 MPa.","Doubling the combined initial result doubles the clamp contribution as well."],
          ["It stays in compression at −20 MPa.","The new drive demand increases the tensile component by 60 MPa."],
          ["It crosses into tension at +40 MPa.","Only the drive term doubles. Its 120 MPa now exceeds the fixed compression magnitude."],
        ], 2, "Mark the load terms that follow the change in duty.", [
          text("The nominal section stress is −20 MPa. Doubling only the drive adds another +60 MPa."),
          text("This gives +40 MPa. A compression-only contact would call for a different model once the load reversed."),
        ], "Net compression vanishes already at a drive factor of 80/60, before the proposed doubling."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:1, objective:"Distinguish mean coil diameter from envelope dimensions when comparing compression spring rates.",
    checks:[
      numerical("Two close-coiled linear springs share wire diameter 3 mm, active turn count and shear modulus. Spring A has outside diameter 27 mm and B has outside diameter 33 mm. Find the rate ratio kB/kA using the round-wire torsion model.",
        "Rate ratio", "", .512, .0005,
        "Which diameter describes the path of the wire centerline?", [
          text("Subtract one wire diameter to obtain mean diameters of 24 and 30 mm. With other factors fixed the rate scales as the inverse cube of mean diameter."),
          text("The required ratio is (24/30)³ = 0.512."),
        ], "The larger coil is more compliant, so its rate must be below the original rate.",
        [[(27/33)**3, "This ratio cubes the outside diameters. The wire centerline sits half a wire diameter inside the outer surface on each side."]]),
      decide("Two round-wire compression springs share a fixed outside diameter and the same number of active turns. Wire becomes thicker in the second spring. Ignore end effects and coil contact, and keep the material the same. How does the smaller mean diameter affect the rate change from thicker wire?", [
          ["It partly offsets the increase.","Decreasing mean diameter raises the rate under this model."],
          ["It reinforces the increase.","Both the larger wire fourth power and the smaller mean-diameter cube raise rate."],
          ["It leaves the wire-only prediction exact.","Fixed outside diameter forces the wire centerline to move inward as wire diameter grows."],
        ], 1, "Express mean diameter in terms of the fixed envelope and wire size.", [
          text("Within this model the rate is proportional to wire diameter to the fourth power divided by mean diameter cubed."),
          text("At fixed outside diameter a thicker wire shrinks the mean diameter. Both changes increase stiffness."),
        ], "Holding the mean diameter fixed instead would isolate the fourth-power contribution."),
    ]
  },
  {
    week:"04", anchor:3, objective:"Carry a preload adjustment into both mean and alternating stress before applying a stated fatigue screen.",
    checks:[
      decide("A linear spring works between two fixed positions with no clearance or coil contact. A shim adds the same positive stress increment to both extrema. A preliminary screen adds the alternating shear divided by A and mean shear divided by B, both scales positive. What happens to utilization?", [
          ["It falls because preload suppresses reversal.","The fixed displacement range still produces the same shear range."],
          ["It is unchanged because amplitude is fixed.","Mean stress enters the specified rule separately and has increased."],
          ["It rises by the stress increment divided by B.","The shift raises the midpoint and preserves the half-range."],
        ], 2, "Translate both ends of the shear cycle by the same amount.", [
          text("Adding a constant to both extrema cancels in their difference and adds that constant to their average."),
          text("The alternating term stays fixed. The mean term increases by the added stress divided by B."),
        ], "If the rule considered amplitude alone, this shift would have no effect under the fixed-stroke assumptions."),
      {...numerical("A compression spring cycles between corrected shear stresses of 60 and 180 MPa. A shim increases both endpoints by the same amount. The screening rule is τₐ/(150 MPa) + τₘ/(300 MPa) ≤ 1. Assuming contact is maintained with ample travel, what maximum equal increase passes this screen?",
        "Allowable stress increase", "MPa", 60, 0,
        "Hold the half-range fixed as you move the midpoint.", [
          text("The initial amplitude is 60 MPa and the midpoint is 120 MPa. The initial utilization is 0.40 + 0.40 = 0.80."),
          text("Only the mean term grows. A budget of 0.20 on the 300 MPa scale permits another 60 MPa."),
        ],
        "The revised cycle from 120 to 240 MPa has unchanged amplitude and a mean of 180 MPa. Utilization is one.",
        [[30, "The 150 MPa divisor belongs to alternating stress. An equal shift at both ends increases only the mean."]]),context:"specified limit",
        limitFeedback:{
          below:"The criterion still leaves space for a larger mean stress. Recheck what a common endpoint shift does to the amplitude.",
          above:"That shift pushes the screening sum above one. Rebuild the mean from the shifted endpoints and leave the range fixed.",
        }},
    ]
  },
  {
    week:"05", anchor:4, objective:"Use bolt stretch and stack compression together when converting settlement into lost preload.",
    checks:[
      numerical("An ideal bolt and its clamped members have axial stiffnesses of 120 and 360 kN/mm respectively. After tightening, preload falls from 18 to 15.3 kN solely because the stack settles. The joint remains closed. Find the permanent settlement.",
        "Settlement", "μm", 30, .01,
        "For the same force loss, both elastic length changes recover.", [
          text("The 2.7 kN loss recovers 2.7/120 = 0.0225 mm of bolt stretch and 2.7/360 = 0.0075 mm of stack compression."),
          text("The lost interference is their sum, 0.030 mm or 30 μm."),
        ], "The series stiffness is 90 kN/mm. Multiplying by 0.030 mm reproduces the 2.7 kN loss.",
        [[22.5, "This is the recovered bolt elongation alone. The clamped stack also springs back."]]),
      decide("A longer grip makes a bolt more compliant. The stack stiffness, initial preload and small permanent seating displacement are unchanged. With contact retained, how does the resulting preload loss compare?", [
          ["It increases with the added bolt stretch.","More elastic travel is available per unit force change, so a given lost length changes force less."],
          ["It decreases.","The sum of the two compliances grows, lowering the effective stiffness acting on settlement."],
          ["It stays fixed for the same initial force.","The initial force sets the starting point. The local force change depends on the combined compliance."],
        ], 1, "Imagine losing the same amount of imposed interference on two different force–displacement curves.", [
          text("Settlement equals the reduction in preload times the sum of bolt and member compliances."),
          text("Larger bolt compliance makes a smaller force reduction sufficient to recover the same length."),
        ], "The conclusion concerns settlement sensitivity alone. External load sharing changes too."),
    ]
  },
  {
    week:"06", anchor:2, objective:"Switch the bolt-load model when the members separate during a tensile cycle.",
    checks:[
      decide("A centered joint has one bolt, no prying and no remaining compression after opening. Only the bolt bridges the separated members. An additional 1 kN of axial pull is applied while the gap remains open. How much additional bolt tension results in static equilibrium?", [
          ["1 kN","Every increment now crosses the gap through the bolt."],
          ["The closed-joint stiffness fraction times 1 kN","The member compression that shared the change is already zero."],
          ["Zero because the bolt has reached separation load","Separation ends the closed-contact relation. It does not cap bolt tension."],
        ], 0, "Make a free-body cut through the open gap.", [
          text("With contact lost, no member compression force crosses that cut. The bolt alone balances the applied pull."),
          text("An extra 1 kN of applied pull therefore adds a full 1 kN to bolt force."),
        ], "In the closed state some of that increment could instead reduce compression."),
      numerical("A centered bolt sees a quasistatic separating pull between 5 and 23 kN. The faces remain compressed at the low end. At the high end they are apart and only the bolt bridges the gap. The measured bolt-force amplitude is 4.25 kN. In the closed branch each added kilonewton of pull adds 0.30 kN to bolt tension. With elastic response and no prying, recover the bolt preload at zero pull.",
        "Retained preload", "kN", 13, 0.002,
        "Which end of the cycle determines bolt force directly from equilibrium? Convert the amplitude into a full range.", [
          text("At 23 kN of pull the separated joint has no contact force. The bolt carries 23 kN."),
          text("The bolt-force range is twice 4.25 kN. At the low end the bolt carries 23 − 8.50 = 14.50 kN."),
          text("At 5 kN of pull the closed branch adds 0.30 × 5 = 1.50 kN to the preload. The retained preload is 14.50 − 1.50 = 13 kN."),
        ],
        "The inferred separation load is 13/0.70 ≈ 18.57 kN, between the two imposed loads as observed.",
        [[17.25, "This treats 4.25 kN as the full range. Amplitude measures the distance from the midpoint to one extreme."]]),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Add direct and torsional fastener loads as signed vectors at each engaged location.",
    checks:[
      numerical("An ideal rigid plate transmits a +600 N horizontal force through the origin and a +48 N·m counterclockwise couple to two identical engaged bolts at (0, ±60) mm. Neglect friction. With right positive, find the signed horizontal force the plate transmits to the upper bolt.",
        "Upper force", "N", -100, .05,
        "A positive couple needs a leftward force at the upper bolt.", [
          text("Direct force contributes +300 N per bolt. The couple alone requires opposite forces of 48/0.120 = 400 N each."),
          text("At the upper bolt the couple contribution is −400 N. The total is +300 − 400 = −100 N."),
        ], "The lower bolt gets +700 N. The two forces sum to +600 N and their moments give +48 N·m.",
        [[700, "This adds both contributions in the same direction, as occurs at the lower bolt. At the upper location the positive couple acts left."]]),
      decide("Four identical engaged bolts lie at the corners of a square. A rigid plate applies a pure in-plane couple about the group center. Use linear isotropic bolt stiffness, small rotation and no friction. Which force pattern is compatible?", [
          ["Equal parallel forces at all four corners","This pattern carries a nonzero resultant and no moment about the center."],
          ["Equal forces directed inward toward the center","Each radial line passes through the center. Its moment about that point vanishes."],
          ["Equal tangential forces in a common rotational sense","A small rotation moves each corner perpendicular to its radius. All four radii are equal."],
        ], 2, "Imagine the small motion of the plate if its center stays fixed.", [
          text("For a small common rotation, corner displacement magnitude is the rotation times radius. Its direction is tangential."),
          text("Equal isotropic stiffness gives equal tangential force magnitudes. Opposite corners have opposite vectors, canceling the total force."),
        ], "Their moments add, giving four times one force times the common radius."),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:4, objective:"Convert total transverse slot clearance into one-sided angular play and remote point error.",
    checks:[
      decide("A planar cover can only rotate about a zero-play pivot. A second pin runs in a radial slot without end contact. Total cross-slot clearance stays fixed. The designer doubles the distance from pivot to second pin. What happens to the small angular play from the centered position?", [
          ["It halves.","The same one-sided clearance permits half the angle at double the radius."],
          ["It doubles.","At a fixed angle the displacement doubles. At a fixed displacement the angle decreases."],
          ["It is unchanged.","The linear clearance remains fixed, but its conversion to angle depends on pin spacing."],
        ], 0, "Work with transverse displacement at the second pin.", [
          text("From center the available displacement is half the total clearance. For small angles this equals pin spacing times rotation magnitude."),
          text("Doubling the spacing divides the limiting angle by two."),
        ], "At a remote point with unchanged radius, the rotation-induced displacement also halves."),
      numerical("A rigid arm pivots about a fixed pin with no play. A second locating pin 120 mm away is centered in a radial slot with 0.080 mm total transverse clearance. Slot ends do not engage. A probe lies 450 mm from the pivot on the same radial line. Under small yaw, find the largest one-sided transverse probe shift.",
        "Probe shift", "mm", .15, .0003,
        "Use half the cross-slot clearance before applying the ratio of lever arms.", [
          text("From center the locating pin can travel 0.040 mm to either wall. The limiting small angle is 0.040/120 radians."),
          text("Multiply by 450 mm to get 0.150 mm at the probe."),
        ], "The wall-to-wall probe range is twice this one-sided value, or 0.300 mm.",
        [[.30, "This is the full span between opposite limiting positions. The starting pin is centered."]]),
    ]
  },
  {
    week:"09", anchor:3, objective:"Separate angular momentum conservation from mechanical energy loss when a clutch synchronizes two rotors.",
    checks:[
      decide("An isolated slipping clutch brings two free coaxial rotors to one speed. Both original angular velocities are increased by the same 20 rad/s, with unchanged inertias and no external torque. How does the total frictional loss during synchronization change?", [
          ["It increases because initial kinetic energy increases.","The final co-rotating energy also changes. The slip loss depends on the initial relative speed."],
          ["It stays the same.","Adding the same speed to both rotors leaves their relative motion unchanged."],
          ["It falls because synchronism occurs at a higher speed.","The common speed alone does not determine how much relative kinetic energy must be removed."],
        ], 1, "Compare the relative speed before and after the common increment.", [
          text("Angular momentum fixes a final speed equal to the inertia-weighted average. Adding 20 rad/s shifts that average by 20 rad/s too."),
          text("The kinetic energy lost depends on the inertia combination and the squared difference of the two initial angular velocities. That difference has not changed."),
        ], "If the shafts already matched, synchronization would dissipate nothing at any common speed."),
      numerical("Two isolated coaxial rotors have inertias 0.10 and 0.30 kg·m². The first spins at +80 rad/s and the second is stationary. An ideal friction clutch brings them to one speed with no external torque or other losses. Find the mechanical energy converted to heat.",
        "Frictional heat", "J", 240, .05,
        "Determine the final common speed before subtracting kinetic energies.", [
          text("Angular momentum is 8 kg·m²/s. Dividing by 0.40 kg·m² gives a common 20 rad/s."),
          text("Initial kinetic energy is 320 J. The coupled rotors retain 80 J, leaving 240 J as heat."),
        ], "The free assembly still rotates at synchronization. Loss must be less than the initial 320 J.",
        [[320, "This would remove every joule of initial kinetic energy and leave no motion to carry the original angular momentum."]]),
    ]
  },
  {
    week:"10", anchor:4, objective:"Use time-weighted squared torque when screening motor duty, including braking and dwell intervals.",
    checks:[
      numerical("A repeating 2.0 s cycle calls for +4 N·m during 0.50 s and −6 N·m for an adjustable braking interval. Motor torque is zero for the balance. In an ideal constant torque-per-ampere model, how long may braking last if cycle RMS torque must be at most 3 N·m? Assume no overlap or separate peak constraint.",
        "Maximum braking time", "s", 10/36, .0005,
        "Convert the RMS limit into an integral of torque squared over a full cycle.", [
          text("The total squared-torque budget is 3² × 2 = 18 in squared newton meters times seconds. The first interval takes 4² × 0.50 = 8."),
          text("The remaining 10 permits at most 10/6² = 5/18 s of braking, approximately 0.27778 s."),
        ], "The braking duration is less than the available 1.50 s. Reversing its sign would leave the heating estimate unchanged.",
        [[.5, "This spends the entire squared-torque budget on braking alone. The driving interval already uses part of it."]]),
      decide("Two ideal motor cycles have identical torque and current magnitudes at corresponding instants. One returns energy to the drive during braking and the other dissipates it externally while the motor carries the same braking current magnitude. With identical winding resistance, what happens to predicted winding heat per cycle?", [
          ["It vanishes in the regenerating cycle.","Regeneration can return electrical energy while resistance still dissipates energy."],
          ["It grows in the externally dissipating cycle.","The external load changes where recovered energy goes, without changing winding current magnitude here."],
          ["It is the same in both cycles.","Copper loss integrates current squared times resistance. The assumed current magnitudes and duration match."],
        ], 2, "Choose the boundary around the winding before accounting for recovered power.", [
          text("Winding heat depends on resistive loss. At constant resistance, positive and negative currents of the same magnitude dissipate the same power."),
          text("Identical current magnitudes throughout the cycles give identical winding heat. Bus energy can still differ."),
        ], "An external mechanical brake carrying part of the torque could change motor current, which would require a new calculation."),
    ]
  },
  {
    week:"11", anchor:3, objective:"Convert an operating-hours requirement into a ball-bearing dynamic rating without treating rating life as a guarantee.",
    checks:[
      numerical("A catalog screening model for a ball bearing uses basic rating life in millions of revolutions equal to (C/P)³. A shaft runs continuously at 500 rpm under constant equivalent dynamic load 2 kN. What dynamic rating C gives 900 hours of basic rating life?",
        "Required rating", "kN", 6, .003,
        "Convert operating hours to millions of shaft turns first.", [
          text("At 500 rpm for 900 hours the bearing turns 27 million times. Set the required life in the rating equation to 27."),
          text("The ratio C/P must be the cube root of 27, or three. The required rating is 6 kN."),
        ], "Substituting 6 kN and 2 kN gives 27 million turns. This catalog metric cannot promise an individual unit’s service time.",
        [[2*Math.cbrt(.45), "Multiplying rpm by hours directly misses 60 minutes per hour. The exposure is 27 million revolutions."]]),
      decide("A ball bearing has basic rating life (C/P)³ million revolutions. A redesign halves shaft speed and doubles constant equivalent dynamic load P. Rating C stays fixed. How does basic rating life in operating hours change?", [
          ["It falls to one quarter.","Doubling load reduces life in revolutions to one eighth. Halving shaft speed doubles the hours per turn."],
          ["It falls to one eighth.","One eighth applies in revolutions. Each revolution now takes twice as long."],
          ["It increases to twice the original life.","That accounts for speed alone and ignores the cubic load effect."],
        ], 0, "Separate how many turns are expected from how quickly they are accumulated.", [
          text("For the constant rating model, hours scale inversely with load cubed and rotational speed."),
          text("The hours ratio is 1/(2³ × 0.5) = 0.25."),
        ], "At unchanged load, halving speed alone would double the predicted hours."),
    ]
  },
  {
    week:"12", anchor:4, objective:"Allocate worst-case tolerance from the nearer functional limit and preserve repeated-feature dependence.",
    checks:[
      decide("A geometric loop uses the same measured dimension A twice with opposite signs, giving ideal gap g = A + B − A. Ignore form and orientation errors. If A alone varies within its limits, how does the gap change?", [
          ["Its uncertainty gains two independent contributions.","Both symbols represent the same realized value, so independent sampling would create a fictitious error."],
          ["It does not change.","The equal opposite sensitivities act on one physical quantity and cancel before any bounds are applied."],
          ["Its worst-case half-width grows by twice the variation in A.","That could describe two independent features able to reach opposite extremes, unlike this shared feature."],
        ], 1, "Simplify the loop before assigning independent errors.", [
          text("Replace both appearances of A by the same nominal value plus the same deviation. Both nominal and deviation terms cancel."),
          text("The gap follows B alone in this idealized model. Changes in A affect neither limiting value."),
        ], "Two distinct parts called A₁ and A₂ would generally require separate tolerances."),
      {...reported(numerical("A gap is nominally 0.34 mm and must stay between 0.20 and 0.44 mm. Other contributors together can shift it by ±0.040 mm. A spacer deviation appears with coefficient −1.5. All extreme combinations are possible. What largest symmetric spacer half-width preserves the limits?",
        "Spacer half-width", "μm", 40, 0,
        "Which side of the gap interval has less room for error?", [
          text("The upper side has only 0.10 mm of headroom while the lower has 0.14 mm. Other deviations spend 0.040 mm of either allowance."),
          text("The spacer receives 0.060 mm of gap contribution, so its half-width can be 0.060/1.5 = 0.040 mm or 40 μm."),
        ], "The resulting extreme gaps are 0.24 and 0.44 mm. The upper side just binds.",
        [[80/1.5, "This reserves half the entire interval about its center. The actual nominal gap sits closer to the upper limit."]]), 'length limit'),limitFeedback:{"below": "The high-gap corner still has room. Include the deviation multiplier when converting remaining gap allowance back to spacer variation.", "above": "A small spacer and positive contributions from the other terms can open the gap too far. Check that corner against the upper limit."}},
    ]
  },
  {
    week:"13", anchor:2, objective:"Match an all-success reliability statement to the independent unit missions actually observed.",
    checks:[
      numerical("Twenty independently sampled units each complete one specified mission. All succeed. Under an identical independent Bernoulli model, compute the exact one-sided 95% lower confidence bound on mission success probability. Report a fraction.",
        "Lower bound", "", Math.pow(.05,.05), .0005,
        "Find the candidate success probability at which twenty straight successes have probability 0.05.", [
          text("If the common success probability is p, the all-success event has probability p²⁰."),
          text("Set this tail probability to 0.05 and take the twentieth root. The lower endpoint is approximately 0.861."),
        ], "At an underlying rate of 0.90 the chance of all twenty succeeding is about 0.122. These results do not establish a 0.90 lower bound at 95% confidence.",
        [[Math.pow(.95,.05), "The bound uses the small tail probability 0.05. A 0.95 chance of all successes defines a different endpoint."]]),
      decide("One gearbox completes 25 back-to-back missions with no failures. A review asks for a confidence bound on the chance that a newly sampled gearbox completes its first mission. How should these observations be counted?", [
          ["As 25 random draws from the production population","Only one gearbox was sampled. Its condition and construction carry across missions."],
          ["As 25 independent first missions if the gearbox cooled fully","Temperature recovery does not reset manufacturing variability or wear history."],
          ["As one sampled unit with repeated exposure","The repeated run informs durability of this unit. Population inference about first missions calls for independently sampled units."],
        ], 2, "Identify what is drawn anew under the proposed population claim.", [
          text("The population target concerns differences between manufactured units on their first mission."),
          text("Later missions share the first unit and may share wear history. Counting them as fresh units would inflate the independent sample size."),
        ], "A protocol using 25 independently sampled gearboxes for one mission each would match the target more closely."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:1, objective:"Check both belt spans under torque reversal while preserving the specified tension sum.",
    checks:[
      decide("A reversing carriage uses two belt spans with fixed tension sum. The required signed tension difference changes from +80 to −80 N without loss of engagement. Which quantity changes sign between these two steady load cases?", [
          ["The torque transmitted by the pulley","The moment is proportional to the signed difference. Reversal exchanges the high and low sides."],
          ["The tension in the lower-loaded span","The span identities swap, but the lower magnitude stays positive and unchanged."],
          ["The sum of the two tensions","The sum is held fixed. Only the difference reverses."],
        ], 0, "Keep the physical span labels fixed when reversing the drive.", [
          text("At equal absolute difference and fixed sum, solving for the two span tensions gives the same pair in opposite order."),
          text("With unchanged radius and axis convention the torque changes sign. A tensile span need never carry compression."),
        ], "At zero torque the two tensions are equal under the same model."),
      {...numerical("A pulley of pitch radius 25 mm must transmit either sign of 4.5 N·m without slip in an ideal belt calculation. During either case the lighter span must retain at least 35 N. What minimum constant sum of the two tensions satisfies this stated force requirement?",
        "Minimum tension sum", "N", 250, 0,
        "Moment fixes a difference. The minimum lower tension fixes the offset common to both sides.", [
          text("The required difference magnitude is 4.5/0.025 = 180 N. At the limiting case the lighter span is 35 N."),
          text("The other span is 215 N, so the minimum sum is 250 N."),
        ],
        "Reversal swaps 35 and 215 N. This check alone does not establish traction or tensile capacity.",
        [[215, "This is the larger tension. The specified sum includes the retained 35 N in the other span too."]]),context:"specified limit",
        limitFeedback:{
          below:"The lighter span can fall below its required tension. Recover that span from the proposed sum and the torque-driven difference.",
          above:"This leaves extra tension in the lighter span. For the least sum set that span at its floor and satisfy the torque difference.",
        }},
    ]
  },
] satisfies RecallPair[]
