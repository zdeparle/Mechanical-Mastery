import figures01 from '../figures/returns/circuits/01'
import figures02 from '../figures/returns/circuits/02'
import figures03 from '../figures/returns/circuits/03'
import figures05 from '../figures/returns/circuits/05'
import figures07 from '../figures/returns/circuits/07'
import figures11 from '../figures/returns/circuits/11'
import figures12 from '../figures/returns/circuits/12'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:2, objective:"Compute signed absorbed power from terminal references even when a reading is negative.",
    checks:[
      decide("A DC device absorbs 9 W. With current defined as positive into terminal A, the reading is −1.5 A. An ideal voltmeter has its positive lead at A and its negative lead at B. A technician swaps the leads without disturbing the circuit. What voltage does the meter now indicate?", [
          ["+6 V", "The original voltage and current must both be negative. Reversing the voltage probes makes the displayed voltage positive."],
          ["−6 V", "This is the voltage with the original probes. Swapping their connections negates it."],
          ["+13.5 V", "Multiplying watts by amperes does not give volts. Recover the signed voltage from power divided by current."],
        ], 0, "First use the original voltage and current references together. Which factor changes sign when the probes swap?", [
          text("Initially the assigned current enters the positive voltage reference terminal, so absorbed power is the product of the two signed readings. The voltage is 9/(−1.5) = −6 V."),
          text("After the swap the monitor displays B minus A. This is +6 V. The current still enters the device at B in the physical circuit."),
        ],
        "With the swapped voltage reference the assigned current leaves the positive terminal. Absorbed power is then −(+6)(−1.5) = +9 W, unchanged."),
      numerical("A port maintains terminal A at +8 V relative to B. A steady current of 30 mA leaves A and enters B for 5 s. Find signed energy absorbed by the port, positive for absorption.",
        "Absorbed energy", "J", -1.2, .005,
        "Use current entering the defined positive terminal.", [
          text("The current entering A is −0.030 A, so absorbed power is 8 × (−0.030) = −0.240 W."),
          text("Multiplying by 5 s gives −1.20 J absorbed. The port delivers energy to its surroundings."),
        ], "The charge flowing out of A is 0.15 C. Multiplying by 8 V confirms a delivered magnitude of 1.20 J.",
        [[1.2, "This is the positive energy delivered by the port. Signed absorption has the opposite sign."]]),
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:2, objective:"Reconstruct loading at the output of a voltage divider using a common node balance.",
    checks:[
      numerical("A divider runs from +12 V through 3 kΩ to a tap and through 6 kΩ from the tap to ground. Two identical resistive loggers both measure this tap relative to ground. While both are connected, the tap voltage is +6 V. Assume ideal connections and no other load. What is the input resistance of one logger?",
        "One input resistance", "kΩ", 12, 0.005,
        "At the loaded voltage, subtract the current through the lower divider resistor before sharing the remaining current.", [
          text("The upper resistor supplies (12 − 6)/3 = 2 mA. The original lower resistor draws 6/6 = 1 mA."),
          text("That leaves 1 mA for two identical logger inputs in parallel. Each takes 0.50 mA at 6 V, so one input resistance is 6/0.50 = 12 kΩ."),
        ],
        "Two 12 kΩ inputs in parallel give 6 kΩ. In parallel with the original 6 kΩ leg they give 3 kΩ, matching the upper leg and halving the supply voltage.",
        [[6, "That is the parallel equivalent of the two loggers. Each individual logger carries half their combined current."]]),
      decide("An unloaded divider made from two positive resistors is scaled by multiplying both resistances by ten. An unchanged finite positive meter resistance is then placed across the lower leg for each version. Which divider gives the smaller loaded reading under the same positive supply?", [
          ["The readings match because the unloaded ratios match","The meter introduces a third resistance that was not scaled."],
          ["The lower-resistance divider","Its smaller source resistance makes it less sensitive to loading."],
          ["The higher-resistance divider","The same meter draws a larger share of current relative to the original lower branch."],
        ], 2, "Look at the meter resistance relative to the lower resistor.", [
          text("Scaling the two divider resistors preserves their open-circuit ratio. It multiplies their parallel equivalent source resistance by ten."),
          text("The same meter then takes a smaller fraction of the open-circuit voltage. Its reading falls in the higher-resistance version."),
        ], "With an infinite meter input resistance the two readings would again agree."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:3, objective:"Treat an ideal voltage source between unknown nodes as a constraint and balance current on the combined boundary.",
    checks:[
      decide("An ideal source holds A at 4 V above B. A and B are unknown voltages relative to a separate ground. External resistors connect both nodes to the rest of a circuit. A 2 kΩ resistor is added directly between A and B. What changes in the nodal equations for the combined A–B boundary?", [
          ["A new 2 mA term must leave the combined boundary.", "The current leaves A but enters B. It connects two points inside that same boundary."],
          ["Neither the external current balance nor the voltage constraint changes.", "The added current is internal and the ideal source maintains the same voltage difference."],
          ["The added resistor makes A and B equipotential.", "The resistor carries finite current at a finite drop. It is not an ideal short."],
        ], 1, "Trace the two ends of the new branch. Does either lie outside the pair of nodes?", [
          text("The new branch carries 4 V/2 kΩ = 2 mA from A to B. With currents leaving each node positive, it contributes +2 mA at A and −2 mA at B."),
          text("Adding the node balances cancels those terms. The ideal source still enforces A minus B equal to 4 V, though its own current can change."),
        ],
        "The new resistor absorbs 8 mW. Unchanged external node equations do not imply zero current or zero power in the internal branch."),
      numerical("An ideal DC source holds A at 4 V above B. Node A connects through 3 kΩ to an adjustable rail and B through 1 kΩ to ground. No other branches connect to A or B. What signed rail voltage relative to ground sets the arithmetic mean of the two node potentials to +6 V?",
        "Rail potential", "V", 20, 0.005,
        "Combine the sum and difference of the two node potentials. At steady state which external current supplies the grounded resistor?", [
          text("The two potentials add to 12 V and A exceeds B by 4 V. Thus A is at +8 V and B at +4 V."),
          text("The grounded 1 kΩ leg draws 4 mA. The 3 kΩ leg must supply that current through the combined boundary, so the rail sits 12 V above A at +20 V."),
        ],
        "The loop has 16 V across 4 kΩ after the 4 V source drop. The resulting 4 mA gives node voltages symmetric about +6 V.",
        [[8, "That is the potential at A. The rail must also provide the voltage drop across the 3 kΩ resistor."]]),
    ]
  },
  {
    week:"04", anchor:1, objective:"Recover a linear source’s internal resistance from its open and loaded terminal behavior.",
    checks:[
      numerical("A linear source has 15 V open circuit. Under a load drawing 0.40 A its terminal voltage is 11 V. What series resistance belongs in its ideal voltage-source equivalent?",
        "Series resistance", "Ω", 10, .005,
        "Which part of the original voltage disappears inside the source?", [
          text("The internal voltage drop is 15 − 11 = 4 V at 0.40 A."),
          text("Dividing gives 10 Ω. This is the magnitude of the slope of the falling terminal voltage versus delivered current."),
        ], "The external load is 11/0.40 = 27.5 Ω. Together the two resistances draw 15/37.5 = 0.40 A.",
        [[27.5, "Dividing terminal voltage by current gives the external load. Use the lost voltage for internal resistance."]]),
      decide("A two-terminal linear source is represented by a 6 V ideal source in series with 2 kΩ. Which parallel current-source model gives the same positive open-circuit voltage and loaded behavior?", [
          ["3 mA into the positive node with 2 kΩ in parallel","The open voltage is 3 mA times 2 kΩ and the terminal resistance matches."],
          ["3 mA out of the positive node with 2 kΩ in parallel","The current direction would reverse the open-circuit polarity."],
          ["6 mA into the positive node with 1 kΩ in parallel","This matches the open voltage but changes the terminal resistance."],
        ], 0, "Match two independent points on the voltage-current characteristic.", [
          text("The equivalent short-circuit current magnitude is 6 V/2 kΩ = 3 mA. Its source arrow must feed the positive node."),
          text("The output resistance remains 2 kΩ. These data determine the same straight terminal characteristic."),
        ], "A 2 kΩ load receives 3 V in either correct representation."),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:3, objective:"Preserve stored electrical state through an ordinary switching event with no impulsive excitation.",
    checks:[
      decide("A relay transfers a 40 mH ideal coil carrying +0.30 A into a closed loop containing only the coil and a 20 Ω resistor. With no impulse and passive voltage polarity on the coil, which pair describes its current and voltage immediately after transfer?", [
          ["+0.30 A and −6 V","Current carries through the switch. The coil voltage opposes the resistor voltage as stored energy falls."],
          ["0 A and 0 V","The resistance cannot remove magnetic energy in zero time with finite voltage."],
          ["+0.30 A and +6 V","This would make the coil absorb power while the resistor also absorbs power in a source-free loop."],
        ], 0, "Keep the previous positive coil-current direction and follow the new closed path.", [
          text("The integral of bounded inductor voltage over the switching instant vanishes. Current therefore starts at +0.30 A in the same direction."),
          text("The resistor drops 6 V in that direction. The source-free loop requires an initial coil voltage of −6 V, so its current begins decreasing."),
        ], "The initial rate is −6/0.040 = −150 A/s. Initial resistor power of 1.8 W equals the rate of release of magnetic energy."),
      numerical("Immediately before a switch moves, an ideal 2 µF capacitor has its upper plate at 7 V relative to the grounded lower plate. The upper plate is then connected only through 3 kΩ to an ideal 1 V source referenced to ground. What is the initial current, positive from the source toward the capacitor?",
        "Initial current", "mA", -2, .005,
        "The resistor keeps the current finite. Which voltage survives the switch unchanged?", [
          text("The capacitor still holds 7 V at the first instant. The resistor sees 1 − 7 = −6 V in the chosen direction."),
          text("The initial current is −6 V/3 kΩ = −2 mA. The charged plate supplies current back toward the source."),
        ], "The capacitor voltage must start falling toward 1 V. A negative current at its upper plate gives that slope.",
        [[0, "Zero is the eventual current. The capacitor has not yet reached the source voltage at the switching instant."]]),
    ]
  },
  {
    week:"06", anchor:2, objective:"Solve a first-order transition using the remaining distance to a nonzero final state.",
    checks:[
      numerical("An RC output starts at 7 V and relaxes toward −1 V with time constant 4 ms. When does it first cross +1 V? Assume a single exponential and no subsequent switching.",
        "Crossing time", "ms", 4*Math.log(4), .005,
        "Compute the initial and remaining voltage differences from −1 V.", [
          text("The original difference from the final state is 8 V. At the threshold it is 2 V, leaving one quarter."),
          text("Solve exp(−t/4) = 1/4 with t in ms. The crossing is at 4 ln 4 ≈ 5.545 ms."),
        ], "The output is falling, so a lower threshold still above −1 V would be reached later.",
        [[4*Math.log(7), "Using the ratio 1/7 assumes a final voltage of zero. The destination here is −1 V."]]),
      decide("A first-order sensor starts at 2 V and approaches 10 V following a step input. What happens to the distance from the final voltage in each interval of one time constant?", [
          ["It falls by the same number of volts.","The initial interval removes more volts because the initial gap is larger."],
          ["It halves exactly.","The half-time is the time constant multiplied by ln 2."],
          ["It is multiplied by 1/e.","The initial gap multiplies the same exponential decay at every new starting time."],
        ], 2, "Subtract the final voltage before comparing equal intervals.", [
          text("The positive remaining gap is 8 exp(−t/τ) volts."),
          text("Advancing by τ multiplies this gap by exp(−1) regardless of the current time."),
        ], "After two time constants the remaining gap is 8/e² V. It stays positive for every finite time."),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Compute critical damping from the entire resistance in a series RLC loop.",
    checks:[
      {...numerical("A series loop has inductance 40 mH, capacitance 100 µF and winding resistance 7 Ω. There is no other loss. What external series resistance makes its free response critically damped?",
        "External resistance", "Ω", 33, 0,
        "Find the required total series resistance before subtracting the winding loss.", [
          text("For critical damping the rate R/(2L) equals 1/√(LC). Thus the total R is 2√(L/C) = 40 Ω."),
          text("The winding already supplies 7 Ω, leaving 33 Ω to add."),
        ],
        "With 40 Ω total, the decay parameter and undamped angular frequency both have numerical value 500 in inverse seconds. The repeated pole is −500 s⁻¹. More resistance would overdamp the loop.",
        [[40, "The total critical resistance is 40 Ω. The winding already supplies part of it."]]),context:"specified limit",
        limitFeedback:{
          below:"Including the winding, that much resistance still leaves an oscillatory mode. Recheck the repeated-root condition using total series resistance.",
          above:"At that total resistance the loop has two distinct real decay rates. Subtract the winding contribution from the critical total.",
        }},
      decide("An ideal series RLC loop is critically damped. Without changing L or total R, the capacitance becomes four times as large. How is the new free response classified?", [
          ["Overdamped","The critical resistance halves, leaving the fixed total resistance above it."],
          ["Underdamped","Lower natural frequency at fixed decay coefficient increases the damping ratio."],
          ["Still critical","The critical condition includes capacitance as well as resistance and inductance."],
        ], 0, "Compare the fixed decay coefficient R/(2L) with the new natural angular frequency.", [
          text("The undamped natural angular frequency 1/√(LC) halves. The decay coefficient stays the same."),
          text("Their ratio increases from one to two. The characteristic roots are real, distinct and negative."),
        ], "Halving the total resistance as well would restore critical damping."),
    ]
  },
  {
    week:"08", anchor:3, objective:"Use RMS amplitudes and phase difference to distinguish average power from apparent power.",
    checks:[
      decide("A sinusoidal load draws nonzero RMS current at 60° behind the terminal voltage, with passive current reference. Its phase difference becomes 60° ahead at unchanged RMS magnitudes. What changes?", [
          ["Average power changes sign.","Cosine takes the same value at positive and negative angles."],
          ["Average power stays fixed while reactive power changes sign.","Cosine is even and sine is odd in the voltage-minus-current angle."],
          ["Apparent power doubles.","The product of RMS magnitudes is unchanged."],
        ], 1, "Write real and reactive power in terms of the same angle.", [
          text("Average power is the product of RMS magnitudes times cos φ. Reactive power uses sin φ with the passive convention."),
          text("Reversing φ preserves the first quantity and reverses the second. Both cases draw positive average power."),
        ], "At 90° either way, average power would vanish even with current present."),
      numerical("A sinusoidal voltage has peak amplitude 24 V. Using the passive reference, the current is sinusoidal at the same frequency, has peak amplitude 5 A and lags the voltage by 60°. What is the average absorbed power?",
        "Average power", "W", 30, .01,
        "Both listed amplitudes are peaks, so both need RMS conversion.", [
          text("The RMS product is (24/√2)(5/√2) = 60 VA."),
          text("Multiplying by cos 60° gives 30 W of average absorbed power."),
        ], "With the same amplitudes and zero phase shift, power would rise to 60 W.",
        [[60, "This is the apparent power magnitude. Only the in-phase current component contributes to the average."]]),
    ]
  },
  {
    week:"09", anchor:4, objective:"Use a first-order low-pass transfer function to recover both magnitude and phase at one frequency.",
    checks:[
      numerical("A unity-DC-gain first-order RC low-pass produces an output amplitude half the input amplitude at a sinusoidal test frequency. Using the positive complex exponential, find the output phase relative to the input on the branch from −180° to +180°.",
        "Output phase", "°", -60, .05,
        "Let u = ωRC. Use the magnitude to find u before computing phase.", [
          text("Write u = ωRC, with ω the positive angular frequency. The transfer function is 1/(1 + ju). Its magnitude is 1/√(1 + u²). Setting it to 1/2 gives u = √3."),
          text("The phase is −arctan(√3) = −60°. The output lags the input."),
        ], "At the corner the magnitude would be closer to 0.707 and phase −45°. Half amplitude requires a higher frequency.",
        [[-45, "At the corner the amplitude is 1/√2 of its low-frequency value. Half voltage amplitude requires a larger lag."]]),
      decide("An unloaded unity-gain first-order RC low-pass has output phase −45° at a positive frequency. What fraction of the input voltage amplitude appears at the output?", [
          ["1/2","That is the squared magnitude at the corner."],
          ["1/4","A quarter amplitude would require a larger phase lag in this model."],
          ["1/√2","Equal real and imaginary denominator components give a denominator magnitude of √2."],
        ], 2, "A phase of −45° fixes the product ωRC.", [
          text("The denominator 1 + jωRC must have argument +45°, so ωRC = 1."),
          text("Its magnitude is √2. The output-to-input amplitude ratio is the reciprocal."),
        ], "The squared amplitude ratio is one half, which is why voltage and squared-voltage fractions differ here."),
    ]
  },
  {
    week:"10", anchor:4, objective:"Estimate coil current decay from the voltage actually across the inductance during switching.",
    checks:[
      decide("The same ideal winding initially carries the same positive current in two tests. A constant negative voltage is held directly across the inductance, using passive references, until the current reaches zero. Test B doubles the opposing voltage magnitude. What happens to the decay time?", [
          ["It halves.","The magnitude of the current slope doubles over the same current interval."],
          ["It doubles.","A larger opposing voltage removes current more rapidly."],
          ["It stays fixed because the initial energy is the same.","Equal energy can be transferred at different rates."],
        ], 0, "Which variable sets di/dt for an ideal inductor?", [
          text("The inductor law gives current slope v/L. A constant negative voltage produces a linear decrease."),
          text("Time to zero is LI₀ divided by voltage magnitude. Doubling that magnitude halves the required time."),
        ], "The area under the opposing voltage curve is unchanged in volt-seconds."),
      withWords(numerical("A winding’s ideal inductance is 18 mH and its current is +0.30 A. A measured constant voltage of −9 V appears across the inductance alone until current reaches zero. Current enters the voltage reference’s positive terminal. Find the decay duration in milliseconds.",
        "Time to zero", "ms", .6, .0005,
        "Use the signed change from +0.30 A to zero.", [
          text("The slope is −9/0.018 = −500 A/s. The current must change by −0.30 A."),
          text("Duration is (−0.30)/(−500) = 0.00060 s, or 0.600 ms."),
        ], "The voltage-time magnitude is 9 × 0.00060 = 0.0054 V·s, equal to LI₀.",
        [[.0006, "This is the time in seconds. The requested entry uses milliseconds."]])),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:3, objective:"Test whether an ideal feedback prediction is compatible with specified output limits.",
    checks:[
      numerical("An ideal noninverting amplifier uses 12 kΩ feedback and 3 kΩ from its inverting node to ground. The input is +0.85 V. Model its output as the ideal linear prediction clipped to [−3.5, +3.5] V, with no other limitations. What output is predicted?",
        "Output", "V", 3.5, .001,
        "Find the unrestricted feedback gain and then check the allowed swing.", [
          text("The noninverting gain is 1 + 12/3 = 5. The linear prediction is +4.25 V."),
          text("The hard limit clips that prediction to +3.50 V. The usual input-equality approximation no longer applies."),
        ], "At +3.50 V the feedback node is +0.70 V. A positive differential input remains, consistent with upper saturation.",
        [[4.25, "This is the unconstrained feedback prediction. The output model limits the available swing."]]),
      decide("An idealized inverting amplifier is pinned at its negative output limit. Both input currents remain negligible. Can the inverting node still be set equal to the grounded noninverting node merely because a feedback resistor is present?", [
          ["Yes, the feedback resistor enforces zero input voltage.","The resistor alone ties neither input directly to ground."],
          ["No, the output limit prevents assuming the usual virtual ground.","Use the known limited output and solve the passive input network."],
          ["Yes, zero input current forces zero node voltage.","Input current can vanish at many nonzero voltages."],
        ], 1, "What operating condition justifies treating the two inputs as equal?", [
          text("For high open-loop gain, a finite unsaturated feedback output usually requires a tiny input difference."),
          text("Once the output reaches its limit, a sustained input difference can remain. The resistor currents still have to balance at the inverting node."),
        ], "Equal resistors between a +5 V input and a −3 V limited output put that node at +1 V."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:2, objective:"Determine a bridge signal’s sign and size from the actual active arm and output references.",
    checks:[
      decide("A balanced resistance bridge has equal arms, positive excitation at the top and ground at the bottom. Output is the left midpoint minus the right. Only the upper-left resistance increases slightly. Which way does the output move?", [
          ["Positive, because the left upper voltage drop increases","A larger drop from the positive supply lowers the midpoint."],
          ["It stays zero because the excitation stays fixed","Balance requires matching divider ratios as well as common excitation."],
          ["Negative, because the left midpoint falls","The unchanged lower-left resistance gets a smaller share of the excitation."],
        ], 2, "Think of each side as an unloaded divider.", [
          text("The left midpoint voltage is excitation times the lower arm divided by the sum of that side’s resistances."),
          text("Increasing only the upper-left resistance increases the denominator. The left voltage falls while the right stays fixed."),
        ], "Moving the active element to the lower-left arm would reverse the sign."),
      withWords(numerical("An unloaded four-arm bridge has its top node at +6 V and its bottom node grounded. Three arms are 300 Ω each. The lower-left arm rises to 306 Ω. Find the exact left-minus-right midpoint voltage in millivolts.",
        "Bridge output", "mV", 18000/606, .005,
        "Compute the two divider voltages separately, retaining the changed denominator.", [
          text("The right midpoint is 3 V. The left is 6 × 306/(300 + 306) V."),
          text("Their difference is 18/606 V, or about +29.703 mV."),
        ], "The first-order quarter-bridge estimate is +30 mV. The slightly larger denominator makes the exact output smaller.",
        [[30, "This is the first-order approximation. The exact divider includes the resistance change in its denominator."]])),
    ]
  },
  {
    week:"13", anchor:3, objective:"Predict alias frequencies and identify when two tones are indistinguishable after sampling.",
    checks:[
      numerical("A single 1840 Hz sinusoid reaches an ideal uniform sampler operating at 1500 samples/s. No analog filter is present. What nonnegative frequency does it appear at in the first Nyquist band?",
        "Apparent frequency", "Hz", 340, .05,
        "Subtract whole multiples of the sampling rate until a frequency lies within half the sampling rate of zero.", [
          text("The phase increment per sample contains one full extra turn plus the contribution from 1840 − 1500 = 340 Hz."),
          text("Whole turns do not change the samples. The apparent tone is 340 Hz, inside the 0 to 750 Hz band."),
        ], "A 340 Hz cosine with matching phase gives the same samples even though its analog waveform is different.",
        [[1090, "This subtracts half the sampling rate once. Aliases repeat at multiples of the full sampling rate."]]),
      decide("A signal contains wanted 120 Hz and unwanted 880 Hz real sinusoids with arbitrary phases. It is uniformly sampled at 1000 samples/s without analog filtering. Can a digital filter alone reliably separate those two components from this one record?", [
          ["No, both occupy the same sampled frequency.","The higher tone folds to 120 Hz, losing a unique decomposition."],
          ["Yes, reject the samples’ 880 Hz bin only.","For a real record the 880 Hz bin is also the mirror of the wanted 120 Hz component."],
          ["Yes, extend the recording time to narrow the bins.","More samples at the same rate leave the phase ambiguity unchanged."],
        ], 0, "Express 880 as the sampling frequency minus the wanted frequency.", [
          text("At each sample the 880 Hz phase increment equals one full turn minus the 120 Hz increment."),
          text("A real cosine at 880 Hz is therefore indistinguishable from a 120 Hz cosine with the opposite phase. Their separate amplitudes cannot be recovered in general."),
        ], "A different acquisition rate or a suitable analog filter before sampling could change the observation."),
    ]
  },
  {
    week:"14", anchor:2, objective:"Allocate gain from the worst-case sensor span, offset and actual output headroom.",
    checks:[
      decide("A load-cell front end maps zero differential input to 2.0 V. The allowed output range is 0.2 to 3.0 V. The differential signal covers −8 to +8 mV and gain is positive. Which side limits the largest unclipped gain?", [
          ["The negative endpoint","There is 1.8 V of downward room but only 1.0 V upward."],
          ["The positive endpoint","The smaller available swing is toward 3.0 V for the same absolute input."],
          ["Both equally because the input is symmetric","The output reference is off center within its permissible interval."],
        ], 1, "Subtract the zero-input output from each limit and compare the absolute swings.", [
          text("A negative 8 mV excursion could use 1.8 V, giving a gain ceiling of 225. The positive 8 mV excursion has only 1 V available."),
          text("The positive endpoint sets a ceiling of 125 V/V under these ideal limits."),
        ], "At gain 125 the negative endpoint outputs 1 V, well clear of the 0.2 V floor."),
      {...numerical("A linear readout obeys output = 1.50 V + G times differential input. The valid output range is 0.10 to 2.90 V inclusive. A ±5 mV signal can have an additional input offset anywhere in ±2 mV. Ignoring other errors, find the greatest positive gain that covers every combination.",
        "Gain", "V/V", 200, 0,
        "The input offset is amplified along with the signal.", [
          text("Either signed signal extreme can align with the offset, giving a worst-case input magnitude of 7 mV. Each output direction has 1.40 V of room."),
          text("The gain ceiling is 1.40/0.007 = 200 V/V. This uses the entire permitted range in the stated model."),
        ],
        "The two extremes map to 0.10 and 2.90 V. Additional uncertainty would require additional headroom.",
        [[280, "The nominal signal alone permits this gain. The same gain with a reinforcing 2 mV offset would exceed the limits."]]),context:"specified limit",
        limitFeedback:{
          below:"At the two worst input combinations this gain leaves headroom. Increase it until the first endpoint just reaches a rail.",
          above:"Add the signal and offset with matching signs. At that extreme this gain pushes the readout beyond its permitted range.",
        }},
    ]
  },
] satisfies RecallPair[]
