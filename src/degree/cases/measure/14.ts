import drawings from '../../figures/cases/measure/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Does the fin revision cool enough?',
  weeks: ['03', '09', '12', '13'],
  setup: 'A revised cooling fin appears to lower temperature. Sketch how a temperature sensor could create part of the observed benefit and how you might change the experiment to expose it.',
  main: {
    brief: 'Six independently built modules each run both fin designs at matched heat input and ambient conditions in randomized order. The measured contrast d is original minus revised steady temperature, in K. Positive means cooler with the revision. Two resistance probes always follow their assigned designs. Their common differential offset b is constant across modules with |b| ≤ 0.180 K. Self-heating adds a module-specific term proportional to current squared. The synthetic rows give contrasts at 1 and 2 mA in matching module order. After extrapolating to zero current, assume independent normal module contrasts conditional on b. Use sample standard deviation s. Accept a claim of at least 2.50 K mean improvement only if the lower end of a two-sided 95% t interval, reduced by the worst remaining offset, is at least 2.50 K. Use t = 2.571 for five degrees of freedom.',
    math: String.raw`\begin{aligned}d_i(I)&=\Delta_i+b+c_i I^2\\d(1)&=(2.92,\ 3.56,\ 2.70,\ 3.45,\ 3.14,\ 3.70)\\d(2)&=(3.28,\ 4.04,\ 3.30,\ 3.90,\ 3.56,\ 4.00)\end{aligned}`,
    tasks: [
      num('What is the mean extrapolated zero-current contrast before guarding the common offset?',
        'Mean contrast', 'ΔK', 3.1, 0.001,
        'Plot each reading against current squared. Extrapolate the line through the two points to its intercept.', [
          t('Current doubling multiplies self-heating by four. Eliminate each unknown coefficient.', String.raw`z_i=\frac{4d_i(1)-d_i(2)}{3}=\Delta_i+b`),
          t('The six intercepts still share one offset.', String.raw`z=(2.80,\ 3.40,\ 2.50,\ 3.30,\ 3.00,\ 3.60)\ \mathrm K,\qquad \bar z=3.10\ \mathrm K`),
        ], 'Extrapolating the two row means gives the same result because the operation is linear.', [
          [3.245, 'The lower current readings still contain a self-heating contribution.'],
          [2.81, 'A straight line versus current would give this estimate. The model is linear in current squared.'],
        ]),
      num('Find the guarded lower endpoint for mean improvement. Keep full precision until the final step.',
        'Lower endpoint', 'ΔK', 2.4897894143561783, 0.0005,
        'Use one intercept per independent module. Handle the common bounded offset separately from sampling variability.', [
          t('Across the six modules the squared deviations sum to 0.84 K².', String.raw`s=\sqrt{0.84/5}=0.409878\ \mathrm K,\quad h=2.571s/\sqrt6=0.430211\ \mathrm K`),
          t('An offset that inflates the observed contrast is adverse.', String.raw`L=\bar z-h-0.180=2.48979\ \mathrm K`),
        ], 'A fixed offset can remain at its bound even in an arbitrarily large sample.', [
          [2.6697894, 'The statistical interval alone covers module scatter. The common offset could inflate its lower endpoint.'],
          [2.669789414356178-.18/Math.sqrt(6), 'All six results share one differential offset. Averaging cannot shrink that bound.'],
        ]),
      decide('Which conclusion is justified for the fin revision?',
        [
          ['A positive gain is supported without confirming the promised gain.', 'The lower endpoint is positive and just short of the requirement.'],
          ['Accept the claimed improvement from the point estimate.', 'The decision rule acts on a guarded lower endpoint.'],
          ['Rule out any improvement from the missed qualification limit.', 'The guarded interval lies above zero. Evidence for some benefit is different from meeting the target.'],
        ], 0,
        'Place both zero and the performance threshold on the same scale as the guarded interval.', [
          t('The guarded lower endpoint falls about 0.0102 K below the required improvement. Rounding it to a single decimal place could change the decision.'),
          t('Retain the improved-temperature evidence and investigate the unresolved differential offset.'),
        ], 'The decision concerns mean improvement over the stated population. Individual modules can show smaller benefits.'),
    ],
    defend: 'Explain why the two current levels on each module do not create twelve independent module trials. Describe one way to challenge the squared-current model.',
    review: [
      t('Each module contributes a pair of observations that identifies its self-heating slope and intercept. Using both as independent trials would confound module variation with current sensitivity.'),
      t('The six intercepts give 3.10 K with sampling half-width 0.4302 K. Subtracting a further 0.180 K leaves 2.4898 K, just short of qualification.'),
      t('A third current provides a prediction test. An apparent straight line through two current levels cannot independently validate the assumed law.'),
    ],
  },
  transfer: {
    brief: 'Repeat each module comparison after exchanging probes between designs. A stable differential offset now enters with the opposite sign. Allow the physical contrast of module i on this repeat to differ from its first value Δᵢ by an independent, zero-mean run variation eᵢ. The reversed assignment gives zero-current contrasts of 2.49, 3.08, 2.22, 3.02, 2.67 and 3.32 K in the same module order, still original minus revised. Use both assignments equally within each module. Assume no other systematic effects, independent normal module averages and the same t rule.',
    tasks: [
      num('Find the new lower endpoint for mean improvement.',
        'Revised lower endpoint', 'ΔK', 2.519111342740379, 0.0005,
        'Combine assignments within modules so the differential offset cancels before estimating sample scatter.', [
          t('Average each matched pair without reversing the sign of the defined temperature contrast.', String.raw`z^*=(2.645,\ 3.240,\ 2.360,\ 3.160,\ 2.835,\ 3.460)\ \mathrm K`),
          t('The sample still contains six independent modules.', String.raw`L^*=2.950-2.571(0.410524)/\sqrt6=2.51911\ \mathrm K`),
        ], 'The two assignment means differ by 0.30 K, consistent with a stable differential offset around 0.15 K.', [
          [2.33911134, 'The matched probe exchange already cancels the constant signed offset.'],
        ]),
      decide('How should the revised study be reported?',
        [
          ['The claim passes with twice as many independent modules.', 'The same six modules supply both probe assignments.'],
          ['The observed mean fell, so the decision cannot improve.', 'A lower mean can have a stronger lower bound after removal of a systematic contribution.'],
          ['The mean target passes under the stable-offset assumption, with little margin to spare.', 'The paired design leaves about 0.019 K above the specified threshold.'],
        ], 2,
        'Compare changes in the point estimate and the uncertainty allowance separately.', [
          t('Swapping probes reduces the estimated mean by 0.150 K but removes the 0.180 K guard. Sampling uncertainty changes little.'),
          t('The resulting endpoint is above the requirement. Retain the matched raw observations and evidence of stable offsets with the conclusion.'),
        ], 'A changed probe contact resistance could introduce a new bias that this exchange would not cancel.'),
    ],
    defend: 'Explain algebraically which measurement effect the exchange removes. Propose a check for one violation of that assumption.',
    review: [
      t('Exchanging probes reverses the offset. The repeat variation remains in the module average and contributes to the observed scatter.', String.raw`\tfrac12[(\Delta_i+b)+(\Delta_i+e_i-b)]=\Delta_i+\tfrac12 e_i`),
      t('The resulting six values support the stated mean requirement. Probe drift between assignments would leave a residual. Recheck both probes on a common standard before and after exchanging them.'),
    ],
  },
  rubric: [
    'Did I distinguish the self-heating intercept from the remaining probe offset?',
    'Did I use six independent module contrasts and the prescribed guard without early rounding?',
    'Did I explain both the cancellation achieved by exchanging probes and one physical way it could fail?',
  ],
} satisfies StudyCase
