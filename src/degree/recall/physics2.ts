import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Superpose signed electric fields from point charges before computing force on a test charge.",
    checks:[
      decide("Two positive point charges lie on a line in vacuum. The left charge is four times the right charge. Where on the open segment between them is the electric field zero?", [
          ["Halfway between them","At equal distance the stronger source gives four times the field magnitude."],
          ["One third of the way from the left","This puts the point closer to the stronger charge and increases the imbalance."],
          ["Two thirds of the way from the left","The stronger charge must be twice as far away for equal field magnitudes."],
        ], 2, "Between positive charges the fields oppose. Match their magnitudes.", [
          text("Let x be the distance from the left and L the separation. The balance reads 4/x² = 1/(L − x)²."),
          text("Positive distances give x = 2(L − x), hence x = 2L/3."),
        ], "The point lies nearer the weaker charge, compensating for its smaller source strength."),
      numerical("On the x axis a +2.0 nC point charge sits at −0.30 m and a +1.0 nC charge at +0.20 m. Find the signed x component of electric field at the origin in vacuum. Use positive to the right and k = 9.0 × 10⁹ N·m²/C².",
        "Electric field", "N/C", -25, .05,
        "At the origin each positive charge pushes a positive test charge away from itself.", [
          text("The left charge contributes +18/0.30² = +200 N/C. The right contributes −9/0.20² = −225 N/C."),
          text("The net field is −25 N/C, toward the left."),
        ], "The nearer source wins despite its smaller charge because distance enters squared.",
        [[425, "This adds the two field magnitudes. Their directions oppose at the origin."]]),
    ]
  },
  {
    week:"02", anchor:3, objective:"Distinguish induced inner charge from net conductor charge and outer charge.",
    checks:[
      numerical("An isolated conductor initially carries +7 nC net charge. A point charge of +3 nC is suspended without contact in its only empty cavity. At electrostatic equilibrium what total charge lies on the conductor’s outer surface?",
        "Outer charge", "nC", 10, .005,
        "Choose a closed surface in the metal surrounding the cavity.", [
          text("The field in the conducting material vanishes, so the enclosed charge is zero. The cavity wall must carry −3 nC."),
          text("The conductor still has +7 nC overall. Its outer surface must carry +7 − (−3) = +10 nC."),
        ], "The total charge of the isolated conductor plus the point charge is also +10 nC.",
        [[4, "The inner wall carries a negative induced charge. Subtract that signed quantity from the conductor’s total."]]),
      decide("A negative charge is suspended in the only cavity of a neutral isolated conductor. It moves closer to one side without touching the metal. After electrostatic equilibrium returns, what changes about the total inner-wall charge?", [
          ["It stays equal and opposite to the enclosed point charge.","Gauss’s law applied inside the metal fixes the total regardless of the point’s position."],
          ["It becomes larger because the charge is nearer to one wall.","Near-wall density can increase locally without changing the integrated charge."],
          ["It becomes zero because the conductor is neutral.","Neutrality requires the two conductor surface totals to cancel each other."],
        ], 0, "Can the electric field in the surrounding metal remain zero if the enclosed net charge changes?", [
          text("A Gaussian surface within the metal surrounding the cavity has zero flux. Thus the inner-wall and point charges sum to zero."),
          text("Moving the point can redistribute surface charge but leaves the required total unchanged."),
        ], "The outer surface carries the opposite of the inner total to preserve conductor neutrality."),
    ]
  },
  {
    week:"03", anchor:1, objective:"Recover signed work and potential-energy change when the moving charge is negative.",
    checks:[
      withWords(numerical("A particle with charge −4.0 μC moves from a point at −3 V to one at +12 V in a static electric field. What signed work does the electric field do? Express the result in millijoules.",
        "Field work", "mJ", .06, .00005,
        "Work by the field is the negative of the change in electric potential energy.", [
          text("The potential change is +15 V. Multiplying by the negative charge gives a potential-energy change of −60 μJ."),
          text("The field does +60 μJ, equivalent to +0.060 mJ."),
        ], "A negative charge can gain kinetic energy while moving toward a higher electric potential.",
        [[-.06, "This is the signed change of potential energy. Field work has the opposite sign."]])),
      decide("An electron moves slowly from a higher electric potential to a lower one. An external agent balances the electric force and the kinetic energy stays constant. No other forces act. What is the sign of the agent’s work?", [
          ["Negative","Moving a positive charge this way would lower its potential energy. The electron has the opposite sign."],
          ["Positive","The negative charge undergoes a negative voltage change, so its potential energy rises."],
          ["Zero","The total work is zero. The two individual forces can do nonzero, opposite work."],
        ], 1, "If kinetic energy is unchanged, which energy does the agent change?", [
          text("The product of negative charge and negative potential change is positive. The electric field therefore does negative work."),
          text("The agent supplies the same amount of positive work to keep kinetic energy fixed."),
        ], "Reverse the motion and the field supplies energy while the agent removes it."),
    ]
  },
  {
    week:"04", anchor:2, objective:"Decide what stays fixed when changing a capacitor and use the appropriate energy expression.",
    checks:[
      decide("An ideal parallel-plate capacitor remains connected to a fixed-voltage source. With no fringing or leakage, a dielectric fully fills the original gap and triples its capacitance. What happens to stored field energy?", [
          ["It triples.","Voltage stays fixed, so energy scales directly with capacitance."],
          ["It falls to one third.","This result would hold for an isolated capacitor of fixed charge."],
          ["It stays unchanged.","The source transfers extra charge as capacitance increases."],
        ], 0, "Identify which electrical quantity the source maintains.", [
          text("At fixed voltage V the stored energy is CV²/2. Replacing C by 3C triples that expression."),
          text("The final plate charge also triples because Q = CV. Isolated-charge reasoning would give a different result."),
        ], "The field energy alone is one part of a balance that can also include source work and mechanical work."),
      numerical("An isolated ideal capacitor initially has 12 nF capacitance and 20 V across it. Its plates are moved so that capacitance falls to 8 nF, with no charge leakage. What is the new voltage magnitude?",
        "Voltage", "V", 30, .01,
        "Which quantity can remain stored even after the source is removed?", [
          text("The initial charge magnitude is 12 nF × 20 V = 240 nC. Isolation preserves this charge."),
          text("The new voltage is 240 nC / 8 nF = 30 V."),
        ], "Smaller capacitance with the same charge demands a larger voltage. Stored energy increases with the separation work.",
        [[20, "An attached ideal voltage supply would hold the original voltage. This capacitor is isolated."]]),
    ]
  },
  {
    week:"05", anchor:5, objective:"Predict resistor heating under fixed voltage and fixed current without mixing their boundary conditions.",
    checks:[
      decide("Two identical resistors warm until each resistance is 20% higher than initially. One is on an ideal voltage source and one on an ideal current source. How do their individual heating powers change?", [
          ["Both powers rise by 20%.","This holds for the fixed-current resistor. The voltage source lets its current fall."],
          ["Fixed-voltage power falls and fixed-current power rises.","The two appropriate formulas put resistance in opposite positions."],
          ["Fixed-voltage power rises and fixed-current power falls.","This reverses the role of the controlled electrical variable."],
        ], 1, "Use V²/R for one resistor and I²R for the other.", [
          text("At fixed voltage a resistance factor of 1.2 divides the initial power by 1.2. At fixed current it multiplies power by 1.2."),
          text("The voltage-driven resistor drops to about 83.3% power. The current-driven one reaches 120%."),
        ], "Starting from equal power, the current-driven element would now dissipate more."),
      numerical("A 24 Ω resistor dissipates 6 W on a constant-voltage source. Warming changes its resistance to 32 Ω. The source voltage stays fixed. What new electrical heating power is generated?",
        "Power", "W", 4.5, .005,
        "Recover voltage squared from the initial operating point.", [
          text("The original power gives V² = 6 × 24 = 144 V², or 12 V."),
          text("At 32 Ω the power is 144/32 = 4.50 W."),
        ], "The current falls from 0.50 to 0.375 A. Multiplying the latter by 12 V confirms the result.",
        [[8, "This uses the original current with the new resistance. The source holds voltage fixed and current falls."]]),
    ]
  },
  {
    week:"06", anchor:3, objective:"Account for the finite input resistance of a voltage probe before inferring a node voltage.",
    checks:[
      numerical("An ideal 9 V supply drives 6 kΩ in series with 12 kΩ to ground. A voltmeter of input resistance 12 kΩ is connected across the 12 kΩ resistor. At steady state what voltage does it read, positive at the junction?",
        "Reading", "V", 4.5, .005,
        "The meter provides another path between the junction and ground.", [
          text("Two 12 kΩ resistances in parallel form 6 kΩ. The loaded divider therefore has equal upper and lower resistances."),
          text("The junction is halfway from ground to 9 V, giving 4.50 V."),
        ], "With 4.5 V across each lower branch the two currents are 0.375 mA apiece, matching 0.750 mA from above.",
        [[6, "The unloaded divider gives 6 V. The finite meter resistance changes the lower branch."]]),
      decide("A positive DC source has a fixed positive series resistance. Two idealized voltage probes have equal finite input resistances, each in parallel with a different finite input capacitance. After all transients decay, how do their readings compare when connected individually across the output?", [
          ["The larger capacitance gives a higher final voltage.","Stored charge increases with capacitance at a given voltage. It does not sustain DC current."],
          ["The larger capacitance gives a lower final voltage.","This can occur during charging, but the transient has ended."],
          ["Both settle to the same loaded voltage.","Only their equal input resistances draw steady current."],
        ], 2, "What current does a capacitor draw at constant voltage?", [
          text("Each input capacitance acts in parallel with its input resistance. Its current C dV/dt vanishes at steady state."),
          text("Both meters therefore leave the same DC divider between source resistance and meter resistance."),
        ], "The two charging times can differ even though the final readings agree."),
    ]
  },
  {
    week:"07", anchor:1, objective:"Use a right-handed cross product and the charge sign to determine a magnetic-force component.",
    checks:[
      decide("A negative test charge moves along positive x through a uniform magnetic field pointing along positive z. In right-handed axes, which direction is the magnetic force?", [
          ["Positive y","The velocity crossed with field points along negative y, then negative charge reverses it."],
          ["Negative y","This is the direction of the cross product for a positive charge."],
          ["Negative x","A magnetic force alone is perpendicular to velocity, so it cannot point directly backward."],
        ], 0, "Compute the direction for a positive charge first.", [
          text("The cross product of the positive x and positive z directions is negative y."),
          text("Multiplying by a negative charge changes the force direction to positive y."),
        ], "The force is perpendicular to both the velocity and field and does no instantaneous work."),
      numerical("A +6 μC test charge moves at (3, 4, 0) m/s in a uniform field (0, 0, 0.50) T. Using right-handed axes, find the signed x component of magnetic force.",
        "Force component", "μN", 12, .005,
        "For the x component, use the y and z components of velocity and field.", [
          text("The x component of velocity crossed with field is 4 × 0.50 − 0 = 2 in SI units."),
          text("Multiplying by +6 μC gives +12 μN."),
        ], "The y component is −9 μN. Their dot product with velocity is proportional to 12 × 3 − 9 × 4 = 0.",
        [[15, "Using the full speed gives the total force magnitude. The requested x component uses the transverse y velocity."]]),
    ]
  },
  {
    week:"08", anchor:2, objective:"Combine magnetic fields from long parallel wires using the current directions and unequal distances.",
    checks:[
      numerical("Two very long parallel wires in air lie at x = 0 and x = 0.12 m, both carrying current along positive z. Their currents are 3 A and 6 A respectively. At x = 0.06 m, y = 0, find the signed y component of magnetic field. Both wires lie at y = 0. Take μ₀/(2π) = 2.0 × 10⁻⁷ T·m/A and use right-handed axes.",
        "Field component", "μT", -10, .005,
        "At the midpoint, does each wire’s right-hand rule point the same way?", [
          text("The point is to the right of the 3 A wire, giving +10 μT along y. It is left of the 6 A wire, giving −20 μT."),
          text("The vector sum gives −10 μT along y. The stronger wire dominates."),
        ], "Making the currents equal would cancel the fields at this midpoint.",
        [[30, "Adding magnitudes ignores that each current circulates the field in the opposite direction at this point."]]),
      decide("Two long parallel wires carry equal currents in opposite directions. Consider points on the line joining them in a transverse plane. Which statement holds strictly between the wires?", [
          ["The fields cancel at the midpoint.","Opposite currents reverse one field relative to the equal-current case."],
          ["The fields point the same way throughout the interval.","Reversing both the side of the wire and the current direction preserves the field direction."],
          ["The fields oppose but never cancel.","The two directions agree throughout this segment."],
        ], 1, "Determine the field from each wire separately on its side facing the other wire.", [
          text("For equal current directions, the right-hand rule makes the fields between wires oppose."),
          text("Reversing one current reverses its field at every point. The fields now reinforce, even when the distances differ."),
        ], "At the midpoint their magnitudes are equal, so the total is twice either single-wire magnitude."),
    ]
  },
  {
    week:"09", anchor:1, objective:"Use signed flux linkage to recover an induced voltage and distinguish flux from rate of change.",
    checks:[
      decide("A coil rotates at constant nonzero angular speed in a uniform field. Its signed flux per turn follows Φ₀ cos(ωt), with Φ₀ positive. When is the magnitude of its induced voltage greatest?", [
          ["At the largest positive flux","The flux has zero slope at that peak."],
          ["At the largest negative flux","The flux also has zero slope at the negative extreme."],
          ["At each crossing through zero flux","The absolute slope of the cosine is largest at these crossings."],
        ], 2, "Which changes faster, a cosine near its peak or near a zero crossing?", [
          text("The induced voltage is minus the rate of change of total flux linkage. Differentiating the cosine gives a sine."),
          text("The sine has unit magnitude where the cosine vanishes, so the induced voltage magnitude peaks at zero flux."),
        ], "Stopping the coil removes the voltage even if the field and flux remain large."),
      numerical("A 75-turn stationary winding has the same signed flux in each turn. Over 12 ms it changes linearly from +0.30 mWb to −0.18 mWb per turn. Use a positive loop direction paired with the positive flux normal by the right-hand rule. Find the signed induced emf.",
        "Induced emf", "V", 3, .005,
        "Subtract the initial flux from the final flux before applying the winding count.", [
          text("The change per turn is −0.48 mWb. Dividing by 12 ms gives −0.040 Wb/s per turn."),
          text("Faraday’s law negates the rate of total linkage, so the induced emf is −75 × (−0.040) = +3.00 V."),
        ], "The positive emf would drive current supporting positive flux, opposing the decrease.",
        [[-3, "The flux-linkage rate is negative. The induced emf has the opposite sign in the specified orientation."]]),
    ]
  },
  {
    week:"10", anchor:3, objective:"Identify series resonance from cancellation of inductive and capacitive reactance.",
    checks:[
      withWords(numerical("A sinusoidal source drives a series circuit containing a 40 mH ideal inductor, a 10 μF ideal capacitor and a positive constant resistance. At what frequency in cycles per second do the two reactances cancel?",
        "Frequency", "Hz", 1/(2*Math.PI*Math.sqrt(.04*1e-5)), .05,
        "Set the magnitudes ωL and 1/(ωC) equal.", [
          text("The cancellation condition gives ω² = 1/(LC). Convert the component values to 0.040 H and 0.000010 F."),
          text("The angular frequency is about 1581 rad/s. Dividing by 2π gives 251.65 Hz."),
        ], "At that rate each reactance has magnitude about 63.25 Ω. Their imaginary parts have opposite signs.",
        [[1/Math.sqrt(.04*1e-5), "This is the angular frequency. A cycle contains 2π radians."]])),
      decide("An ideal series RLC circuit with positive resistance is driven by a sinusoidal voltage of fixed amplitude. A technician doubles the resistance and leaves L and C unchanged. What changes at the current-amplitude peak?", [
          ["The peak frequency stays fixed and peak current halves.","Only the real part of the impedance changes at cancellation."],
          ["The peak frequency doubles and peak current stays fixed.","The inductive and capacitive reactances still cancel at their old frequency."],
          ["The peak frequency halves and peak current doubles.","Increasing resistance increases the minimum impedance and reduces current."],
        ], 0, "Find the frequency that minimizes the magnitude of the series impedance.", [
          text("The squared impedance magnitude is R² + (ωL − 1/(ωC))². Its minimum occurs where the second term vanishes."),
          text("That frequency depends only on L and C. The peak current amplitude is the voltage amplitude divided by R."),
        ], "At very small and very large frequencies the reactive terms dominate and suppress the current."),
    ]
  },
  {
    week:"11", anchor:3, objective:"Relate electric and magnetic fields in a single traveling vacuum plane wave, including propagation direction.",
    checks:[
      decide("In a single plane wave traveling in vacuum, the electric field points along positive y and the magnetic field along negative x at an instant. Which way does energy travel in right-handed axes?", [
          ["Negative z","That direction follows B crossed with E, the reversed order."],
          ["Positive z","The energy direction follows E crossed with B, which is positive z."],
          ["Negative x","The wave travels perpendicular to its magnetic field."],
        ], 1, "Use the electric vector as the first factor in the cross product.", [
          text("The energy flux in vacuum is proportional to E × B. Positive y crossed with positive x would give negative z."),
          text("The actual magnetic field points along negative x, reversing the cross product to positive z."),
        ], "Positive z crossed with positive y yields negative x, reproducing the field orientation."),
      numerical("A traveling sinusoidal plane wave in vacuum has magnetic-field amplitude 0.80 μT. What is the electric-field amplitude? Use c = 3.00 × 10⁸ m/s.",
        "Electric amplitude", "V/m", 240, .05,
        "Compare like quantities, using amplitudes for both fields.", [
          text("The electric amplitude is c times the magnetic amplitude. Convert 0.80 μT to 0.80 × 10⁻⁶ T."),
          text("Multiplying by 3.00 × 10⁸ m/s gives 240 V/m."),
        ], "Dividing by the speed of light must return a field below one microtesla.",
        [[240/Math.sqrt(2), "Dividing the peak by √2 gives the sinusoidal RMS value. Both quantities here are specified as amplitudes."]]),
    ]
  },
  {
    week:"12", anchor:3, objective:"Use the sign of thin-lens image distance to distinguish a virtual upright image from a real inverted one.",
    checks:[
      numerical("A 40 mm focal-length converging thin lens views a real object 30 mm in front of it. Use positive distance for a real image on the opposite side and negative for a virtual image on the object side. Find the signed image distance.",
        "Image distance", "mm", -120, .1,
        "An object closer to the lens than its focal point produces which kind of image?", [
          text("Subtract the reciprocal object distance from the reciprocal focal length.", String.raw`\frac1{s'}=\frac1{40}-\frac1{30}=-\frac1{120}\ \mathrm{mm}^{-1}`),
          text("The image distance is −120 mm. The negative sign places it on the same side as the object."),
        ], "The lateral magnification −s′/s is +4, consistent with an upright magnified image.",
        [[120, "The magnitude is correct. A positive distance would describe a real image on the far side."]]),
      decide("An ideal single thin lens has a real object at a positive distance. Its lateral magnification is +0.5 under the convention m = −s′/s. What does that imply about the image?", [
          ["It is real and half as tall.","The positive magnification requires a negative image distance for a real object."],
          ["It is virtual and twice as tall.","The image-to-object height ratio of 0.5 makes the image smaller."],
          ["It is virtual, upright and half as tall.","The sign fixes orientation, and s′ = −0.5s puts the image on the object side."],
        ], 2, "Separate what the sign and magnitude of m tell you.", [
          text("A positive height ratio means an upright image. A ratio of 0.5 makes its height half the object’s."),
          text("From s′ = −ms and s > 0 the image distance is negative. The image is virtual."),
        ], "Using those distances in the thin-lens relation gives a negative focal length, consistent with a diverging lens."),
    ]
  },
  {
    week:"13", anchor:4, objective:"Translate a signed mirror displacement into a round-trip optical path change and fringe count.",
    checks:[
      decide("One mirror of a Michelson interferometer moves away from the beam splitter by one quarter of the vacuum wavelength. The other arm is fixed. Assume equal coherent beam amplitudes, normal incidence and vacuum paths. A detector starts at a bright maximum. Where does it end?", [
          ["At a dark minimum","The return trip doubles the displacement into a half-wavelength path increase."],
          ["Halfway between bright and dark in intensity","That would require a quarter-wavelength optical path increase, half of the actual change."],
          ["At another bright maximum","A full-wavelength optical path change requires half a wavelength of mirror motion."],
        ], 0, "The light crosses the changed arm twice.", [
          text("Mirror motion λ/4 adds λ/2 to the round trip. The phase difference therefore increases by π."),
          text("Equal fields initially in phase become opposite in phase. Their amplitudes cancel at the detector."),
        ], "A second identical movement would produce one full fringe and restore the bright maximum."),
      numerical("A stage moves one mirror of a normal-incidence Michelson interferometer monotonically away from the splitter. The other arm is fixed. A detector tracks 25 complete intensity cycles with no missed cycles. For 640 nm light in vacuum, how far did the mirror move?",
        "Mirror travel", "µm", 8, .005,
        "One intensity period corresponds to a whole wavelength of optical path change.", [
          text("The 25 cycles require 25 × 640 nm = 16,000 nm of additional round-trip path."),
          text("Mirror travel is half that length, or 8000 nm = 8.00 µm."),
        ], "Moving the mirror 0.320 µm per fringe gives the same travel over 25 fringes.",
        [[16, "This is the optical path change. Both the outward and return paths lengthen as the mirror moves."]]),
    ]
  },
  {
    week:"14", anchor:4, objective:"Distinguish the sampling limit from a guaranteed reading of a periodic scale.",
    checks:[
      numerical("A stage crosses an ideal sinusoidal scale with spatial period 40 µm at constant speed 0.30 m/s. A uniform sampler must take five readings per cycle. What sampling rate meets that exact ratio?",
        "Sampling rate", "kHz", 37.5, .005,
        "Convert travel per second into cycles per second first.", [
          text("The stage covers 300,000 µm each second. Dividing by 40 µm gives 7500 cycles/s."),
          text("Five samples per cycle require 37,500 samples/s, or 37.5 kHz."),
        ], "At this rate the stage travels 8 µm per sample. Five such intervals make one period.",
        [[15, "This provides two samples per cycle. The stated requirement is five."]]),
      decide("A moving scale produces two simultaneous signals A sin θ and A cos θ, with the same constant amplitude A > 0. The phase increases uniformly. A noiseless logger samples both channels together exactly twice per cycle at equal intervals. Which pattern is guaranteed for every starting phase?", [
          ["Both logs alternate between their positive and negative peaks.","When one signal reaches a peak, the other passes through zero. A half-cycle step cannot put both at peaks together."],
          ["At least one log alternates between opposite nonzero values.","The pair has constant nonzero magnitude. Advancing half a cycle reverses both signs."],
          ["One log stays at zero while the other alternates between peaks.","This happens if a channel starts at a zero crossing. At θ = π/4 both readings are nonzero."],
        ], 1, "What is the sum of the squares of a simultaneous pair? Then advance the phase by half a cycle.", [
          text("The sum of the squares is A² at every reading. At least one channel is nonzero in the first simultaneous pair."),
          text("A phase step of π negates both entries. A channel starting at a nonzero value therefore alternates between that value and its negative."),
        ], "At θ = π/4 the first pair has two entries A/√2. Neither channel reaches a peak in this record, yet the pair still gives the amplitude."),
    ]
  },
] satisfies RecallPair[]
