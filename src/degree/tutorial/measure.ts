import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'Imagine swapping the part and reference in the comparator while keeping the same electronics. Which term would keep its sign?',
      options: [
        {text: 'The true difference in length.', feedback: 'The comparator reports one length minus the other. Swapping the inputs reverses that difference.'},
        {text: 'The additive offset measured with equal lengths.', feedback: 'At equal inputs there is no length difference to reverse. The stable electronic offset stays attached to the instrument.'},
        {text: 'The full displayed value.', feedback: 'The offset persists but the part-minus-reference term reverses. The original nonzero difference prevents the full display from staying fixed.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'What reading would you expect in that swapped configuration before any correction is applied?',
      options: [
        {text: '−5 μm.', feedback: 'Reversing the 7 μm length difference and adding the same 2 μm offset gives the raw display.'},
        {text: '−7 μm.', feedback: 'That is the reversed physical difference. The instrument still adds its positive offset to the display.'},
        {text: '−9 μm.', feedback: 'Negating the entire original reading would also reverse the offset. The electronics retain the original sign.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'What would you expect of the two voltage changes if only an additive offset had drifted between the checks?',
      options: [
        {text: 'Equal signed changes at 0 and 8 bar.', feedback: 'An additive offset translates the whole calibration curve vertically. It gives the same difference at every applied pressure.'},
        {text: 'Equal fractional changes at both pressures.', feedback: 'Multiplying all output values by a common factor can preserve fractional changes. A fixed voltage increment has different fractional effects on small and large readings.'},
        {text: 'A change at 0 bar and no change at 8 bar.', feedback: 'Holding the high reading fixed while moving the zero would change the slope of an affine calibration.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A technician removes the new zero correctly but uses the old slope to convert the new 8 bar reading. Which pressure will the technician report?',
      options: [
        {text: '8.0 bar.', feedback: 'The corrected span is now 4.2 V. Using the old slope interprets that larger span as a larger pressure change.'},
        {text: '7.6 bar.', feedback: 'Dividing a larger voltage span by an unchanged sensitivity increases the inferred pressure. Check which calibration is being inverted.'},
        {text: '8.4 bar.', feedback: 'Subtract 0.3 V from 4.5 V, then divide by 0.500 V/bar. The residual bias grows with pressure even after the zero correction.'},
      ],
      correct: 2,
    },
  },
  {
    week: '03', example: 1, after: 1,
    start: {
      prompt: 'If the same calibration and zero-centered rectangular effect apply to every reading, which contribution can you reduce by taking more independent force readings?',
      options: [
        {text: 'The calibration contribution at the same reference point.', feedback: 'A calibration uncertainty shared by all readings moves them together. Averaging cannot reveal that common shift.'},
        {text: 'The rectangular allowance shared by the whole run.', feedback: 'A shared unknown shift retains its original range even when more observations are taken in the same conditions.'},
        {text: 'The scatter of the mean from independent repeats.', feedback: 'Independent fluctuations in each reading can average out. The standard contribution of this scatter scales with the inverse square root of the repeat count.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Assume the same scatter per reading. Even with very many repeats, which expanded uncertainty would the other two contributions approach at k = 2?',
      options: [
        {text: 'About 0.37 N.', feedback: 'This adds the two remaining standard contributions directly. Independent variance contributions combine in quadrature before expansion.'},
        {text: 'About 0.53 N.', feedback: 'The remaining variance is 0.20² + 0.30²/3 N². Take its square root and multiply by the coverage factor of two.'},
        {text: 'About 0.26 N.', feedback: 'That is the limiting combined standard uncertainty. The question asks for the expanded value.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 1, after: 1,
    start: {
      prompt: 'The initial reading is already above zero. Which feature would halve at regular time intervals in the proposed first-order model?',
      options: [
        {text: 'The indicated voltage measured from zero.', feedback: 'The output rises toward 10 V. A quantity that halves repeatedly would approach zero.'},
        {text: 'The signed gap between the reading and the final voltage.', feedback: 'First-order relaxation multiplies the remaining gap by the same fraction over equal time intervals, independent of the initial offset.'},
        {text: 'The accumulated change from the starting voltage.', feedback: 'That change starts at zero and approaches the whole step size. It cannot decrease by repeated halving.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A later independent reading is 9.7 V at 0.60 s, with all reading uncertainties negligible. Which check challenges the fitted model most directly?',
      options: [
        {text: 'It exceeds the starting voltage.', feedback: 'A rising step should exceed its starting value. That alone says little about the response shape.'},
        {text: 'It remains below 10 V.', feedback: 'A first-order step approaches the final level gradually. A small remaining gap is expected at finite time.'},
        {text: 'The residual falls from 2 V to 0.3 V in the next equal interval.', feedback: 'The previous intervals imply another halving, giving a 1 V gap. A 0.3 V gap is inconsistent with that constant ratio.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 3, after: 1,
    start: {
      prompt: 'If the sample time slips slightly, where on this sinusoid will the voltage be most sensitive to that slip to first order?',
      options: [
        {text: 'At a zero crossing.', feedback: 'The tangent is steepest as the waveform passes through zero. A short horizontal shift then produces the largest first-order vertical change.'},
        {text: 'At the positive crest.', feedback: 'The voltage is largest there, but the instantaneous slope vanishes. The leading error at the exact crest is quadratic in the time shift.'},
        {text: 'At the negative trough.', feedback: 'The derivative vanishes at a minimum just as at a maximum. The sign of the voltage alone does not set timing sensitivity.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A replacement clock halves the worst timing offset while the tone frequency doubles. The amplitude stays fixed. What happens to the first-order worst-case voltage error?',
      options: [
        {text: 'It halves.', feedback: 'A smaller timing perturbation helps at fixed slope. The doubled frequency raises the maximum slope by the same factor.'},
        {text: 'It stays fixed.', feedback: 'Maximum slope scales with frequency. Doubling that slope while halving the timing bound preserves their product.'},
        {text: 'It doubles.', feedback: 'The faster tone alone would double the error. The new clock cuts the allowed timing slip in half.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'The filter is analog and sits ahead of the sampler. Which frequency should determine how much unwanted signal reaches the recorder input?',
      options: [
        {text: 'The 100 Hz location where the line will appear in the record.', feedback: 'That is a frequency label in the sampled data. The analog filter sees the continuous signal before any folding.'},
        {text: 'The 450 Hz edge of the sampled band.', feedback: 'The band edge helps identify tones that can fold. Attenuation must be checked at the frequency actually present on the wire.'},
        {text: 'The physical 800 Hz tone.', feedback: 'The analog stage acts before sampling. Its gain at 800 Hz sets the amplitude that can later appear at a different recorded frequency.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the experiment also needs an actual 100 Hz sinusoid of unknown phase. Can an ideal digital notch at 100 Hz remove just the interference after recording at 900 samples per second?',
      options: [
        {text: 'No, both contributions occupy the same sampled frequency.', feedback: 'The 800 Hz tone folds onto 100 Hz. A digital notch at that line removes any genuine contribution there as well.'},
        {text: 'Yes, because their amplitudes differ after analog filtering.', feedback: 'The sampled waveform contains their sum. A frequency notch has no separate gain for two amplitudes at one frequency.'},
        {text: 'Yes, because the physical tones lie on opposite sides of the sampling band.', feedback: 'Their original locations are distinct, but the samples erase that distinction. Processing only the recorded frequency cannot recover it.'},
      ],
      correct: 0,
    },
  },
  {
    week: '07', example: 3, after: 1,
    start: {
      prompt: 'Before taking a square root, what should you combine to recover the voltage variation in the specified band?',
      options: [
        {text: 'The RMS voltage from each bin, added as positive amplitudes.', feedback: 'Adding magnitudes treats bins as coherent voltages at one phase. The density describes a distribution of mean square.'},
        {text: 'The area under the density over the bin widths.', feedback: 'A bin contributes V²/Hz times Hz. Those mean-square contributions add across the stated frequency band.'},
        {text: 'Twice the density at the center of each bin.', feedback: 'The supplied density is already one-sided. A further factor of two would count the negative-frequency contribution again.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A second analysis uses 1 Hz bins over exactly the same band and reports the same flat density. How should the in-band RMS change?',
      options: [
        {text: 'It falls by a factor of √2.', feedback: 'Each narrower bin contributes half as much mean square, but twice as many bins cover the same band.'},
        {text: 'It grows by a factor of √2.', feedback: 'Counting twice as many bins without updating the width would create an artificial increase in power.'},
        {text: 'It stays the same.', feedback: 'The product of bin count and width is unchanged. The integrated density and its square root are therefore unchanged too.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Assume the grids are matched at the same surface station and the shaft is in elastic circular torsion with a possible common axial strain. Which reading combination should reject a common offset and keep the stated shear sign?',
      options: [
        {text: 'The +45° reading minus the −45° reading.', feedback: 'Positive shear extends the first direction and shortens the second. Subtraction preserves that sign while canceling an equal addition to both readings.'},
        {text: 'The mean of the two readings.', feedback: 'The mean preserves any common axial contribution while removing the equal and opposite shear contributions.'},
        {text: 'The larger absolute reading minus the smaller absolute reading.', feedback: 'Magnitudes discard which grid extends relative to the other. They can also mix common strain into the inferred shear.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At the same measured surface shear stress, a geometrically similar solid shaft has twice the diameter. Which torque magnitude would produce that stress?',
      options: [
        {text: 'Four times as much.', feedback: 'Cross-sectional area scales with diameter squared. The moment arm in the torque integral adds another length factor.'},
        {text: 'Eight times as much.', feedback: 'Torque at fixed surface shear scales as polar second moment divided by radius. The fourth power divided by one power leaves a cube.'},
        {text: 'Sixteen times as much.', feedback: 'That is the polar moment ratio. The larger shaft also has a larger outer radius where the stress is specified.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'For this nonlinear calibration, which measurement would you want to reconstruct before converting the result to a hot-junction temperature?',
      options: [
        {text: 'The temperature that produces 3.392 mV relative to 0 °C.', feedback: 'The raw voltage is a difference between two calibration values. Inverting it alone treats the reference as though it were at zero.'},
        {text: 'The raw voltage minus the reference’s calibration voltage.', feedback: 'The reference contribution has already been subtracted in the differential reading. A second subtraction would move farther from the hot-junction voltage.'},
        {text: 'The hot-junction calibration voltage relative to 0 °C.', feedback: 'The reading equals hot EMF minus reference EMF. Restoring the reference EMF first puts the measurement on the calibration curve’s scale.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Why should direct inversion followed by adding 20 °C give an answer that is too high here?',
      options: [
        {text: 'The same temperature interval produces a larger voltage change at higher temperatures.', feedback: 'The slope increases with temperature. Starting the inversion at zero uses a shallower part of the curve, requiring too large a temperature rise to match the measured voltage.'},
        {text: 'The positive quadratic term makes sensitivity fall as temperature rises.', feedback: 'Differentiating the given law adds a positive term proportional to temperature. Sensitivity rises over this interval.'},
        {text: 'The hot junction and reference have equal sensitivity.', feedback: 'Their temperatures are different, and the given law has varying slope. Equal sensitivities would remove this particular source of bias for a linear law.'},
      ],
      correct: 0,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'Consider a small upward correction to the shared density alone. Which volume reading should have the larger fractional decrease?',
      options: [
        {text: 'The pressure meter, because its nominal volume reading is larger.', feedback: 'Fractional sensitivity depends on the density exponent. Nominal flow sets the size of the absolute change.'},
        {text: 'Collection, because its density exponent has greater magnitude.', feedback: 'At fixed collected mass a fractional density increase has about the same fractional effect in reverse on volume. The pressure meter responds only half as strongly in relative terms.'},
        {text: 'Both equally, because the density estimate is shared.', feedback: 'The input perturbation is common. Each calculation converts it to flow through a different sensitivity.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the two nominal flows were both 20 L/min instead. Would using a common density remove its contribution to uncertainty in their difference?',
      options: [
        {text: 'Yes, because the nominal difference would be zero.', feedback: 'A zero value at one density need not have zero slope. The two functions can meet while varying at different rates.'},
        {text: 'No, the two changes would add to a 0.30 L/min contribution.', feedback: 'Both readings move downward when density rises. Taking their difference cancels some of the common motion.'},
        {text: 'No, the first-order contribution would still be 0.10 L/min.', feedback: 'The signed sensitivities to fractional density change would be −10 and −20 L/min. Their difference times 0.01 gives 0.10 L/min.'},
      ],
      correct: 2,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'Assume the edges are equally spaced in angle. Which count belongs in the angular displacement from the first timestamp through the eleventh?',
      options: [
        {text: 'Ten angular intervals.', feedback: 'The first edge sets the starting angle. Ten more edges follow it before the final timestamp.'},
        {text: 'Eleven angular intervals.', feedback: 'The eleven timestamps describe eleven event locations. Including a full spacing before the first event would extend outside the measured time.'},
        {text: 'Twelve angular intervals.', feedback: 'Counting a spacing at both ends adds two intervals for which no elapsed time was recorded.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'You could double the timed interval to 20 edge spacings at the same steady speed, with the same absolute bound on total elapsed-time error. What happens to the first-order fractional timing contribution?',
      options: [
        {text: 'It doubles because twice as many edges are observed.', feedback: 'The error bound is on the measured elapsed time as a whole. There is no added per-edge uncertainty in this comparison.'},
        {text: 'It stays constant because the rotational speed stays fixed.', feedback: 'The speed stays fixed but the duration in the denominator grows. That reduces the effect of the same absolute timing uncertainty.'},
        {text: 'It halves because the measured interval lasts twice as long.', feedback: 'The same 0.0001 s is now compared with 0.50 s. The fractional speed error from timing is proportional to this ratio.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 2, after: 1,
    start: {
      prompt: 'Assume independent random operator, part-by-operator and repeat contributions. Which pair of readings can isolate repeat scatter most directly?',
      options: [
        {text: 'Two operators measuring the same part once each.', feedback: 'Operator and interaction effects can change between those readings. A difference could include more than repeat scatter.'},
        {text: 'One operator measuring two different parts.', feedback: 'Changing parts can change both the true value and its interaction with the operator. Those changes remain in the difference.'},
        {text: 'Two repeats by one operator on the same part.', feedback: 'The part, operator and their common interaction are shared. Subtraction leaves the two independent repeat errors.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'An operator averages both repeats in a particular cell. What is the estimated measurement variance of that average across randomly chosen operators and parts, excluding true part variance?',
      options: [
        {text: '4.5 μm².', feedback: 'This halves all three components. The operator and interaction are the same in both readings of a cell.'},
        {text: '7 μm².', feedback: 'Only the repeat contribution falls from 4 to 2 μm². Add the unchanged interaction variance of 3 and operator variance of 2 μm².'},
        {text: '9 μm².', feedback: 'This retains the full single-reading variance. Averaging does reduce the independent repeat term.'},
      ],
      correct: 1,
    },
  },
  {
    week: '13', example: 3, after: 1,
    start: {
      prompt: 'Suppose the whole interval lies above zero but spans the 1 W threshold. What would that establish under the stated rule?',
      options: [
        {text: 'The required margin is met if the sample mean also exceeds 1 W.', feedback: 'The threshold applies to the interval’s lower endpoint. The center cannot replace that comparison.'},
        {text: 'It supports a positive average improvement while leaving the 1 W target unresolved.', feedback: 'Excluding zero favors a positive change, but the interval still includes mean improvements smaller than the specified margin.'},
        {text: 'It establishes that the mean improvement is below 1 W.', feedback: 'An interval that straddles 1 W includes both smaller and larger improvements. It cannot establish an upper bound of 1 W.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keeping the observed mean and multiplier fixed, what would the standard error need to be to put the lower endpoint strictly above 1 W?',
      options: [
        {text: 'Less than 1/3.182 W.', feedback: 'The margin must be strictly smaller than the 1 W gap between the mean and the target. Equality would put the lower endpoint exactly on the target.'},
        {text: 'Exactly 1/3.182 W.', feedback: 'The lower endpoint would then equal 1 W. A strict greater-than rule requires a smaller margin.'},
        {text: 'Less than 2/3.182 W would always suffice.', feedback: 'This would put the interval above zero. That comparison leaves the additional 1 W requirement open.'},
      ],
      correct: 0,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'The pump and drive are in steady operation. Which input would you use to compare this pump with another pump driven by a different motor, excluding motor and drive losses?',
      options: [
        {text: 'The mechanical power arriving at the pump shaft.', feedback: 'This boundary starts at the pump coupling. It compares what each pump receives mechanically with the hydraulic power it delivers.'},
        {text: 'The electrical power taken by each drive.', feedback: 'An electrical boundary measures the whole chain. Motor or controller losses could then influence a comparison of the pumps alone.'},
        {text: 'The pressure rise multiplied by volume flow.', feedback: 'With equal station speeds and elevations this gives hydraulic output, the common numerator in both efficiency questions.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A new drive reduces electrical input to 420 W while all measured shaft and fluid conditions remain fixed. Which comparison changes?',
      options: [
        {text: 'Only pump efficiency improves.', feedback: 'Both the hydraulic output and the mechanical input to the pump remain unchanged. Their ratio stays fixed.'},
        {text: 'Both efficiencies improve by the same fraction.', feedback: 'The change is upstream of the shaft boundary. Only one of the two ratios includes electrical input.'},
        {text: 'Overall efficiency improves while pump efficiency stays fixed.', feedback: 'The same 300 W hydraulic output now requires only 420 W electrically. The pump still receives the same mechanical power.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
