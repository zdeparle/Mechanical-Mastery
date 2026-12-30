import figures01 from '../figures/returns/physics1/01'
import figures02 from '../figures/returns/physics1/02'
import figures03 from '../figures/returns/physics1/03'
import figures04 from '../figures/returns/physics1/04'
import figures05 from '../figures/returns/physics1/05'
import figures07 from '../figures/returns/physics1/07'
import figures08 from '../figures/returns/physics1/08'
import figures09 from '../figures/returns/physics1/09'
import figures10 from '../figures/returns/physics1/10'
import figures11 from '../figures/returns/physics1/11'
import figures13 from '../figures/returns/physics1/13'
import {reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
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
    drawings:figures02,
    week:"02", anchor:3, objective:"Transform horizontal velocities to one observer before predicting where an object lands.",
    checks:[
      numerical("An eastbound tray moves at 1.5 m/s. A bead leaves a nozzle 0.80 m directly above the moving tray center with no vertical speed. The nozzle moves east at 2 m/s and ejects the bead west at 3 m/s relative to itself. With east positive, g = 10 m/s² and no drag, where is the bead relative to the center at tray height? Both drives maintain speed.",
        "Eastward offset", "m", -1, .005,
        "First find the bead’s horizontal speed relative to the tray.", [
          text("In the ground frame the bead travels at 2 − 3 = −1 m/s. Relative to the tray this is −2.5 m/s."),
          text("The fall takes √(2 × 0.80/10) = 0.40 s. The signed separation is −2.5 × 0.40 = −1.00 m."),
        ], "The bead moves 0.40 m west while the center moves 0.60 m east. Their separation grows by the sum.",
        [[-.4, "The bead’s ground displacement misses the eastward motion of the tray."]]),
      decide("A train travels at constant nonzero velocity on a straight level track. A passenger tosses a ball straight up relative to the car. With no drag it returns to the release height. How does a stationary platform observer’s account compare with the passenger’s in ordinary mechanics?", [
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
    drawings:figures03,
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
        ], "The forward component is 40 N. Squaring and adding the two perpendicular components gives the square of the cable tension.",
        [[30, "This is the upward component. An inclined cable needs a larger total tension."]]),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:3, objective:"Use an inward force balance to test a one-sided contact on a curved path.",
    checks:[
      numerical("At the bottom of a smooth circular dip of radius 4.5 m, a load cell reads the upward track force on a cart. At rest it reads 80 N. During a pass with the same cart it reads 144 N there. Only gravity and the track act. With g = 10 m/s², find the speed during that pass.",
        "Speed", "m/s", 6, 0.01,
        "The first reading determines the mass. At the bottom the center of curvature is above the cart.", [
          text("The stationary cart weighs 80 N, so its mass is 8 kg. During motion the net upward force is 144 − 80 = 64 N."),
          text("The inward acceleration is 64/8 = 8 m/s². Using v²/R = 8 m/s² gives v = √(8 × 4.5) m/s = 6 m/s."),
        ],
        "The moving reading is 1.8 times the weight. A speed of 6 m/s gives v²/(gR) = 0.8, the expected increase over the static ratio.",
        [[9, "Using the entire track force as the inward force omits the weight acting downward. Subtract the static reading first."]]),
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
    drawings:figures05,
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
        [[.4, "The slope of 30x² is 60x. Reverse the sign of the full potential slope to get the force, then solve for zero force."]], String.raw`U(x)=9-12x+30x^2`),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:1, objective:"Separate the net impulse from the impulse of an individual force during finite contact.",
    checks:[
      numerical("A 0.60 kg cart strikes a bumper on a level track. Its velocity changes from +3.0 to −1.5 m/s during 80 ms of contact. A drive keeps pushing right, with force increasing linearly from 1 to 5 N during contact. Only the drive and bumper act horizontally. Find the bumper impulse on the cart, right positive.",
        "Bumper impulse", "N·s", -2.94, 0.005,
        "The drive helps the incoming motion. Find its impulse from the area under the force ramp.", [
          text("The momentum change is 0.60(−1.5 − 3.0) = −2.70 N·s. That includes both horizontal forces."),
          text("Average the endpoints of the linear ramp. In 0.080 s the drive contributes +0.24 N·s.", String.raw`J_{\rm bumper}=\Delta p-J_{\rm drive}=(-2.70-0.24)\,\mathrm{N\,s}=-2.94\,\mathrm{N\,s}`),
        ],
        "A push to the right requires a stronger leftward bumper impulse. The bumper alone must remove more than the net momentum change in magnitude.",
        [[-2.7, "The velocity record gives the net impulse. Which part comes from the drive?"]]),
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
    drawings:figures08,
    week:"08", anchor:1, objective:"Resolve a force into signed moments about a fixed axis and identify a zero lever arm.",
    checks:[
      decide("A planar arm pivots at the origin. Its tip is at (3, 4) cm. Which force at the tip produces zero moment about the pivot?", [
          ["(+4, −3) N","This force is perpendicular to the arm, maximizing the moment magnitude for its size."],
          ["(−6, −8) N","Its line of action passes through the pivot."],
          ["(−3, +4) N","The two moment contributions add counterclockwise rather than cancel."],
        ], 1, "Check whether the force is a scalar multiple of the position vector.", [
          text("A force directed along the arm has zero perpendicular lever arm. The signed multiple can be negative."),
          text("The force (−6, −8) N has component ratio −2 at both coordinates and points directly inward."),
        ], "Using xFᵧ − yFₓ gives −24 + 24 = 0 N·cm for this force."),
      numerical("An arm lies in a vertical plane with x right and y up. Relative to a survey mark the pivot is at (130, 50) mm and the load pin at (50, 120) mm. A cable applies (+60, −80) N at the pin. What moment does it apply about the pivot, counterclockwise positive?",
        "Moment", "N·m", 2.2, 0.005,
        "The origin of the survey coordinates is offset from the point about which the moment is wanted.", [
          text("From the pivot the pin lies 0.080 m left and 0.070 m up. The downward component therefore turns the arm counterclockwise."),
          text("The horizontal pull opposes that turn.", String.raw`M_z=(-0.080)(-80)-(0.070)(60)=(6.4-4.2)\,\mathrm{N\,m}=+2.2\,\mathrm{N\,m}`),
        ],
        "A force of 100 N needs a 22 mm perpendicular lever arm for this moment. The opposing contributions make that much shorter than the pivot-to-pin distance.",
        [[-11.2, "This is the moment about the survey mark. Start both lever arms at the pivot."]]),
    ]
  },
  {
    drawings:figures09,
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
    drawings:figures10,
    week:"10", anchor:2, objective:"Combine force balance with displacement compatibility to share load between elastic supports.",
    checks:[
      decide("Two vertical wires have different constant axial stiffnesses. Both are just taut before loading and hang from fixed anchors to a rigid platform. A frictionless guide keeps it horizontal, can carry a couple and exerts no vertical force. How do the wires share an added downward load at equilibrium?", [
          ["Each takes half the added load.","Equal force would require equal stiffness for this shared extension."],
          ["The softer wire takes more.","A softer wire needs more stretch for a given force, but both ends move together."],
          ["The stiffer wire takes more.","Each tension increment is stiffness times the same downward movement."],
        ], 2, "Identify which quantity the guide forces to be equal at both wires.", [
          text("The common platform drop δ stretches each wire by δ. The added tensions are k₁δ and k₂δ."),
          text("Their sum balances the added load, so each fraction is its own stiffness divided by the sum of stiffnesses."),
        ], "If both stiffnesses are equal the two fractions become one half."),
      numerical("A rigid cap presses two initially touching linear spring stacks in parallel. Both bases are fixed, and a guide prevents tilt without carrying vertical force. At equilibrium a total downward load of 750 N compresses the stacks 0.30 mm. One stack has stiffness 900 N/mm. What upward force does the other provide?",
        "Force", "N", 480, .1,
        "The known stack feels the full displacement of the cap.", [
          text("The first reaction is 900 N/mm × 0.30 mm = 270 N."),
          text("The combined reactions must equal 750 N. The second stack supplies 750 − 270 = 480 N."),
        ], "The second stiffness is 1600 N/mm. Together the stacks give 2500 N/mm, consistent with the measured drop.",
        [[375, "Equal displacement allows unequal reactions. A 375 N share would give the first stack too much compression."]]),
    ]
  },
  {
    drawings:figures11,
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
      reported(numerical("An underdamped stage rings freely in one linear mode with viscous damping. Two positive crests exactly 3.0 s apart have amplitudes of 18 mm and 4 mm above equilibrium. Find the positive exponential decay rate β in the amplitude factor exp(−βt).",
        "Decay rate", "s⁻¹", Math.log(4.5)/3, .0005,
        "Taking the ratio cancels the unknown initial amplitude and phase factor.", [
          text("Positive crests recur at the same phase, so their ratio is 4/18 = exp(−3β)."),
          text("Taking the natural log gives β = ln(18/4)/3 ≈ 0.501 s⁻¹."),
        ], "A little over one and a half decay times pass. The later amplitude is about 22% of the earlier one.",
        [[Math.log(4.5), "This is the dimensionless logarithm of the amplitude ratio over the entire interval. Divide by the elapsed time."]]),'nonperiodic rate'),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:2, objective:"Relate the sign of a traveling profile’s slope to transverse motion at a fixed point.",
    checks:[
      numerical("A fixed-shape transverse pulse moves to the left along a string at 12 m/s. The material moves only vertically. A camera pans right at 3 m/s, recording the height directly under its moving crosshair. At one instant the spatial slope is −0.08 with x right and y up. What signed rate of change of height does the camera record?",
        "Height rate", "m/s", -1.2, 0.005,
        "During one second, how far along the translating profile would the crosshair advance?", [
          text("The profile and the camera move toward one another. The camera samples 15 m of the profile each second."),
          text("Write the pulse as f(x + 12t) in SI units and the crosshair path as x₀ + 3t. Differentiate along that path.", String.raw`\frac{d}{dt}f(x_0+15t)=15f^{\prime}(x_0+15t)=15(-0.08)=-1.20\ \mathrm{m/s}`),
        ],
        "A fixed marker descends at 0.96 m/s there. Looking farther right along a falling profile adds another 0.24 m/s downward.",
        [[-0.96, "That is the vertical speed of a material point. The crosshair sweeps along a sloping profile as well."]]),
      decide("A fixed-shape transverse pulse travels along a string. Each material point moves only vertically. At a marked point the height increases with position to the right, yet the mark is moving downward. In which direction does the pulse move?", [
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
      numerical("A straight uniform air column is sealed at one end and open at the other. Two consecutive longitudinal resonances are 510 Hz and 850 Hz. Use a sound speed of 340 m/s and neglect end corrections. How long is the column?",
        "Column length", "m", 0.5, 0.001,
        "Count the extra quarter wavelengths in the column between consecutive allowed modes.", [
          text("The sealed end is a pressure antinode and the open end a pressure node. Only odd counts of quarter wavelengths fit."),
          text("Neighboring allowed counts differ by two. Subtract their frequencies to remove the unknown mode index.", String.raw`\Delta f=\frac{2c}{4L},\qquad L=\frac{340}{2(850-510)}\,\mathrm m=0.500\,\mathrm m`),
        ],
        "The fundamental is 170 Hz. The observed peaks are three and five times that frequency, consistent with the end conditions.",
        [[0.25, "The spacing is twice the fundamental. Neighboring resonances of this column differ by two quarter wavelengths."]]),
    ]
  },
] satisfies RecallPair[]
