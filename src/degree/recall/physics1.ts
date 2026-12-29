import {reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:2, objective:"Recover travel in each direction from signed displacement or a velocity history.",
    checks:[
      decide("A straight carriage rail is positive to the right. The travel counter adds 35 cm in one run while the encoder reports an end position 11 cm left of the start. What must be true?", [
          ["It moved 23 cm right and 12 cm left.","Those lengths would put the carriage 11 cm to the right."],
          ["It changed direction exactly once.","The totals require motion both ways. They do not distinguish one reversal from several."],
          ["It moved 12 cm right and 23 cm left.","These lengths add to 35 cm and give the observed negative displacement."],
        ], 2, "Write two equations using positive lengths for each direction.", [
          text("Let R and L be the accumulated lengths to the right and left.", String.raw`R+L=35\,\mathrm{cm},\qquad R-L=-11\,\mathrm{cm}`),
          text("Adding gives 2R = 24 cm. The remaining 23 cm was leftward."),
        ], "Try moving right 6 cm, left 23 cm and right 6 cm. The same readings allow two reversals."),
      numerical("A tool slides along a straight guide. Its velocity drops linearly from +4 to −2 m/s in 3 s and stays at −2 m/s for another second. Positive is to the right. How much total guide travel should a wear counter register?",
        "Travel", "m", 7, .01,
        "Find the time at which the velocity changes sign.", [
          text("The slope is −2 m/s². The tool moves right for 2 s and covers a triangle of area 4 m in the velocity record."),
          text("The next triangle adds 1 m to the left. The final second adds 2 m more to the left. The counter registers 4 + 1 + 2 = 7 m."),
        ], "The tool ends just 1 m right of the start. Returning across 3 m of guide adds 6 m to the wear count.",
        [[1, "The final position is 1 m right of the start. The return stroke contributes positively to guide wear."]]),
    ]
  },
  {
    week:"02", anchor:3, objective:"Transform horizontal velocities to one observer before predicting where an object lands.",
    checks:[
      numerical("An eastbound tray moves at 1.5 m/s. A bead leaves a nozzle 0.80 m directly above the moving tray center with no vertical speed. The nozzle moves east at 2 m/s and ejects the bead west at 3 m/s relative to itself. With east positive, g = 10 m/s² and no drag, where is the bead relative to the center at tray height? Both drives maintain speed.",
        "Eastward offset", "m", -1, .005,
        "First find the bead’s horizontal speed relative to the tray.", [
          text("In the ground frame the bead travels at 2 − 3 = −1 m/s. Relative to the tray this is −2.5 m/s."),
          text("The fall takes √(2 × 0.80/10) = 0.40 s. The signed separation is −2.5 × 0.40 = −1.00 m."),
        ], "The bead moves 0.40 m west while the center moves 0.60 m east. Their separation grows by the sum.",
        [[-.4, "The bead’s ground displacement misses the eastward motion of the tray."]]),
      decide("A passenger on a steadily moving level train tosses a ball straight up relative to the car. With no drag it returns to the release height. Which comparison with a stationary platform observer holds in ordinary mechanics?", [
          ["The platform observer sees a longer flight.","The horizontal path grows longer, but the vertical motion is unchanged."],
          ["Both see the same flight time and different horizontal travel.","A constant horizontal frame shift changes horizontal velocity alone."],
          ["Both see zero horizontal motion of the ball.","Only the passenger shares the ball’s initial horizontal speed."],
        ], 1, "Which component determines the return time?", [
          text("Both frames give the same upward release speed and downward gravity. Return time is twice that speed divided by g."),
          text("The car measures zero horizontal travel. The platform measures train speed times that shared flight time."),
        ], "At the apex the ball momentarily stops in the car frame but keeps moving in the platform frame."),
    ]
  },
  {
    week:"03", anchor:3, objective:"Resolve an applied force normal to a constraint before using the measured support load.",
    checks:[
      decide("A box rests on a level platform. A tether pulls up and to the left. A horizontal stop on the left exerts a purely horizontal reaction. The tether angle above horizontal increases while tension stays fixed. The box stays in contact. How does the platform’s upward reaction change?", [
          ["It rises as the tether steepens.","A larger upward tether component leaves less weight for the platform to support."],
          ["It stays at the weight.","The tether also supports part of the weight."],
          ["It falls as the tether steepens.","Vertical balance subtracts the growing upward component from the weight."],
        ], 2, "Which of the two contact reactions can support weight?", [
          text("The stop has no vertical component. With zero vertical acceleration the balance is N + T sin θ = mg."),
          text("As θ increases from horizontal toward vertical, T sin θ grows and N falls."),
        ], "If the predicted N reached zero, continued contact would need to be checked."),
      numerical("A 12 kg inspection sled glides on a smooth horizontal track. Its load cells sum to 90 N upward. A single cable pulls upward and forward along a 3–4–5 triangle, rising 3 for 4 forward. Find its tension if g = 10 m/s² and the sled stays level with zero vertical acceleration.",
        "Tension", "N", 50, .05,
        "Find how much of the weight the cable supports.", [
          text("Weight is 120 N. The rail supplies 90 N, so the upward cable component is 30 N."),
          text("Three fifths of the tension acts upward. Dividing 30 by 3/5 gives 50 N."),
        ], "The remaining 40 N points forward. Together the two components give 50 N by the right triangle.",
        [[30, "This is the upward component. An inclined cable needs a larger total tension."]]),
    ]
  },
  {
    week:"04", anchor:3, objective:"Use an inward force balance to test a one-sided contact on a curved path.",
    checks:[
      numerical("A 5 kg cart follows a smooth circular dip of radius 8 m. A load cell reads an upward track force of 90 N at the bottom. Gravity is 10 m/s². With no other forces, what is the speed there?",
        "Speed", "m/s", 8, .01,
        "At the bottom the center of curvature is above the cart.", [
          text("The 90 N track force and 50 N weight leave 40 N upward. This gives 8 m/s² toward the center."),
          text("Set v²/R equal to 8 m/s² with R = 8 m. The speed is 8 m/s."),
        ], "At zero speed the reading would be 50 N. It must be higher in a moving dip.",
        [[12, "Using 90 N alone as the inward force leaves out the opposing weight."]]),
      decide("A bead approaches the top of a smooth convex circular hump from the outside. Gravity and the surface normal are its only possible forces. Its speed would require an inward acceleration of 1.2g at the summit. Can it stay on the hump there?", [
          ["No, it would need a downward contact force.","Gravity alone can supply at most g inward, and the surface can only push upward."],
          ["Yes, with a normal force of 0.2 times the weight.","An upward normal of that size leaves only 0.8g inward."],
          ["Yes, with a normal force of 2.2 times the weight.","That normal would give an upward acceleration, opposite the required curvature."],
        ], 0, "Draw the inward direction at the summit and the permitted normal direction.", [
          text("At the summit inward points down. If the bead stayed on the profile the balance would be mg − N = 1.2mg."),
          text("The implied N = −0.2mg is a pull by the surface. A loose bead loses contact before it could follow this path."),
        ], "At exactly g required inward the normal just reaches zero, the limiting contact case."),
    ]
  },
  {
    week:"05", anchor:2, objective:"Calculate energy transfer from the component of force parallel to the motion.",
    checks:[
      decide("A tensioned cable pulls horizontally north on a carriage moving steadily east along a straight rail. The cable remains taut and perpendicular to the motion. What is the cable’s instantaneous mechanical power on the carriage?", [
          ["Positive because the cable carries tension.","Tension supplies power only through motion in its direction."],
          ["Zero even though the cable carries tension.","The component of velocity along the force is zero."],
          ["Negative because the rail constrains the motion.","Negative power would require a velocity component opposing the tension."],
        ], 1, "Which part of the carriage velocity shortens the line of pull?", [
          text("Mechanical power from a force is its dot product with the velocity at its point of application."),
          text("North and east are perpendicular, so the projected velocity and the cable power are zero."),
        ], "A small northward component would produce positive power. A southward component would reverse its sign."),
      numerical("A constant force has components (+18, −6) N in east and up coordinates. Its attachment moves 0.50 m west and 0.25 m downward along a curved path. What signed work does this force do over that displacement?",
        "Work", "J", -7.5, .005,
        "For a constant force, use the signed end-to-end displacement.", [
          text("West and down are both negative. The horizontal contribution is −9 J and the vertical contribution is +1.5 J."),
          text("Add the two contributions to get −7.5 J. The exact shape of the intervening path cancels for a constant force."),
        ], "The force resists the larger westward motion, so its net work should be negative.",
        [[-10.5, "The downward force helps the downward motion. Their product contributes +1.5 J."]]),
    ]
  },
  {
    week:"06", anchor:2, objective:"Use the slope of potential energy on either side of an equilibrium to test stability.",
    checks:[
      decide("A frictionless one-dimensional slider has U = U₀ − Cx⁴ near x = 0, with C positive. If it is moved slightly to either side and released from rest, what happens initially?", [
          ["It accelerates away on either side.","The local maximum has an outward force even though the quadratic term vanishes."],
          ["It remains wherever released.","Only the force at the origin is zero. A finite displacement produces a cubic force."],
          ["It accelerates back toward zero.","That would require a potential rising away from zero."],
        ], 0, "A zero second derivative alone leaves the issue open. Compare energies nearby.", [
          text("Differentiate the potential and reverse its sign.", String.raw`F=-dU/dx=4Cx^3`),
          text("This force has the sign of displacement. A release on either side starts moving farther from zero."),
        ], "Reflecting x reverses the force. Both displacements lead downhill in energy."),
      numerical("A guide uses a spring and a constant bias. Its total potential in joules is given below with x in meters. Where is its stable equilibrium on the unrestricted line?",
        "Position", "m", .2, .0005,
        "At equilibrium the net force must vanish.", [
          text("The negative slope of the potential is 12 − 60x newtons. It vanishes at 0.200 m."),
          text("The slope of force is −60 N/m, so a positive displacement produces a negative restoring force and vice versa."),
        ], "At 0.21 m the force is −0.60 N. It points back toward equilibrium.",
        [[.4, "The quadratic term contributes twice its coefficient to the slope of force. Differentiating 30x² gives 60x."]], String.raw`U(x)=9-12x+30x^2`),
    ]
  },
  {
    week:"07", anchor:1, objective:"Separate the net impulse from the impulse of an individual force during finite contact.",
    checks:[
      numerical("A 0.50 kg package reaches a vertical buffer moving downward at 4 m/s. After 0.10 s of contact it moves upward at 1 m/s. Gravity is 10 m/s² and the buffer exerts the only other force. With up positive, find the impulse delivered by the buffer.",
        "Buffer impulse", "N·s", 3, .005,
        "The momentum change includes gravity throughout contact.", [
          text("The net impulse is 0.50[1 − (−4)] = 2.50 N·s. Weight contributes −0.50 N·s."),
          text("Subtract the weight impulse from the net impulse. The buffer contributes +3.00 N·s."),
        ], "An average push of 30 N leaves 25 N net. That changes velocity by 5 m/s in one tenth of a second.",
        [[2.5, "This is the total impulse on the package. Gravity contributes a downward part."]]),
      decide("Two horizontal bumpers halt identical carts from the same rightward speed on a level track. A constant leftward brake force of the same magnitude acts on each cart throughout contact. One bumper stops its cart in twice the time. Both bumpers push left and no other horizontal force acts. Which bumper supplies the larger impulse magnitude?", [
          ["The one with longer contact","The brake supplies more stopping impulse during the longer contact."],
          ["Both deliver the same impulse","Equal total impulse constrains the combined brake and bumper forces."],
          ["The one with shorter contact","The brake has less time to act, leaving more momentum to remove through the bumper."],
        ], 2, "Split the fixed momentum change between the two horizontal forces.", [
          text("Let B be the brake magnitude and t the contact time. The required total stopping impulse magnitude is mv."),
          text("The bumper’s share is mv − Bt. A shorter positive t increases that share."),
        ], "If the brake were absent, both bumper impulses would be equal."),
    ]
  },
  {
    week:"08", anchor:1, objective:"Resolve a force into signed moments about a fixed axis and identify a zero lever arm.",
    checks:[
      decide("A planar arm pivots at the origin. Its tip is at (3, 4) cm. Which force at the tip produces zero moment about the pivot?", [
          ["(+4, −3) N","This force is perpendicular to the arm, maximizing the moment magnitude for its size."],
          ["(−6, −8) N","Its line of action passes through the pivot."],
          ["(−3, +4) N","The two moment contributions add counterclockwise rather than cancel."],
        ], 1, "Check whether the force is a scalar multiple of the position vector.", [
          text("A force directed along the arm has zero perpendicular lever arm. The signed multiple can be negative."),
          text("The second force has component ratio −2 at both coordinates and points directly inward."),
        ], "Using xFᵧ − yFₓ gives −24 + 24 = 0 N·cm for this force."),
      numerical("A crank pin is 80 mm left and 60 mm below the shaft center. A link exerts 100 N right and 50 N up at the pin. What is the moment about the shaft, positive counterclockwise?",
        "Moment", "N·m", 2, .005,
        "Consider the rotation from each component acting alone.", [
          text("The upward component to the left produces −0.080 × 50 = −4 N·m. The rightward component below produces +0.060 × 100 = +6 N·m."),
          text("The net moment is +2 N·m. The rightward force has the larger turning effect."),
        ], "The 0.10 m crank length times the force magnitude gives an upper limit of about 11.2 N·m.",
        [[10, "Adding both magnitudes ignores the opposing tendencies of the two components."]]),
    ]
  },
  {
    week:"09", anchor:4, objective:"Conserve angular momentum about an axis while keeping a separate account of rotational energy.",
    checks:[
      numerical("A freely turning fixture has fixed inertia 0.12 kg·m² plus two small 0.50 kg sliders at radius 0.40 m. It spins at +6 rad/s. The sliders move in radial slots fixed to the fixture. An internal mechanism draws both to radius 0.20 m and locks them there. Neglect external axial torque and treat the sliders as points. What is the final angular velocity?",
        "Angular velocity", "rad/s", 10.5, .005,
        "Include the fixture inertia at both radii.", [
          text("Initial inertia is 0.12 + 2(0.50)(0.40)² = 0.28 kg·m². After the move it is 0.16 kg·m²."),
          text("The angular momentum stays at +1.68 kg·m²/s. Dividing by the new inertia gives +10.5 rad/s."),
        ], "The speed increases by less than fourfold because the fixture inertia does not shrink.",
        [[24, "Halving the radius quarters only the slider inertia. The fixture still contributes 0.12 kg·m²."]]),
      decide("A freely spinning device doubles its axial moment of inertia by moving internal parts outward. There is no external torque about the fixed axis. Compare the rotational kinetic energy before and after, once all parts are again locked to the device.", [
          ["It doubles.","That would require holding angular velocity fixed by supplying angular momentum."],
          ["It stays constant.","Internal mechanisms can exchange energy with the spin while conserving angular momentum."],
          ["It falls to half.","At fixed angular momentum the rotational energy varies inversely with inertia."],
        ], 2, "Rewrite the spin energy in terms of angular momentum.", [
          text("With L fixed and I doubled, the common angular speed halves."),
          text("Substitute that speed into the energy expression.", String.raw`K=\tfrac12 I\omega^2=\frac{L^2}{2I}`),
        ], "Accounting for the remaining energy requires knowing what the internal mechanism stores or dissipates."),
    ]
  },
  {
    week:"10", anchor:2, objective:"Combine force balance with displacement compatibility to share load between elastic supports.",
    checks:[
      decide("Two vertical elastic wires with different stiffnesses hang from fixed anchors and hold a rigid platform. A frictionless guide keeps the platform horizontal, can carry a couple and exerts no vertical force. Both wires are initially just taut and stay elastic. How do they share a newly added downward load?", [
          ["Each takes half the added load.","Equal force would require equal stiffness for this shared extension."],
          ["The softer wire takes more.","A softer wire needs more stretch for a given force, but both ends move together."],
          ["The stiffer wire takes more.","Each tension increment is stiffness times the same downward movement."],
        ], 2, "Identify which quantity the guide forces to be equal at both wires.", [
          text("The common platform drop δ stretches each wire by δ. The added tensions are k₁δ and k₂δ."),
          text("Their sum balances the added load, so each fraction is its own stiffness divided by the sum of stiffnesses."),
        ], "If both stiffnesses are equal the two fractions become one half."),
      numerical("A rigid cap presses two initially touching linear spring stacks in parallel. Both bases are fixed, and a guide prevents tilt without carrying vertical force. A total downward load of 750 N compresses the stacks 0.30 mm. One stack has stiffness 900 N/mm. What upward force does the other provide?",
        "Force", "N", 480, .1,
        "The known stack feels the full displacement of the cap.", [
          text("The first reaction is 900 N/mm × 0.30 mm = 270 N."),
          text("The combined reactions must equal 750 N. The second stack supplies 750 − 270 = 480 N."),
        ], "The second stiffness is 1600 N/mm. Together the stacks give 2500 N/mm, consistent with the measured drop.",
        [[375, "Equal displacement allows unequal reactions. A 375 N share would give the first stack too much compression."]]),
    ]
  },
  {
    week:"11", anchor:4, objective:"Use distance to the gravitating center to scale a circular orbit period.",
    checks:[
      numerical("A spherical planet of radius 3000 km has a satellite in a circular orbit 1000 km above the surface with period 2 h. A second light satellite orbits the same planet at 6000 km altitude. Neglect other forces. Find its circular period.",
        "Period", "h", 6.75, .005,
        "The radius in gravity’s inverse-square law is measured from the center.", [
          text("The orbital radii are 4000 and 9000 km. Equating centripetal and gravitational acceleration makes period proportional to radius raised to the 3/2 power."),
          text("The radius ratio is 9/4, so the period ratio is (3/2)³ = 27/8. The period is 6.75 h."),
        ], "The outer orbit is 2.25 times longer and the speed is two thirds as large, giving the same ratio.",
        [[2*6**1.5, "The altitude ratio is six. Gravity instead depends on the distance from the planet’s center."]]),
      decide("Two light satellites have the same circular orbital period around different spherical worlds. The second world has eight times the mass of the first. How do the orbital radii measured from the centers compare?", [
          ["The second radius is twice the first.","For fixed period, radius cubed scales with central mass."],
          ["The second radius is eight times the first.","That scaling would preserve circular speed instead of period."],
          ["The second radius is four times the first.","A fourfold radius would require 64 times the mass at this period."],
        ], 0, "Set the centripetal acceleration for a stated period equal to the gravitational field.", [
          text("A circular orbit requires 4π²r/T² = GM/r². Rearranging gives r³ = GMT²/(4π²)."),
          text("An eightfold mass therefore requires a twofold radius at the same T."),
        ], "Doubling r and multiplying M by eight doubles gravity, exactly matching the doubled centripetal acceleration."),
    ]
  },
  {
    week:"12", anchor:3, objective:"Infer exponential decay from corresponding peaks of a freely vibrating linear oscillator.",
    checks:[
      decide("Positive peaks of a freely vibrating, viscously damped single mode are 8, 6 and 4.5 mm at successive cycles. Treat these readings as exact. If the same model holds, which next positive peak is consistent?", [
          ["3.0 mm","Subtracting the latest drop repeats an absolute loss, while a linear viscous model repeats a fraction."],
          ["3.375 mm","Both intervals have ratio 0.75. Applying it again gives 3.375 mm."],
          ["2.5 mm","Subtracting the first 2 mm drop would already have missed the third peak."],
        ], 1, "Compare ratios at the same phase one cycle apart.", [
          text("A free linear oscillation has a decaying exponential envelope. Equal time intervals give a constant amplitude ratio."),
          text("From 8 to 6 and 6 to 4.5 that ratio is 3/4. The next peak is 4.5 × 3/4 = 3.375 mm."),
        ], "The absolute loss per cycle shrinks as the amplitude decreases."),
      reported(numerical("A linear underdamped stage rings freely with viscous damping. Two positive crests exactly 3.0 s apart have amplitudes of 18 mm and 4 mm above equilibrium. Find the positive exponential decay rate β in the amplitude factor exp(−βt).",
        "Decay rate", "s⁻¹", Math.log(4.5)/3, .0005,
        "Taking the ratio cancels the unknown initial amplitude and phase factor.", [
          text("Positive crests recur at the same phase, so their ratio is 4/18 = exp(−3β)."),
          text("Taking the natural log gives β = ln(18/4)/3 ≈ 0.501 s⁻¹."),
        ], "A little over one and a half decay times pass. The later amplitude is about 22% of the earlier one.",
        [[Math.log(4.5), "This is the dimensionless logarithm of the amplitude ratio over the entire interval. Divide by the elapsed time."]]),'nonperiodic rate'),
    ]
  },
  {
    week:"13", anchor:2, objective:"Relate the sign of a traveling profile’s slope to transverse motion at a fixed point.",
    checks:[
      numerical("A pulse of fixed shape travels left along a wire at 15 m/s. The coordinate x increases rightward and y increases upward. At one instant the local slope dy/dx is −0.12. What signed vertical velocity does a marked piece of wire have there?",
        "Vertical velocity", "m/s", -1.8, .005,
        "For a left-moving shape the profile argument is x + ct with c positive.", [
          text("For y = f(x + ct), differentiating at fixed x gives ∂y/∂t = c f′ while the spatial slope is f′."),
          text("With c = 15 m/s and slope −0.12 the wire moves at −1.80 m/s."),
        ], "The lower part just to the right arrives next. The marker should move downward.",
        [[1.8, "A minus sign in front of speed times slope belongs to a right-moving profile in these axes."]]),
      decide("A fixed-shape pulse on a string moves horizontally. At a mark on its rising flank, height increases with position to the right, yet the mark is moving downward. Which direction is the pulse traveling?", [
          ["Left","A left-moving profile brings in the higher section from the right."],
          ["Right","The lower section to the left must arrive next at the mark."],
          ["Either direction is possible","With fixed shape and a nonzero slope, the transverse velocity fixes the translation direction."],
        ], 1, "Which neighboring height is about to reach the mark?", [
          text("For a profile f(x − vt), vertical velocity is −v times spatial slope."),
          text("A negative vertical velocity with positive slope requires positive v, meaning travel to the right."),
        ], "At a horizontal tangent the vertical velocity would vanish for either direction. This inference needs a sloped segment."),
    ]
  },
  {
    week:"14", anchor:1, objective:"Match pressure and displacement boundary conditions to the allowed frequencies of an air column.",
    checks:[
      decide("An ideal tube has one rigid sealed end and one open end, with end corrections ignored. Its lowest longitudinal resonance is 160 Hz. Which frequency is its next longitudinal resonance?", [
          ["320 Hz","An octave spacing from the fundamental fits equal end conditions, while this tube has unlike ends."],
          ["400 Hz","That frequency would put two and a half quarter waves in a tube requiring an odd integer count."],
          ["480 Hz","The next allowed pattern fits three quarter wavelengths instead of one."],
        ], 2, "What must the air displacement do at each end?", [
          text("The sealed end forces a displacement node and the open end a displacement antinode. Their separation can be one, three or five quarter wavelengths, and so on."),
          text("Going from one to three quarter wavelengths in the same tube triples the frequency to 480 Hz."),
        ], "The pressure pattern swaps node and antinode locations and gives the same frequencies."),
      numerical("An air column has a pressure antinode at its sealed end and a pressure node at its open end. The lowest resonance is at 200 Hz. With sound speed 344 m/s and no end correction, what is the tube length?",
        "Length", "m", .43, .001,
        "How far apart are neighboring pressure maxima and nodes in a standing pattern?", [
          text("The wavelength is 344/200 = 1.72 m. The shortest span from a node to an antinode is one quarter wavelength."),
          text("The fundamental therefore fits a column 1.72/4 = 0.430 m long."),
        ], "Four tube lengths give one wavelength. Sound traverses that path in 5 ms, one period.",
        [[.86, "A half wavelength separates adjacent nodes. The sealed and open ends impose opposite pressure conditions."]]),
    ]
  },
] satisfies RecallPair[]
