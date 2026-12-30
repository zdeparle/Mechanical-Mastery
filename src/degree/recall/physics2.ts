import figures01 from '../figures/returns/physics2/01'
import figures02 from '../figures/returns/physics2/02'
import figures04 from '../figures/returns/physics2/04'
import figures05 from '../figures/returns/physics2/05'
import figures06 from '../figures/returns/physics2/06'
import figures07 from '../figures/returns/physics2/07'
import figures08 from '../figures/returns/physics2/08'
import figures10 from '../figures/returns/physics2/10'
import figures11 from '../figures/returns/physics2/11'
import figures12 from '../figures/returns/physics2/12'
import figures13 from '../figures/returns/physics2/13'
import figures14 from '../figures/returns/physics2/14'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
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
    drawings:figures02,
    week:"02", anchor:3, objective:"Distinguish induced inner charge from net conductor charge and outer charge.",
    checks:[
      numerical("An isolated conductor initially carries +7 nC net charge. It has exactly one closed cavity, containing only a suspended +3 nC point charge with no contact. At electrostatic equilibrium what total charge lies on the conductor’s outer surface?",
        "Outer charge", "nC", 10, .005,
        "Choose a closed surface in the metal surrounding the cavity.", [
          text("The field in the conducting material vanishes, so the enclosed charge is zero. The cavity wall must carry −3 nC."),
          text("The conductor still has +7 nC overall. Its outer surface must carry +7 − (−3) = +10 nC."),
        ], "The total charge of the isolated conductor plus the point charge is also +10 nC.",
        [[4, "The inner wall carries a negative induced charge. Subtract that signed quantity from the conductor’s total."]]),
      decide("An isolated neutral conductor has two separate closed cavities. The first holds a suspended +4 nC point charge and the second holds a suspended −4 nC point charge. Neither touches the metal. At electrostatic equilibrium, consider the first cavity wall and the outer surface. What net charges do those two surfaces carry, respectively?", [
          ["−4 nC and 0 nC", "A Gaussian surface around the first cavity encloses zero net charge. The two wall totals cancel each other."],
          ["0 nC and 0 nC", "The two point charges sum to zero, but a surface through the metal around just one cavity sees only its own enclosed charges."],
          ["−4 nC and +4 nC", "The first wall is correct. The other cavity also carries induced charge, which enters the balance for the outer surface."],
        ], 0, "Draw a separate Gaussian surface in the metal around each cavity before using the total conductor charge.", [
          text("The field vanishes inside the metal. The enclosed charge around each separate cavity must vanish, so the first wall carries −4 nC and the second +4 nC."),
          text("Their sum is zero. The conductor itself is neutral, leaving 0 nC on the outer surface."),
        ],
        "A Gaussian surface enclosing everything sees two opposite point charges and a neutral conductor. Its net electric flux is zero."),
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
      decide("In a static electric field an electron moves slowly from higher to lower potential. An external agent balances the electric force so kinetic energy stays constant. No other forces act. What is the sign of the agent’s work?", [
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
    drawings:figures04,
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
    drawings:figures05,
    week:"05", anchor:5, objective:"Predict resistor heating under fixed voltage and fixed current without mixing their boundary conditions.",
    checks:[
      decide("Two identical resistors warm until each resistance is 20% above its starting value. One is held at fixed nonzero voltage, the other at fixed nonzero current. How do their individual heating powers change?", [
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
    drawings:figures06,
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
    drawings:figures07,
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
    drawings:figures08,
    week:"08", anchor:2, objective:"Combine magnetic fields from long parallel wires using the current directions and unequal distances.",
    checks:[
      numerical("Two long straight wires in vacuum run parallel to +z through (x, y) = (0, 0) and (0.12, 0) m. They carry steady currents of 3 A and 4 A respectively, both along +z. At (0.04, 0) m, find the signed y component of their combined magnetic field. Take μ₀/(2π) = 2.0 × 10⁻⁷ T·m/A and use right-handed axes.",
        "Field component", "μT", 5, 0.005,
        "Find the radial distance from each wire separately, then assign each field a direction.", [
          text("The probe lies 0.04 m to the right of the first wire and 0.08 m to the left of the second. Their fields point along +y and −y respectively."),
          text("In microteslas the sum is 0.20 × (3/0.04 − 4/0.08) = 15 − 10 = +5 μT."),
        ],
        "The first wire carries only three quarters as much current but is twice as close. Its field must be 1.5 times as strong.",
        [[25, "This adds field magnitudes. With parallel currents the fields point in opposite directions between the wires."]]),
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
    drawings:figures10,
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
    drawings:figures11,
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
      numerical("A single linearly polarized sinusoidal plane wave travels in vacuum. At one positive crest of its magnetic x component, the magnetic field is (0.45, −0.60, 0) μT. What is the peak electric field magnitude? Use c = 3.00 × 10⁸ m/s.",
        "Electric amplitude", "V/m", 225, 0.05,
        "In linear polarization the field oscillates along one fixed line. Reconstruct the full vector magnitude at its crest.", [
          text("The fixed direction makes the extrema of the nonzero components occur together. The peak magnetic magnitude is √(0.45² + 0.60²) = 0.75 μT."),
          text("For this traveling vacuum wave the electric amplitude is c times the magnetic amplitude. Multiplying 3.00 × 10⁸ by 0.75 × 10⁻⁶ gives 225 V/m."),
        ],
        "The larger magnetic component alone would give 180 V/m. The full result exceeds that and is less than the 315 V/m obtained by adding absolute components.",
        [[135, "This uses the x component only. The y component contributes to the magnitude even though it is negative."]]),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:3, objective:"Use the sign of thin-lens image distance to distinguish a virtual upright image from a real inverted one.",
    checks:[
      numerical("A thin lens in air initially gives a sharp image on a screen 90 mm behind it for a real object 45 mm in front. Move the object 25 mm toward the fixed lens. Under paraxial optics, what is the new signed image distance? Take a real image on the screen side as positive.",
        "Image distance", "mm", -60, 0.05,
        "Recover focal length from the first object and screen, then update only the object distance.", [
          text("The original distances give 1/f = 1/45 + 1/90 = 1/30 per millimeter. The new object distance is 45 − 25 = 20 mm."),
          text("Now 1/s′ = 1/30 − 1/20 = −1/60 per millimeter. The new image distance is −60 mm, on the object side."),
        ],
        "The new magnification is −(−60)/20 = +3. The upright virtual image cannot be focused on the screen by sliding it behind the lens.",
        [[60, "This gives the distance without its sign. At the new setting the object lies inside the focal distance."]]),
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
    drawings:figures13,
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
      numerical("In a normal-incidence Michelson interferometer in vacuum, both mirrors A and B move directly away from the splitter. The round-trip path of A minus that of B increases monotonically. A phase tracker records exactly 18 full cycles of increase with no missed cycles at wavelength 500 nm. Mirror B travels 1.70 μm. How far does A move?",
        "Mirror A travel", "μm", 6.2, 0.005,
        "Apply the fringe count to the difference of the two round trips.", [
          text("The increase in path difference is 18 × 500 nm = 9.00 μm. Light travels to each mirror and back."),
          text("Thus twice the difference in mirror travels is 9.00 μm. Mirror A must move 4.50 μm farther than B, or 1.70 + 4.50 = 6.20 μm."),
        ],
        "The two round trips increase by 12.40 μm and 3.40 μm. Their difference is 9.00 μm, exactly 18 wavelengths.",
        [[4.5, "This is the additional travel of A relative to B. The reference mirror moves too."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Distinguish the sampling limit from a guaranteed reading of a periodic scale.",
    checks:[
      {...numerical("A read head moves at +0.33 m/s over a sinusoidal scale moving at −0.15 m/s along the same axis. Velocities are constant in one lab frame. The scale period is 60 μm. What uniform sampling rate gives exactly five sample intervals per cycle?",
        "Sampling rate", "kHz", 40, 0,
        "Find the speed at which the marks pass the head before using the scale pitch.", [
          text("Relative speed is 0.33 − (−0.15) = 0.48 m/s. The cycle rate is 480,000 μm/s divided by 60 μm, or 8000 cycles/s."),
          text("Five intervals per cycle need 5 × 8000 = 40,000 samples/s. The clock rate is 40 kHz."),
        ],
        "One interval lasts 25 μs. The head and scale advance 12 μm relative to each other in that time, exactly one fifth of a period.",
        [[27.5, "This uses the head speed alone. Motion of the scale brings the next mark to the head sooner."]]),context:"specified limit",
        limitFeedback:{
          below:"Too few readings fall in each period. Check the relative speed of the head and scale, since they move in opposite directions.",
          above:"The sampler would take more readings than the specified ratio. Check the relative distance advanced in one sample interval.",
        }},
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
