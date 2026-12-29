import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 1, after: 1,
    start: {
      prompt: "Take forward as positive. Which pair of signs belongs to the guide resistance during the acceleration and braking ramps, in that order, while the carriage is moving?",
      options: [
        {text: "Negative, then positive", feedback: "Acceleration reverses during braking. The direction of travel has yet to reverse."},
        {text: "Negative during both ramps", feedback: "The carriage moves forward through both ramps. Guide resistance opposes that same motion throughout."},
        {text: "Positive, then negative", feedback: "This follows the commanded acceleration. Resistance follows the opposite of velocity instead."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "With the computed speed and ramp time, how much energy must leave the carriage through paths other than guide resistance during the final ramp?",
      options: [
        {text: "3.20 J", feedback: "That is the kinetic energy present as braking starts. The guide takes part of it during the ramp."},
        {text: "0.60 J", feedback: "This is the guide’s share, based on 0.040 m of braking travel. The balance must leave by another path."},
        {text: "2.60 J", feedback: "The carriage has 3.20 J at peak speed. The guide removes 15 N times 0.040 m during braking, leaving 2.60 J."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 2, after: 1,
    start: {
      prompt: "Imagine shifting the instrument zero by exactly +0.12 mm before taking both readings, with no other change. What should happen to the signed difference?",
      options: [
        {text: "It stays fixed.", feedback: "Adding the same amount to both entries moves their origin. The spacing between the two readings stays fixed."},
        {text: "It grows by 0.12 mm.", feedback: "That shift would appear if only the first reading changed and the second retained its old reference."},
        {text: "It grows by 0.24 mm.", feedback: "The two shifts would add in a sum. Here one reading is subtracted."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose a reference check instead finds the common zero drifted another +0.02 mm between readings. For first reading minus second, how should a known drift of this sign be treated?",
      options: [
        {text: "Subtract 0.02 mm from the raw difference.", feedback: "The later reading already increased by 0.02 mm. Subtracting again would deepen the bias."},
        {text: "Add 0.02 mm to the raw difference.", feedback: "The later reading carries the extra positive offset, so subtracting that reading reduces the raw difference by 0.02 mm."},
        {text: "Increase both readings by 0.02 mm.", feedback: "A new shared shift cancels in the subtraction and leaves the drift error in place."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 2, after: 2,
    start: {
      prompt: "To estimate torsion in the wire of this close-coiled spring, which lever arm should multiply the axial load?",
      options: [
        {text: "The 2 mm wire radius", feedback: "This locates the extreme fiber within the wire. It does not measure the distance from the spring axis to the wire center."},
        {text: "The 32 mm mean coil diameter", feedback: "The load line lies on the spring axis. A diameter would span both sides of that axis."},
        {text: "The 16 mm mean coil radius", feedback: "A cut through the wire places its centerline one mean coil radius from the axial load line."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Using the nominal stress just calculated, what is the largest dimensionless multiplier that would still fit the specified stress limit?",
      options: [
        {text: "About 1.13", feedback: "The available local-to-nominal ratio is 180/159.2. A larger multiplier uses more stress than the limit permits."},
        {text: "About 0.88", feedback: "Dividing the nominal value by the limit instead gives the fraction already used before any correction."},
        {text: "About 1.18", feedback: "This estimates the spring’s actual correction factor. The question asks how large a correction the specified limit can accommodate."},
      ],
      correct: 0,
    },
  },
  {
    week: "04", example: 2, after: 1,
    start: {
      prompt: "The installed gap is the seat separation before the additional stroke. If the seats are set 1 mm closer together while that stroke stays fixed, what happens to force, assuming linear response and no coil contact?",
      options: [
        {text: "The minimum rises while the peak stays fixed.", feedback: "Holding stroke fixes the force change during motion. It does not fix either absolute endpoint."},
        {text: "Both endpoint forces rise by 10 N.", feedback: "Both positions compress the spring an additional millimeter. The rate converts that common shift into 10 N."},
        {text: "Both endpoint forces fall by 10 N.", feedback: "A smaller seat gap means more compression relative to the free length."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "After the force check, which initial compression should you test to prove solid-height clearance for the entire surviving range?",
      options: [
        {text: "5 mm because its open force is lowest", feedback: "This case has the most available travel before coil contact."},
        {text: "6 mm because it is midway between the extremes", feedback: "A nominal setting can have acceptable clearance even if the tight end of the range fails."},
        {text: "7 mm because it gives the smallest closed gap", feedback: "Clearance falls monotonically as initial compression increases. The upper compression endpoint controls this check."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 1, after: 2,
    start: {
      prompt: "In the axial model the threaded segment has less area than the shank. Before settlement, how do their tensile forces compare if no other load enters between the segments?",
      options: [
        {text: "Both segments carry the same force.", feedback: "An axial cut between segments has no other force to balance a difference. The smaller area raises stress for that same force."},
        {text: "The smaller segment carries less force.", feedback: "Area-proportional force sharing would require compatible parallel paths, rather than successive cuts along this bolt."},
        {text: "The longer segment carries more force.", feedback: "Length affects how much elastic extension each segment contributes. It cannot change axial equilibrium."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose a longer bolt increases bolt compliance but initial force, member stiffness and permanent settlement stay fixed. Contact remains closed. How does the lost fraction of preload change?",
      options: [
        {text: "It rises because the longer bolt stretches farther.", feedback: "The larger initial stretch makes the same lost length a smaller fraction of the available elastic travel."},
        {text: "It falls as the joint becomes more compliant.", feedback: "Each unit of force change now recovers more elastic length. The fixed settlement therefore needs a smaller force drop."},
        {text: "It stays fixed because the settlement is prescribed.", feedback: "Settlement specifies a displacement. The force lost per millimeter depends on the combined compliance."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 2, after: 1,
    start: {
      prompt: "Why can this flange lose its frictional holding function while both contact regions are still compressed?",
      options: [
        {text: "Friction uses the sum of the bolt tensile forces.", feedback: "Bolt tension can increase as an opening load reduces clamping. Friction depends on the normal force across the interface."},
        {text: "The friction coefficient must fall as soon as load P is applied.", feedback: "The example assigns a constant coefficient. A reduction in contact force is sufficient to reduce capacity."},
        {text: "The shear demand requires a positive minimum compression.", feedback: "Nonzero shear needs enough normal force to sustain it. The friction limit can be reached before compression falls to zero."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "The available reduction in total compression is now known. If both bolts had C = 0.30 with the same initial clamp, what would happen to the separating load required to use up that reduction in the closed-joint model?",
      options: [
        {text: "It would increase.", feedback: "The bolts take a larger fraction of the incremental tension. Less of each applied kilonewton unloads the members."},
        {text: "It would decrease.", feedback: "The bolt tension increment increases, but that increment is not the rate at which member compression falls."},
        {text: "It would be unchanged.", feedback: "The shear sets the same required compression. The separating load needed to reach that compression changes with C."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 1, after: 1,
    start: {
      prompt: "Assume a rigid plate, equal linear fastener stiffness and full engagement. Move the downward load vertically along x = +75 mm without changing its magnitude. How does the fastener loading change?",
      options: [
        {text: "The couple grows as the point moves farther below the group.", feedback: "The vertical shift lies along the force. It adds no perpendicular lever arm."},
        {text: "The direct load and the couple both stay fixed.", feedback: "The force and its line of action are unchanged, so both group inputs are preserved."},
        {text: "The couple stays fixed but the direct sharing changes.", feedback: "With the same rigid group and resultant, there is no new translational component to redistribute."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Using the transmitted force convention, what is the direction of the pure clockwise rotational contribution at the upper-right fastener?",
      options: [
        {text: "Right and up", feedback: "This is radial at that corner. A small rotation of the rigid plate instead gives tangential displacement."},
        {text: "Left and up", feedback: "That is the tangential direction for a counterclockwise couple on the fasteners."},
        {text: "Right and down", feedback: "At positive x and y, a small clockwise rotation moves the corner toward increasing x and decreasing y."},
      ],
      correct: 2,
    },
  },
  {
    week: "08", example: 1, after: 2,
    start: {
      prompt: "As a control case, suppose both unconstrained parts warmed uniformly by the same positive amount. What would happen to the initial diametral clearance?",
      options: [
        {text: "It would grow by the same fraction as each diameter.", feedback: "A common expansion factor multiplies the difference of the two original diameters as well."},
        {text: "It would stay exactly fixed because the coefficients match.", feedback: "Equal fractional growth does not produce equal absolute changes when the starting diameters differ."},
        {text: "It would shrink because the shaft expands into the hole.", feedback: "Under uniform free expansion the hole also grows. Its starting diameter is slightly larger."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose the two independently expanded diameters predict overlap. What extra information is needed to estimate the resulting pressure in the assembled fit?",
      options: [
        {text: "Only the shaft’s expansion coefficient", feedback: "The coefficient predicts free strain. It cannot relate contact pressure to elastic deformation."},
        {text: "Radial compliance and contact conditions", feedback: "The two parts must deform to a compatible diameter. Pressure follows from the deformation demand and their combined compliance."},
        {text: "The free overlap divided by the original clearance", feedback: "That dimensionless ratio contains no stiffness scale and cannot supply a pressure."},
      ],
      correct: 1,
    },
  },
  {
    week: "09", example: 1, after: 1,
    start: {
      prompt: "Compare rings of equal small radial width near the inner and outer edges. Under uniform pressure, which ring carries more normal load?",
      options: [
        {text: "The inner ring, since pressure is concentrated at the smaller radius", feedback: "That radial pressure trend belongs to a different contact assumption. The proposed pressure is uniform."},
        {text: "Neither, since both radial widths are the same", feedback: "An equal radial width sweeps more area at greater circumference."},
        {text: "The outer ring, since its area is larger", feedback: "With constant pressure the load on a narrow ring is proportional to its radius times its width."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Uniform wear gave the midpoint radius. Before calculating the uniform-pressure torque, on which side of 45 mm should its effective radius lie for these same faces?",
      options: [
        {text: "Above 45 mm and below 60 mm", feedback: "Uniform pressure weights the outer radii more strongly. The effective arm remains a weighted mean within the annulus."},
        {text: "Exactly 45 mm again", feedback: "A simple radial midpoint assumes equal normal load per unit radius. Constant pressure gives unequal weight to those rings."},
        {text: "Below 45 mm and above 30 mm", feedback: "This would require shifting more normal load inward than the equal-load-per-width distribution."},
      ],
      correct: 0,
    },
  },
  {
    week: "10", example: 1, after: 2,
    start: {
      prompt: "For this comparison let reduction g mean motor turns per drum turn. At the same carriage speed, which part stores more kinetic energy when g rises from 3 to 6?",
      options: [
        {text: "The drum alone", feedback: "Carriage speed fixes drum speed through the unchanged radius. Its inertia is unchanged too."},
        {text: "The motor rotor alone", feedback: "The rotor speed doubles while the drum and carriage speeds stay fixed. Rotor kinetic energy therefore grows fourfold."},
        {text: "The rotor, drum and translating load equally", feedback: "Only rotor speed changes at the specified carriage speed. The transmission does not multiply all physical velocities equally."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "The motor torque has contributions proportional to g and 1/g. At the unconstrained continuous ratio minimizing that torque, how do the contributions compare?",
      options: [
        {text: "The rotor term must vanish.", feedback: "The rotor still accelerates for every positive ratio, so its torque term cannot vanish."},
        {text: "The load term must be twice the rotor term.", feedback: "At such a ratio the falling load term would still outweigh the increasing rotor term in the slope."},
        {text: "The two terms are equal.", feedback: "Setting the slope to zero gives 0.016 = 0.78/g². Multiplication by g equates the two positive torque terms."},
      ],
      correct: 2,
    },
  },
  {
    week: "11", example: 1, after: 1,
    start: {
      prompt: "Assume parallel pulls and opposite torque arms. A tensioner adds 100 N to both belt pulls while the pulley still transmits the same difference. Which shaft demand changes?",
      options: [
        {text: "Bending increases while torque stays fixed.", feedback: "The transverse forces add. Their contributions to the axial torque oppose, so the added equal terms cancel there."},
        {text: "Torque increases while bending stays fixed.", feedback: "This would follow from increasing one pull and reducing the other equally. Here both grow."},
        {text: "Both increase in the same proportion.", feedback: "A sum and a difference respond differently when an equal force is added to both spans."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Keeping the original pulls and bearing spacing, move the pulley from the midpoint to 100 mm from the left bearing. In the simple-support model, which reaction changes most in relative magnitude?",
      options: [
        {text: "The left increases by more than the right falls.", feedback: "The net load is fixed, so any increase at the left equals the decrease at the right. Their old values were equal."},
        {text: "The right increases by more than the left falls.", feedback: "Moving the load closer to the left bearing reduces its moment about that bearing and reduces the right reaction."},
        {text: "Equal magnitudes, opposite signs.", feedback: "The two original reactions are equal. The new values are 800 and 400 N, giving equal fractional changes of opposite sign."},
      ],
      correct: 2,
    },
  },
  {
    week: "12", example: 1, after: 1,
    start: {
      prompt: "For an all-pairings guarantee using only the given bounds, how should the possible half-width of the gap be built?",
      options: [
        {text: "Use the largest individual bound.", feedback: "The other contributors can act in the same direction and make the total larger."},
        {text: "Take the square root of the sum of squared bounds.", feedback: "The bounds are limits without a statistical model. Independence does not exclude simultaneous adverse extremes."},
        {text: "Add the three absolute contributions.", feedback: "Each unit sensitivity transmits its full bounded deviation. The extreme combination can consume the sum."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A supplier proposes reducing the nominal gap by 0.03 mm without changing any tolerances. What would govern acceptance of that setting under inclusive limits?",
      options: [
        {text: "The lower end would fall below 0.10 mm.", feedback: "The present low endpoint is 0.17 mm. Moving it down 0.03 mm still leaves room above the lower limit."},
        {text: "The upper end would just touch 0.40 mm.", feedback: "The interval translates to 0.14 through 0.40 mm. Both ends comply and the high-side allowance is exhausted."},
        {text: "Both endpoints would have identical spare clearance.", feedback: "Equal reserve requires centering on 0.25 mm. This proposed setting is 0.27 mm."},
      ],
      correct: 1,
    },
  },
  {
    week: "13", example: 2, after: 2,
    start: {
      prompt: "Treat the three incidents as separate outages within the required window. Which comparison isolates the panel change before attributing any difference to reliability?",
      options: [
        {text: "Remove diagnosis and verification from both totals.", feedback: "That isolates some labor costs but changes the service boundary. The stage is unavailable during those steps too."},
        {text: "Hold fault count and the other durations fixed.", feedback: "Only access changes in the stated comparison. The other assumptions then stay visible for review."},
        {text: "Reduce the number of faults in proportion to access time.", feedback: "Faster access can shorten an outage. No change in fault occurrence has been established."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Suppose the new panel also requires a repeated alignment check after each access. How much extra checking time per incident would consume the predicted downtime saving?",
      options: [
        {text: "2.5 h per incident", feedback: "The revised total saves 7.5 h over three incidents. Equal extra checks of 2.5 h would spend all of it."},
        {text: "7.5 h per incident", feedback: "This uses the full saving at each incident, charging three times the available hours."},
        {text: "1.5 h per incident", feedback: "This is the unchanged diagnosis duration. It is smaller than the time freed by the panel on each repair."},
      ],
      correct: 0,
    },
  },
  {
    week: "14", example: 2, after: 2,
    start: {
      prompt: "To test the role of interface condition alone, assume both bolts retain the stated loads and the flange stays closed. What should be recalculated when the static friction estimate changes?",
      options: [
        {text: "The preload from the original tightening torque", feedback: "The retained loads are stipulated. A tightening model would answer a different question about how those loads arose."},
        {text: "The axial stiffness fraction C", feedback: "Changing only the shear friction estimate does not change the stated elastic axial model."},
        {text: "The interface friction capacity", feedback: "The interface coefficient converts actual normal compression into a sliding threshold. Use the same concurrent opening load in each case."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose 0.17 remains a credible lower value under service conditions. Which statement should the design review make about the specified 0.40 kN demand?",
      options: [
        {text: "The interface passes because the bolts remain in tension.", feedback: "Remaining clamping contact is necessary for this model, but its shear capacity can still be too low."},
        {text: "The no-slip condition is unproven.", feedback: "One credible contact state can provide only 0.374 kN. Passing at a higher coefficient cannot cover that case."},
        {text: "The lower value proves that the bolts separate.", feedback: "The computed loss is a shear-holding shortfall. The normal force remains positive."},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
