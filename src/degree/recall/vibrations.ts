import figures01 from '../figures/returns/vibrations/01'
import figures05 from '../figures/returns/vibrations/05'
import figures06 from '../figures/returns/vibrations/06'
import figures07 from '../figures/returns/vibrations/07'
import figures11 from '../figures/returns/vibrations/11'
import figures14 from '../figures/returns/vibrations/14'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:2, objective:"Reflect mass and rotary inertia into the chosen displacement using squared velocity ratios.",
    checks:[
      numerical("A frictionless slider drives a solid flywheel through a taut inextensible belt with no slip. The belt speed equals slider speed. Flywheel inertia is 0.018 kg·m² about its fixed axis and the belt runs on a 60 mm radius hub. How much mass does the wheel alone add to the slider coordinate?",
        "Reflected mass", "kg", 5, .004,
        "Write the wheel’s kinetic energy using slider speed.", [
          text("With slider speed v the wheel spins at v/0.060 in radians per second. Substitute that rate into the rotational energy."),
          text("Read the equivalent mass from the coefficient of half the squared speed.", String.raw`\tfrac12 J(v/r)^2=\tfrac12 m_{\rm eq}v^2,\qquad m_{\rm eq}=0.018/0.060^2=5\ \mathrm{kg}`),
        ], "At 1 m/s both descriptions store 2.5 J.",
        [[1.25, "Using 120 mm treats the hub diameter as the moment arm. The belt travels one radius per radian."]]),
      decide("A lever couples two translating masses to a test carriage. Each mass moves at half carriage speed, one forward and one backward. Both masses equal m. What combined mass do they contribute at the carriage, ignoring lever inertia?", [
          ["Zero","The opposed momenta can cancel. Both kinetic energies remain positive."],
          ["m","This uses speed ratios once. Each kinetic energy scales with speed squared."],
          ["m/2","Each mass contributes m/4 at the carriage. The contributions add."],
        ], 2, "Compare energies at the same carriage velocity.", [
          text("When the carriage has speed v, the two masses each store half of m times (v/2)²."),
          text("Together they store mv²/4, the energy of a mass m/2 traveling at v."),
        ], "Reversing either lever does not change this result when the speed magnitude stays fixed."),
    ]
  },
  {
    week:"02", anchor:2, objective:"Recover the undamped natural rate from the period and exponential envelope of underdamped motion.",
    checks:[
      decide("Two viscously damped free decays have the same time between successive positive peaks. Trace B has a larger exponential decay rate than trace A. Which has the greater undamped natural frequency?", [
          ["Trace B","Its complex pole has the same imaginary part but a larger negative real part in magnitude."],
          ["Trace A","For the same damped rate a smaller decay rate reduces the pole magnitude."],
          ["Both are equal","The measured periods constrain the damped rates. The envelope still enters the undamped frequency."],
        ], 0, "Separate cycles per second from the rate of amplitude loss.", [
          text("Equal periods give equal imaginary parts of the oscillatory roots. Write those roots as −a ± iωd."),
          text("The natural angular frequency is the root magnitude. Increasing positive a increases it at fixed ωd.", String.raw`\omega_n^2=a^2+\omega_d^2`),
        ], "Only in the zero-damping limit do the natural and observed angular frequencies coincide."),
      numerical("A test piece has fitted free motion proportional to exp(−7t) cos(24t + φ) with time in seconds. Assume one linear mode with viscous damping. Find its undamped angular frequency.",
        "Undamped angular frequency", "rad/s", 25, .005,
        "Recover the real quadratic whose conjugate roots generate this trace.", [
          text("The characteristic roots are −7 ± 24i per second. Their product sets the constant term of the monic quadratic."),
          text("That constant is 7² + 24² = 625 s⁻². Taking its positive square root gives 25 rad/s."),
        ], "The corresponding damping ratio is 7/25, consistent with oscillatory decay.",
        [[24, "The cosine supplies the damped angular frequency. The envelope rate contributes to the undamped value."]]),
    ]
  },
  {
    week:"03", anchor:3, objective:"Identify what one free decay leaves undetermined and choose a second test that fixes the scale.",
    checks:[
      numerical("The free decay of a small carriage gives undamped natural rate 30 rad/s. A rigid 1.50 kg payload lowers that inferred undamped rate to 24 rad/s. The single translating mode and linear support stiffness are unchanged. What was the moving mass before adding the payload?",
        "Original moving mass", "kg", 8/3, .003,
        "The stiffness recovered from each mass and undamped rate must agree.", [
          text("Write the same stiffness for the original and loaded carriage.", String.raw`900m=576(m+1.50)`),
          text("The payload adds 864 N/m on the right. Divide by the difference of the squared rates, 324 s⁻², to recover 8/3 kg, about 2.667 kg."),
        ], "Both trials give 2400 N/m. The heavier run has the lower natural rate.",
        [[6, "Using a linear frequency ratio gives 6 kg. For a fixed stiffness it is the squared frequency that varies inversely with mass."]]),
      decide("An unforced decay from known displacement and zero velocity fits a linear viscous oscillator. Two candidate models share k/m and c/m. Which additional ideal test distinguishes different absolute stiffness values?", [
          ["Record more cycles from the same release.","Both models solve the same normalized initial-value problem throughout the motion."],
          ["Measure static deflection under a known added force.","A calibrated force gives a dimensional reference. The incremental deflection depends on k itself."],
          ["Repeat the release from twice the displacement.","Linearity doubles both histories and preserves their agreement."],
        ], 1, "Find a test whose input remains fixed when m, c and k are all scaled together.", [
          text("Dividing the unforced equation by mass removes the common scale. More time or a different starting displacement leaves that symmetry intact."),
          text("A known nonzero static force instead gives k directly through its displacement increment. The free decay then supplies the remaining ratios."),
        ], "If every coefficient doubles, a fixed static load produces half the previous deflection."),
    ]
  },
  {
    week:"04", anchor:2, objective:"Separate the in-phase and quadrature parts of harmonic dynamic stiffness before inferring a physical coefficient.",
    checks:[
      decide("A single viscous oscillator is in steady response to sinusoidal direct forcing. At one positive frequency the displacement lags the force by exactly 90°. Stiffness, mass and damping are positive. Which relation must hold there?", [
          ["The force is opposite the velocity.","The velocity leads displacement by 90°, placing it in phase with this force."],
          ["The spring and damper force magnitudes match.","That requires another condition on damping. Quadrature alone cannot set this ratio."],
          ["The inertia and stiffness terms cancel.","The in-phase dynamic stiffness vanishes, leaving only the viscous term."],
        ], 2, "Use displacement as the phase reference and express the required drive force.", [
          text("Spring and inertia terms lie along the real axis with opposite signs. The viscous term lies in quadrature with displacement."),
          text("For the force to lead displacement by a quarter cycle its real component must vanish. Thus k = mΩ²."),
        ], "The drive then supplies the damper’s loss. A displacement-amplitude maximum need not occur at this rate."),
      numerical("At 50 rad/s a shaker produces a 0.40 mm peak displacement. Refer phase to this displacement using the positive complex exponential. The required drive-force phasor is (−3 + 2i) N peak. For a single viscous oscillator find the damping coefficient.",
        "Viscous coefficient", "N·s/m", 100, .05,
        "Which force component is in phase with velocity?", [
          text("Peak velocity is 50 × 0.00040 = 0.020 m/s and leads displacement by 90°. The corresponding force component is +2 N."),
          text("Divide the quadrature force by peak velocity. The result is 100 N·s/m."),
        ], "The −3 N real component shows that the inertial term exceeds the spring term. It supplies no mean power.",
        [[Math.sqrt(13)/.02, "Using the total force magnitude includes the reactive component. Only the velocity-aligned force supplies viscous loss."]]),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:1, objective:"Recover mount travel from the phase-sensitive difference of mass and base motion.",
    checks:[
      decide("Two displacement probes share a reference and sign convention. The base and the instrument it supports both move sinusoidally at one frequency with the same 0.70 mm peak amplitude. Relative phase was lost. Which peak mount travel is consistent with the readings?", [
          ["Any value from 0 to 1.40 mm","The difference ranges from cancellation in phase to addition in opposite phase."],
          ["Only zero travel at this frequency","Equal amplitudes can belong to signals with different phases."],
          ["Only 1.40 mm at this frequency","Adding magnitudes assumes opposite phase, which these records cannot establish."],
        ], 0, "Try two pairs of traces with identical peak readings but different timing.", [
          text("The mount motion is the top displacement minus the base displacement. The peak is the length of the phasor difference."),
          text("Equal phasors give zero and opposite phasors give 1.40 mm. Rotating the relative phase continuously gives every intermediate value."),
        ], "A synchronized pair of peak times would supply the missing phase for single-frequency records."),
      numerical("A moving base has displacement 0.30 cos(Ωt) mm. An instrument on it has absolute displacement 0.40 sin(Ωt) mm along the same positive axis and with the same clock. What is the peak magnitude of travel across the mount?",
        "Travel amplitude", "mm", .50, .001,
        "Subtract the traces before taking a maximum.", [
          text("The relative trace has sine coefficient 0.40 and cosine coefficient −0.30 mm. The coefficients lie in quadrature."),
          text("Its amplitude is the length of that coefficient vector.", String.raw`Z=\sqrt{0.40^2+(-0.30)^2}=0.50\ \mathrm{mm}`),
        ], "The result lies between the in-phase difference 0.10 mm and the opposing-phase sum 0.70 mm.",
        [[.10, "Subtracting amplitudes assumes peaks at the same time. Here the two signals are a quarter cycle apart."]]),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:4, objective:"Combine unbalance vectors in one plane before selecting a correction radius and mass.",
    checks:[
      numerical("An ideal thin rotor has two unbalances of 72 and 96 g·mm at right angles in the same plane. A single correction mass may be placed at any angle on a 40 mm radius circle in that plane. What mass cancels their resultant?",
        "Correction mass", "g", 3, .002,
        "Find the magnitude of the vector sum before dividing by radius.", [
          text("The x and y components are perpendicular. Their resultant has magnitude 120 g·mm."),
          text("An equal and opposite correction at 40 mm needs 120/40 = 3 g."),
        ], "Resolving the correction into mass components gives −1.8 g and −2.4 g on the two axes, with vector length 3 g.",
        [[4.2, "Adding the two magnitudes assumes coincident angles. The two unbalances are separated by 90°."]]),
      decide("A rigid rotor carries equal point masses on equal radii, one at each end, 180° apart. At a steady nonzero speed, what remains in the rotating inertial loading?", [
          ["A net force with no moment about midspan","The force vectors cancel at every instant."],
          ["A rotating couple with zero net force","The forces oppose one another in separated planes. Their moments about the midpoint add."],
          ["Neither force nor couple","A single-plane vector sum misses the axial separation of the loads."],
        ], 1, "Replace the two unbalances by their rotating radial forces and keep their axial positions.", [
          text("The equal opposite radial forces give zero resultant. Each acts half a span from midspan."),
          text("Both the lever arm and force reverse going from one end to the other. The resulting moments point the same way."),
        ], "Bringing the masses into the same axial plane drives the couple to zero."),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:3, objective:"Track phase between brief disturbances to predict reinforcement or cancellation of free vibration.",
    checks:[
      numerical("A 2 kg undamped oscillator starts at rest at equilibrium. Its natural angular frequency is 40 rad/s. A rightward impulse of 0.60 N·s is followed half a natural period later by a leftward impulse of the same magnitude. Find the free displacement amplitude after both ideal impulses.",
        "Residual amplitude", "mm", 15, .01,
        "At half a period the first velocity has changed sign.", [
          text("The first impulse launches the mass at +0.30 m/s. Half a cycle later it returns to equilibrium at −0.30 m/s."),
          text("The leftward impulse adds another −0.30 m/s. From zero displacement the amplitude is 0.60/40 m = 15 mm."),
        ], "Two impulses with zero net applied impulse can still reinforce motion. The spring acts between them.",
        [[0, "Adding the two applied impulses alone leaves out the spring impulse during the half-cycle."]]),
      decide("A single undamped linear oscillator starts at rest at its unforced equilibrium and receives two identical nonzero rightward impulses. How soon can the second impulse stop the oscillator at equilibrium?", [
          ["One quarter period","The mass has its largest displacement then. An ideal impulse cannot remove displacement instantly."],
          ["One full period","The velocity has returned to its launch value. Another equal impulse doubles it."],
          ["One half period","The mass has returned to equilibrium with velocity opposite the second kick."],
        ], 2, "An ideal impulse changes velocity while keeping displacement continuous.", [
          text("At a quarter cycle the mass is away from equilibrium. At half and full cycles it is back at zero displacement."),
          text("The half-cycle velocity is opposite the launch velocity, so adding a second identical jump cancels it."),
        ], "The same cancellation occurs at any odd multiple of half a cycle under these ideal assumptions."),
    ]
  },
  {
    week:"08", anchor:2, objective:"Use orthogonality over complete periods to distinguish alternating RMS from total RMS.",
    checks:[
      decide("An accelerometer trace is a constant bias plus two nonzero sinusoidal tones, one at f and one at 3f. An ideal continuous record covers exactly ten periods of f. Changing only the initial phase of the 3f component has what effect on the RMS after removing the mean?", [
          ["It increases whenever both peaks align.","Coincident peaks can increase a maximum without increasing mean square over complete periods."],
          ["It leaves RMS unchanged.","The two different harmonics have zero integrated cross product for every relative phase here."],
          ["It decreases if the third tone starts negative.","The sign at one time cannot change the integral of that tone’s square over complete cycles."],
        ], 1, "Expand the square of the two-tone signal and integrate the cross term.", [
          text("Products of harmonics at f and 3f reduce to components at 2f and 4f. Both average to zero over this record."),
          text("Each remaining squared sinusoid contributes half its peak amplitude squared, regardless of initial phase."),
        ], "A partial-period window can retain cross terms. The stated record avoids them."),
      numerical("Over whole cycles a displacement signal consists of a constant offset, a 6 mm peak sinusoid and a second harmonic of unknown peak amplitude. Its mean is 3 mm and total RMS is 7 mm. What is the second harmonic’s peak amplitude?",
        "Second harmonic peak", "mm", Math.sqrt(44), .005,
        "Keep the offset contribution separate when adding mean squares.", [
          text("The total mean square is 49 mm². The offset contributes 9 mm² and the first tone contributes 18 mm²."),
          text("The second tone therefore contributes 22 mm². Its peak is √44 ≈ 6.63 mm."),
        ], "The two alternating terms alone have RMS √40 mm. The 3 mm offset raises the total RMS to 7 mm.",
        [[Math.sqrt(62), "This value assigns all 49 mm² to alternating motion. The offset alone contributes 9 mm²."]]),
    ]
  },
  {
    week:"09", anchor:3, objective:"Use mass-weighted orthogonality to recover or test a missing mode-shape component.",
    checks:[
      numerical("A linear undamped two-coordinate system has symmetric stiffness and a diagonal mass matrix with entries 3 and 2 kg in that order. Two modes at distinct natural frequencies have displacement vectors (2, 1) and (1, b) in the same coordinates. What is the signed value of b?",
        "Second component", "", -3, .002,
        "Multiply the coordinate products by their corresponding masses.", [
          text("Modes of this symmetric system at distinct natural frequencies have zero mass-weighted inner product. With these masses the cross term is proportional to 3 × 2 × 1 + 2 × 1 × b."),
          text("Solving 6 + 2b = 0 gives b = −3."),
        ], "The second mode must have opposite signs to cancel the first coordinate’s positive contribution.",
        [[-2, "A plain dot product gives −2. Kinetic energy weights the two coordinates unequally."]]),
      decide("Two real normal modes of a linear undamped conservative structure have distinct frequencies. A colleague reverses the sign of every component of the first mode and multiplies the second by three. What happens to their mass-weighted inner product?", [
          ["It stays zero.","Each scale factor multiplies the original zero cross term."],
          ["It becomes −3.","The scale factors multiply the inner product. Their product alone is not the result."],
          ["It stays zero only with equal point masses.","The physical mass matrix already defines the inner product, even for unequal masses."],
        ], 0, "Write the transformed inner product with both scalar factors outside it.", [
          text("Changing the sign of a whole shape changes its coordinate convention. Uniformly scaling the other changes its normalization."),
          text("With mass matrix M, the original inner product uᵀMv is zero. The rescaled product (−u)ᵀM(3v) equals −3 times that same zero."),
        ], "Changing the sign of only one component would change the shape itself and would need a fresh check."),
    ]
  },
  {
    week:"10", anchor:2, objective:"Separate a mode’s participation in the forcing from its visibility in a combined measurement.",
    checks:[
      decide("A mode of a linear, classically damped pair has displacement shape (2, −1). Both actuators use the same reference axis. Two synchronized drives apply forces F(t) and 2F(t) at the respective coordinates. An optical sensor sees only the first coordinate. Starting from rest at the unforced equilibrium, why can this mode be absent from the trace?", [
          ["The first coordinate lies on a node.","A node would have zero motion in this shape. Its first component is 2."],
          ["The forces cancel in the modal coordinate.","The signed work contributions add to 2F − 2F = 0 even when the physical force sum is nonzero."],
          ["The sensor averages opposite motions.","This sensor observes only one coordinate. There is no averaging in the output."],
        ], 1, "Imagine a small displacement exactly along the stated mode and compute the work of each force.", [
          text("A unit modal increment produces twice that increment at the first actuator and its negative at the second."),
          text("The two virtual works cancel. With zero modal initial conditions and decoupled modes, there is no modal response for the sensor to detect."),
        ], "Driving only the first actuator would give a nonzero modal input without moving the sensor."),
      numerical("Three calibrated displacement probes share a positive axis and clock. During a free decay the third clearly sees a mode with shape (1, −2, 1). A logger retains only y = w x₁ + (1 − w)x₂. What dimensionless weight w would hide this mode completely in y?",
        "Weight on first probe", "", 2/3, .0005,
        "Use one common modal amplitude for all three displacements.", [
          text("For modal amplitude q the probe contributions are q, −2q and q. The logger therefore receives a coefficient w − 2(1 − w) on q."),
          text("Set that coefficient to zero. The result is 3w = 2 and w = 2/3 ≈ 0.6667."),
        ], "At q = 3 mm the weighted inputs are +2 and −2 mm. The third probe still reads 3 mm.",
        [[1/3, "One third belongs on the larger-magnitude second component. Putting it on the first leaves a nonzero negative coefficient."]]),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:2, objective:"Check the force and stroke required for a tuned attachment to cancel primary motion.",
    checks:[
      {...numerical("In an ideal undamped harmonic particular solution a tuned auxiliary mass holds the primary still. Its connecting spring has stiffness 7.5 kN/m. A symmetric travel stop allows 12 mm total peak-to-peak motion across that spring. What largest direct force amplitude can be canceled without exceeding this travel?",
        "Peak applied force", "N", 45, 0,
        "At zero primary displacement the spring must balance the applied force.", [
          text("A 12 mm peak-to-peak allowance gives a peak relative displacement of 6 mm. The spring must supply the entire harmonic reaction."),
          text("Multiply 7500 N/m by 0.006 m to obtain a peak of 45 N."),
        ],
        "Doubling the allowed travel would double the cancelable force at this tuning. Starting transients are a separate check.",
        [[90, "This treats peak-to-peak travel as a one-sided amplitude. The spring visits both ends of its travel in a cycle."]]),context:"specified limit",
        limitFeedback:{
          below:"This force needs less than the available stroke. Divide by stiffness, then compare twice that amplitude with total travel.",
          above:"The corresponding peak-to-peak spring motion exceeds the available travel. Recheck which displacement in the force law is a peak.",
        }},
      decide("An ideal undamped absorber is retuned to the same frequency after its mass doubles. The direct force amplitude on the primary is unchanged. At exact cancellation in the harmonic solution, how does the required relative stroke amplitude change?", [
          ["It doubles.","A larger stiffness can supply the same counterforce with less motion."],
          ["It stays unchanged.","Keeping the frequency fixed requires changing the spring stiffness with the mass."],
          ["It halves.","Doubling stiffness preserves tuning and halves the deflection needed for the specified force."],
        ], 2, "Keep the ratio of coupling stiffness to auxiliary mass fixed.", [
          text("Tuning requires the auxiliary stiffness to equal auxiliary mass times the target angular frequency squared. The stiffness doubles."),
          text("The counterforce is unchanged, so the peak spring extension falls by half."),
        ], "The product of auxiliary mass, frequency squared and stroke still matches the same applied force."),
    ]
  },
  {
    week:"12", anchor:3, objective:"Interpret a trial-shape Rayleigh frequency as an upper estimate of the fundamental and quantify its bias.",
    checks:[
      decide("A lossless two-mode model has distinct positive natural frequencies. An admissible trial shape gives a Rayleigh frequency of 83 Hz. The requirement is a fundamental frequency of at least 80 Hz. Which conclusion follows from this estimate alone?", [
          ["The model passes by at least 3 Hz.","A trial shape can contain higher modes and overestimate the lowest frequency."],
          ["The evidence leaves the requirement unresolved.","The true fundamental cannot exceed 83 Hz. It may still fall on either side of 80 Hz."],
          ["The model fails because the trial shape is approximate.","A trial shape can also coincide with the true fundamental, giving exact agreement."],
        ], 1, "Which end of the spectrum does minimizing the Rayleigh quotient select?", [
          text("The quotient averages squared frequencies with nonnegative mass weights. Its minimum is the lowest squared frequency."),
          text("An 83 Hz trial therefore supplies an upper bound, with no lower bound strong enough here to certify 80 Hz."),
        ], "A valid trial at 79 Hz would prove failure for this model, even if that trial were approximate."),
      withWords(numerical("A trial shape in a conservative structure is expanded in mass-normalized modes. Its squared coefficients are in the ratio 3 to 1 at 10 and 30 Hz respectively. All other coefficients vanish. Find the Rayleigh frequency in hertz.",
        "Trial frequency", "Hz", Math.sqrt(300), .005,
        "The weighted average applies to squared frequencies.", [
          text("Using a common conversion from hertz to radians per second makes the factor (2π)² cancel after converting back to hertz."),
          text("Weight the squares in the stated ratio.", String.raw`f_R=\sqrt{\frac{3(10)^2+1(30)^2}{4}}\ \mathrm{Hz}=\sqrt{300}\ \mathrm{Hz}\approx17.321\ \mathrm{Hz}`),
        ], "The result is above 10 Hz and below 30 Hz. Removing the higher-mode contribution returns 10 Hz.",
        [[15, "This averages the frequencies directly. The stiffness-to-mass ratio represents squared angular frequency."]])),
    ]
  },
  {
    week:"13", anchor:4, objective:"Distinguish a fixed acquisition delay from an actual mechanical phase lag.",
    checks:[
      numerical("Two channels record the same sinusoidal voltage through otherwise identical electronics. With continuous phase unwrapping, the second channel’s lag grows by 54° as frequency increases from 30 to 90 Hz. Assume a fixed positive delay and a constant phase offset. Find the delay.",
        "Channel delay", "ms", 2.5, .002,
        "Use the change in phase to eliminate the constant offset.", [
          text("A delay τ produces 360fτ degrees of lag. Subtracting measurements at two frequencies removes a frequency-independent offset."),
          text("Divide 54° by 360° times 60 Hz. The result is 0.0025 s or 2.5 ms."),
        ], "At 30 Hz and 90 Hz the delay alone gives 27° and 81°, separated by exactly 54°.",
        [[1000*54/(360*90), "This uses a phase difference with the final frequency. Pair it with the frequency difference to remove the offset."]]),
      decide("Two synchronized channels record a 50 Hz motion. The only difference between the channels is a nonnegative pure delay in the secondary probe’s electronics. A single wrapped phase measurement shows a 36° secondary lag for the same physical input. Which delays fit?", [
          ["Only 2 ms","After a whole period the wrapped phase repeats."],
          ["Only 18 ms","That delay gives 324° lag, equivalent to a 36° lead."],
          ["2 ms plus any whole number of 20 ms periods","The fractional cycle is known and its integer part is missing."],
        ], 2, "Find the time for 36° of phase and for a complete cycle.", [
          text("At 50 Hz one cycle lasts 20 ms. A 36° lag is one tenth of a cycle."),
          text("Adding whole periods leaves the measured phase unchanged. Without another timing constraint there is no unique delay."),
        ], "A shared sharp timing pulse could resolve the whole-period ambiguity."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Use relative velocity, including phase, to judge whether a damper between moving parts can dissipate energy.",
    checks:[
      decide("At a troublesome drive order two machine housings translate with the same nonzero sinusoidal amplitude. A linear viscous damper connects them along that axis. For fixed amplitude and frequency, which relative phase gives the greatest average dissipation?", [
          ["180°","The housing velocities oppose at every instant. The relative-velocity amplitude is twice either single amplitude."],
          ["90°","Quadrature gives a relative amplitude √2 times a single amplitude, below the opposing case."],
          ["0°","The damper travels with the two housings and experiences no extension rate."],
        ], 0, "A damper between housings acts on their velocity difference.", [
          text("Average dissipation equals the damping coefficient times mean squared relative velocity. At equal individual amplitudes the difference is largest for opposite phase."),
          text("For a single harmonic, maximizing that difference amplitude also maximizes mean square."),
        ], "A large common displacement can move both ends of a damper without transferring any energy into it."),
      numerical("At 200 rad/s, two drive housings have displacement phasors (0.60 + 0.20i) mm and (0.30 − 0.20i) mm peak along the same axis. A 120 N·s/m viscous link connects them on that axis. Find its mean dissipation over one cycle.",
        "Mean loss", "W", .6, .002,
        "Compute relative displacement as a phasor, then convert peak velocity to mean square.", [
          text("The displacement difference is (0.30 + 0.40i) mm, with peak magnitude 0.50 mm. Multiplying by 200 rad/s gives 0.10 m/s peak relative speed."),
          text("A sinusoid’s mean square is half its squared peak. Mean power is 120 × 0.10²/2 = 0.60 W."),
        ], "Exchanging the two housing labels flips the relative velocity sign but leaves the loss positive and unchanged.",
        [[1.2, "This is instantaneous power at maximum relative speed. Averaging the squared sinusoid introduces a factor of one half."]]),
    ]
  },
] satisfies RecallPair[]
