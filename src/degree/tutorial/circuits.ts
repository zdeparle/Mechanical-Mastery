import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 1,
    start: {
      prompt: 'What does a negative reading mean when the current arrow and terminal labels are fixed?',
      options: [
        {text: 'The terminal voltage has reversed.', feedback: 'The voltage reference has its own measurement. A change in signed current alone says nothing about whether the voltage has reversed.'},
        {text: 'The port can no longer exchange energy.', feedback: 'A nonzero voltage and nonzero current at this port still give a nonzero rate of energy transfer.'},
        {text: 'Conventional current now leaves the labeled positive terminal.', feedback: 'The arrow defines positive current into that terminal. A negative value points the actual flow the other way.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the first reading lasts 2 s. For how long would the second steady reading need to persist to return the same electrical energy through this port?',
      options: [
        {text: 'About 3.33 s.', feedback: 'The transferred charge must balance at the same voltage. The outward current has smaller magnitude, so it takes longer to move 5 C back.'},
        {text: 'Exactly 2 s.', feedback: 'Equal times would balance only if both power magnitudes matched. The second current is smaller.'},
        {text: 'About 1.20 s.', feedback: 'The return time varies inversely with the return current. A smaller current must run longer to transport the same charge.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 1, after: 1,
    start: {
      prompt: 'A controller input is connected across the lower divider resistor. How can you predict the direction of the voltage change without doing the full reduction?',
      options: [
        {text: 'At the old node voltage, the input would draw extra current.', feedback: 'The current arriving through the upper resistor would be unchanged at that voltage. A lower node voltage is needed to restore balance.'},
        {text: 'The new branch takes some current away from the upper resistor.', feedback: 'The supply path feeds both branches. Lowering the effective load resistance increases the current in that path.'},
        {text: 'The input only measures voltage, so the lower current stays fixed.', feedback: 'The finite input resistance creates a conducting path. Only an ideal open measurement would leave both currents unchanged.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A replacement input has 60 kΩ instead of 6 kΩ. Where should the new voltage lie?',
      options: [
        {text: 'Below the voltage with 6 kΩ connected.', feedback: 'A larger input resistance draws less current at the same voltage and weakens the loading.'},
        {text: 'Above the original unloaded 6 V.', feedback: 'A passive shunt can only lower the effective lower resistance. Removing it entirely gives the upper limit.'},
        {text: 'Strictly between the 6 kΩ result and 6 V.', feedback: 'Increasing the positive input resistance raises the effective lower resistance toward 3 kΩ while keeping it below its unloaded value.'},
      ],
      correct: 2,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Can both nodes sit above ground if the only exterior branches are the two resistors?',
      options: [
        {text: 'Yes, because the source supplies 3 V above ground.', feedback: 'The source sets a difference between its terminals. Neither terminal has a fixed connection to ground.'},
        {text: 'No, both resistors would take current out of the pair.', feedback: 'External currents must sum to zero at steady state. The source inside the pair can move charge between a and b only.'},
        {text: 'Yes, if the resistor currents have equal magnitudes.', feedback: 'Equal magnitudes cancel only for opposite directions. With both potentials positive both currents would run to ground.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The exterior balance allows opposite signs. Which relation between the voltage magnitudes must hold here?',
      options: [
        {text: 'The two magnitudes match.', feedback: 'Equal voltage magnitudes across different resistances would produce different current magnitudes.'},
        {text: 'The magnitude at a is twice that at b.', feedback: 'The currents have equal magnitude. The 2 kΩ branch therefore needs twice the voltage magnitude of the 1 kΩ branch.'},
        {text: 'The magnitude at b is twice that at a.', feedback: 'A smaller resistance requires less voltage to carry the same current. Node b connects through the smaller resistor.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'Why is 4.8 V divided by 1 mA insufficient to determine the series resistance inside the source?',
      options: [
        {text: 'That quotient gives the open-circuit voltage.', feedback: 'A voltage divided by a current has resistance units. An open-circuit voltage is the intercept at zero delivered current.'},
        {text: 'A series resistance can be measured only by shorting the output.', feedback: 'A linear port supplies enough information through changes between two ordinary operating points. A short is unnecessary.'},
        {text: 'That quotient describes the external load at one operating point.', feedback: 'The output voltage is across the load. The internal voltage drop depends on an unknown source voltage as well.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A third measurement gives 4.52 V at 2 mA. If the first two points are exact and this new voltmeter has a ±0.02 V bound, what follows?',
      options: [
        {text: 'The third reading is inconsistent with the fitted line.', feedback: 'The line gives 4.60 V. The discrepancy is 0.08 V, larger than the stated bound. Recheck the conditions and the model.'},
        {text: 'The third reading confirms linearity because it lies between 4.2 and 4.8 V.', feedback: 'A point can be inside the voltage range but miss the required slope. Compare with the line at the same current.'},
        {text: 'The source resistance must now be zero.', feedback: 'A zero series resistance would give a constant voltage over all three loads. The mismatch cannot uniquely identify the cause.'},
      ],
      correct: 0,
    },
  },
  {
    week: '05', example: 1, after: 1,
    start: {
      prompt: 'If an otherwise identical capacitor starts at 0 V, how will the same current pulse compare with the original pulse?',
      options: [
        {text: 'The voltage rise will match, but the stored energy gain will be smaller.', feedback: 'The pulse adds the same charge to the same capacitance. Each increment of charge arrives at a lower voltage in the initially uncharged case.'},
        {text: 'The voltage rise and energy gain will both match.', feedback: 'Voltage rise follows from charge alone here. Electrical work also depends on voltage throughout the pulse.'},
        {text: 'The initially empty capacitor will gain more voltage from the pulse.', feedback: 'An ideal constant capacitor has the same charge-to-voltage slope at either starting point.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Why would computing ½C times the square of the 1.5 V rise leave out part of the added energy?',
      options: [
        {text: 'The voltage rises nonlinearly under constant current.', feedback: 'The voltage slope is constant for an ideal fixed capacitance supplied by constant current.'},
        {text: 'That expression counts the initial stored energy twice.', feedback: 'The expression uses only the rise. It gives the energy gain of a capacitor starting from zero.'},
        {text: 'It omits the work of moving the added charge against the original 1 V.', feedback: 'Expanding the difference of squares leaves an extra term equal to the initial voltage times the added charge.'},
      ],
      correct: 2,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'Assume a single decaying exponential after each channel change. For a fixed wait, which starting condition sets the strictest test of the 2 mV limit?',
      options: [
        {text: 'A channel step equal to the permitted residual.', feedback: 'A 2 mV step starts at the boundary and immediately decays below it. Larger steps need more time.'},
        {text: 'The largest possible change of either sign.', feedback: 'At a fixed time every step retains the same fraction of its initial magnitude. The largest step leaves the largest absolute error.'},
        {text: 'The channel with the largest final voltage.', feedback: 'A large final voltage can be reached from an almost equal previous voltage. The change from the prior state controls the transient.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'If the largest step doubles while the 2 mV limit and time constant stay fixed, how much more settling time is needed before rounding to clock ticks?',
      options: [
        {text: 'An extra 0.40 ln 2 ms.', feedback: 'Doubling the initial residual requires one more halving. An exponential falls by half in a time constant times ln 2.'},
        {text: 'Twice the original waiting time in total.', feedback: 'Doubling the waiting time squares the remaining fraction. Only a further factor of two is needed.'},
        {text: 'An extra 0.40 ms.', feedback: 'One more time constant reduces the residual by a factor of e. That would give more reduction than required for the minimum.'},
      ],
      correct: 0,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'Assume an underdamped series RLC loop with constant parameters. Why use successive positive peaks measured relative to equilibrium?',
      options: [
        {text: 'They mark the times when magnetic energy is greatest.', feedback: 'Capacitor voltage peaks when its current is zero. Those instants have no stored inductor energy in this series loop.'},
        {text: 'Each peak occurs exactly one undamped natural period after the previous one.', feedback: 'Damping changes the oscillation period. The measured spacing belongs to the damped waveform.'},
        {text: 'The peaks share a phase, so their ratio isolates decay.', feedback: 'A full damped cycle repeats the oscillatory factor. Measuring from equilibrium also removes any constant voltage offset.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A logger missed one intervening positive peak. The recorded values and elapsed 2.00 ms stay the same. What changes in the inference?',
      options: [
        {text: 'The inferred decay rate doubles.', feedback: 'The envelope still halves over the same measured time. The count of oscillations does not change that rate.'},
        {text: 'The inferred series resistance halves.', feedback: 'Resistance follows from the envelope rate and the given inductance. Neither changes under this reinterpretation.'},
        {text: 'The inferred damped frequency doubles, but the resistance stays fixed.', feedback: 'Two full periods now fit into 2.00 ms. The elapsed time and voltage ratio still determine the same decay rate.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 2, after: 1,
    start: {
      prompt: 'A winding has positive reactance and positive resistance. With the applied voltage as the zero-phase reference and the passive current direction, where should the current phasor lie?',
      options: [
        {text: 'In the fourth quadrant.', feedback: 'The impedance angle is positive and less than 90°. Dividing by that impedance gives a current that lags the voltage while keeping a positive in-phase component.'},
        {text: 'In the first quadrant.', feedback: 'This would give a leading current, consistent with a negative net reactance under the stated convention.'},
        {text: 'On the negative imaginary axis.', feedback: 'A purely quadrature current would deliver no average power. The winding has a positive loss resistance.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A wattmeter multiplies the instantaneous voltage and current, then averages over complete cycles. Which part of the RMS current will set the displayed power?',
      options: [
        {text: 'The full 2 A magnitude.', feedback: 'The RMS product gives apparent power. A part of this current is out of phase with the applied voltage.'},
        {text: 'The 1.2 A in-phase component.', feedback: 'The quadrature current has zero average product with the voltage. The in-phase component contributes throughout the cycle.'},
        {text: 'The 1.6 A quadrature magnitude.', feedback: 'That component carries reactive exchange. Positive and negative instantaneous contributions from it cancel over the cycle.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'With an ideal input voltage source, imagine raising the frequency from zero toward a very large value. Which endpoints should the magnitude response approach?',
      options: [
        {text: 'Unity at DC and zero at high frequency.', feedback: 'The capacitor has no steady current at DC, but the finite logger still forms a divider with the series resistor.'},
        {text: 'A value below unity at DC and zero at high frequency.', feedback: 'The logger draws current even in steady state. At high frequency the capacitor presents an increasingly low impedance across it.'},
        {text: 'Zero at DC and unity at high frequency.', feedback: 'That would put the capacitor in the series path and take the output across a resistor. This capacitor shunts the logger.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'If the logger were removed and the output measured with an ideal open input, how would the DC gain and corner frequency change?',
      options: [
        {text: 'Both would double.', feedback: 'The DC gain doubles, but removing a parallel resistance increases the resistance seen by the capacitor and slows the response.'},
        {text: 'The gain would stay fixed and the corner frequency would halve.', feedback: 'At DC the removed branch carried the full series current. Removing it also removes the voltage drop across the series resistor.'},
        {text: 'The gain would double and the corner frequency would halve.', feedback: 'The unloaded node follows the source at DC. The resistance seen by the capacitor doubles from 5 to 10 kΩ, doubling the time constant.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'What makes a finite first current zero possible in the ideal discharge model?',
      options: [
        {text: 'A winding resistance alone forces an exact zero after a fixed number of time constants.', feedback: 'A pure resistance and inductance give an exponential tail. That tail remains positive at every finite time for a positive start.'},
        {text: 'The coil inductance falls to zero as the current falls.', feedback: 'The model keeps the inductance constant. The decreasing energy follows from the current itself.'},
        {text: 'The clamp still opposes the current as the resistive voltage tends to zero.', feedback: 'Just before zero the clamp sustains a nonzero negative current slope. This removes the long exponential tail of a purely resistive discharge.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'How should a straight line continued from the initial slope compare with the actual first zero?',
      options: [
        {text: 'It reaches zero too soon.', feedback: 'The resistive drop shrinks as the current falls. The slope becomes less negative, leaving the actual current above the tangent.'},
        {text: 'It reaches zero too late.', feedback: 'The initial opposing voltage includes the largest resistive contribution. Extrapolating that steep initial descent removes current too fast.'},
        {text: 'It reaches zero at the same instant.', feedback: 'The clamp voltage is constant, but the total opposing voltage also includes a changing winding drop.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'With the inverting node held at its 2.0 V reference and negligible amplifier input current, which way must the output move when the source rises slightly above 2.0 V?',
      options: [
        {text: 'Above 2.0 V to follow the source.', feedback: 'Both resistors would then feed the summing node. The ideal amplifier input cannot absorb that current.'},
        {text: 'Below 2.0 V to draw the incoming current through feedback.', feedback: 'Extra current arriving through the input resistor must leave through the feedback resistor. That requires a lower voltage at its far end.'},
        {text: 'Stay at 2.0 V because the amplifier holds the inputs equal.', feedback: 'The controlled input node can stay at 2.0 V only if the output adjusts to balance the resistor currents.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the lowest permitted output rises to 0.6 V while the high limit stays at 3.8 V. Which input boundary moves?',
      options: [
        {text: 'The upper input boundary moves inward by 0.10 V.', feedback: 'A larger input drives the output downward. Losing 0.4 V of downward swing removes 0.4/4 V from that input end.'},
        {text: 'The lower input boundary moves inward by 0.10 V.', feedback: 'A smaller input asks for a higher output. The upper output limit still allows the same small input.'},
        {text: 'Both input boundaries move inward by 0.05 V.', feedback: 'The reference remains at 2.0 V. Losing swing on just one side makes the admissible interval asymmetric.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Take R₁ as the upper left resistor between positive excitation and the left midpoint. Why does a small increase in R₁ disturb the two midpoint voltages differently?',
      options: [
        {text: 'Only the left leg’s division ratio changes.', feedback: 'The excitation holds both legs at the same supply voltage. The high-impedance reader draws no appreciable current between the midpoints.'},
        {text: 'The reader forces both midpoints to the same voltage.', feedback: 'A high input resistance isolates the legs. A low resistance between their midpoints would pull the two voltages together.'},
        {text: 'The right leg must carry all current lost by the left leg.', feedback: 'The supply fixes voltage here. The total current drawn by the bridge may change with the active resistance.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Compare the small-strain approximation with the exact result at this positive resistance change. Which way should the approximation err?',
      options: [
        {text: 'It falls short because the left leg carries less current.', feedback: 'The reduced current weakens the exact response. A formula using the original leg resistance misses that reduction.'},
        {text: 'It is exact because only one resistor changes.', feedback: 'The varying resistance appears in the denominator of the left divider as well as in the imbalance.'},
        {text: 'It predicts a slightly larger signal because it holds the divider denominator fixed.', feedback: 'The changed total resistance of the left leg exceeds its balanced value. The true positive difference therefore grows slightly more slowly.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 3, after: 1,
    start: {
      prompt: 'Could either sample rate uniquely identify a single 960 Hz tone of unknown phase if all frequencies above zero were possible?',
      options: [
        {text: 'Only 1200 samples per second, since it exceeds 960.', feedback: 'Resolving a signal band up to 960 Hz by ordinary uniform sampling would require more than twice that frequency. One sample per cycle does not suffice.'},
        {text: 'Both, provided the record lasts long enough.', feedback: 'A longer record can sharpen peaks in the observed band. Identical sample sequences remain indistinguishable for any duration.'},
        {text: 'Neither, because other tones can generate the same samples.', feedback: 'A frequency shifted by an integer multiple of the clock frequency accumulates an extra whole number of cycles between samples.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the apparent 40 Hz component were actually a 1040 Hz tone, where would it appear at the second clock?',
      options: [
        {text: 'At 40 Hz.', feedback: 'That separation is measured from the first clock. The second clock changes which frequency folds into the observed band.'},
        {text: 'At 160 Hz.', feedback: 'The tone lies 160 Hz below 1200 Hz. The folded frequency lies inside the new 600 Hz band.'},
        {text: 'At 240 Hz.', feedback: 'That distance corresponds to 960 Hz. The alternative tone starts on the other side of the original clock frequency.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 1, after: 1,
    start: {
      prompt: 'If the output reference could be adjusted, which setting maximizes the permissible gain for these equal forward and reverse input extremes?',
      options: [
        {text: 'Closer to 3.15 V to favor forward travel.', feedback: 'A higher reference reduces the room above it, so a positive input clips sooner.'},
        {text: 'Halfway between the two output limits.', feedback: 'The smaller available excursion sets the allowable gain. Centering equalizes the two excursions and maximizes the smaller one.'},
        {text: 'Closer to 0.15 V to allow for the positive input error.', feedback: 'The error can also be negative on a reverse stroke. Moving down costs headroom at that end.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A resistor network gives nominal gain 142 with a possible +1% deviation. Does the upper end of that tolerance still fit the usable output span?',
      options: [
        {text: 'Yes, because 142 times 10.5 mV fits.', feedback: 'That compares only the nominal gain. A high gain and a large input can occur together.'},
        {text: 'Yes, because the rated signal times the largest gain fits.', feedback: 'The rated 10 mV leaves out the allowed input error. Include the extreme signal when testing the maximum gain.'},
        {text: 'No, it exceeds the allowed excursion by about 6 mV.', feedback: 'At gain 143.42, the 10.5 mV extreme requires 1.50591 V of swing against the available 1.50 V.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
