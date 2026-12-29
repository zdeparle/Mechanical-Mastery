import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'Imagine labeling each sampled housing with the number of production units it represents. How do those counts compare for randomly sampled housings from each shift?',
      options: [
        {text: 'Each day-shift observation represents four times as many housings.', feedback: 'The sample sizes match, yet the day run is four times larger. Its 20 observations each stand for more of the production total.'},
        {text: 'Each night-shift observation represents four times as many housings.', feedback: 'A night unit had four times the chance of inclusion. The count represented by an observation varies inversely with that chance.'},
        {text: 'Each observation represents the same number.', feedback: 'That would hold for equal sampling fractions. Each shift supplied 20 observations from a different population size.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose you could change only the next sample allocation, again taking 40 random housings in total. Which allocation makes an unweighted mean match the production-weighted estimate for any pair of sample means?',
      options: [
        {text: '20 day and 20 night.', feedback: 'Equal allocation gives equal weights to shifts, even though day production accounts for four fifths of the housings.'},
        {text: '8 day and 32 night.', feedback: 'This gives the smaller production run more weight. Its housings would be represented at a much higher rate.'},
        {text: '32 day and 8 night.', feedback: 'Both shifts then contribute 4% of their output. The raw mean gives each shift its correct share of production.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'A technician treats the monitor’s 98% figure as the chance of an anomaly after an alarm. Which group should be used as the denominator for that question?',
      options: [
        {text: 'All affected cycles.', feedback: 'That denominator asks how often the monitor catches an anomaly when one is present. It describes sensitivity.'},
        {text: 'All cycles in the run.', feedback: 'That would measure how often an affected cycle and an alarm occur together. The question already tells you an alarm occurred.'},
        {text: 'All flagged cycles.', feedback: 'The condition selects cycles with an alarm. Both affected and unaffected cycles can enter that group.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Which change on its own would make a majority of flags true in this same population model?',
      options: [
        {text: 'Raise sensitivity to 100% at the old false-flag rate.', feedback: 'Catching all 50 expected anomalies still leaves 199 expected false flags per 10,000 cycles.'},
        {text: 'Cut the false-flag rate to 0.4% and keep 98% sensitivity.', feedback: 'The expected false count falls to 39.8 among 9,950 unaffected cycles, below the 49 true flags.'},
        {text: 'Double the number of cycles without changing any rates.', feedback: 'Both expected flag counts double. Their ratio stays fixed even though the total number of observations grows.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 1, after: 1,
    start: {
      prompt: 'The van can carry one extra belt. Which event determines whether that first belt saves one shortage charge?',
      options: [
        {text: 'Exactly two requests arrive.', feedback: 'A visit requiring just one belt also saves a shortage charge. A second request cannot be met by that same belt.'},
        {text: 'At least one request arrives.', feedback: 'The first request uses the stocked belt, saving one charge. Any additional unmet request would still incur its own cost.'},
        {text: 'Exactly one request arrives.', feedback: 'A two-request visit still benefits. One of its two shortages can be prevented.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'If the carrying charge changed, what charge per visit would make carrying exactly one belt and carrying none tie in expected cost?',
      options: [
        {text: '20 units.', feedback: 'The first belt avoids one 50-unit penalty on 40% of visits. A fixed cost of 20 units exactly offsets that expected saving.'},
        {text: '25 units.', feedback: 'This is the total expected shortage cost with no belt. One stocked belt still leaves a possible shortage.'},
        {text: '5 units.', feedback: 'This is the expected penalty that remains when a second request arrives. The break-even charge is based on what the first belt prevents.'},
      ],
      correct: 0,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'Compare two one-joule intervals, from 0 to 1 J and from 8 to 9 J. Which interval should contain more of the observations?',
      options: [
        {text: 'The interval from 0 to 1 J.', feedback: 'It covers an entire 1 m/s of speed. At high speed a one-joule increment spans much less of the uniformly sampled speed axis.'},
        {text: 'The interval from 8 to 9 J.', feedback: 'Energy increases faster with speed there. A fixed energy width therefore captures a narrower range of speeds.'},
        {text: 'Both have equal probability.', feedback: 'The equal widths are on the energy axis. The uniform distribution belongs to speed, and the mapping is nonlinear.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A histogram has a tall first bin. Does the cumulative distribution imply a nonzero chance of exactly zero energy?',
      options: [
        {text: 'Yes, because the curve is steepest there.', feedback: 'Steepness describes probability per interval width. A point mass would require a jump in cumulative probability.'},
        {text: 'Yes, because zero belongs to the support.', feedback: 'A continuous distribution can include an endpoint in its support while assigning probability zero to that single value.'},
        {text: 'No, because the cumulative probability tends continuously to zero there.', feedback: 'Shrinking the first bin to width ε leaves probability √ε/3. That tends to zero despite the growing density.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 3, after: 1,
    start: {
      prompt: 'With the same positive force and speed means, how would reversing the sign of their correlation affect first-order power scatter?',
      options: [
        {text: 'It would increase the scatter because opposite errors are farther apart.', feedback: 'Force and speed enter the product with positive local sensitivities. Opposing deviations tend to offset one another in power.'},
        {text: 'It would leave the scatter unchanged because the two standard deviations stay fixed.', feedback: 'The variance of a sum also depends on how the contributions vary together. Both sensitivities matter for that term.'},
        {text: 'It would decrease the scatter because the two contributions would tend to cancel.', feedback: 'The two sensitivities are positive. Negative covariance therefore subtracts from the variance of the linearized power change.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For an ideal comparison, set the correlation to exactly −1 while keeping the two standard deviations fixed. What first-order standard deviation would remain?',
      options: [
        {text: '0 W.', feedback: 'Exact cancellation also requires equal contribution magnitudes. The given force and speed terms differ in size.'},
        {text: '3 W.', feedback: 'Perfect anticorrelation makes the 2 W and 5 W contributions oppose each other in a fixed ratio. Their difference in magnitude survives.'},
        {text: '7 W.', feedback: 'Adding the two magnitudes describes contributions that move together with perfect positive correlation.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'For repeated random samples from this one fixed lot, how should sampling without replacement affect the precision of the mean compared with 64 independent draws with replacement?',
      options: [
        {text: 'It should improve precision by making the draws negatively correlated.', feedback: 'A high first draw removes a high value from the pool available on the next draw. The resulting negative covariance reduces the variance of the average.'},
        {text: 'It should reduce precision because there are fewer items left at each draw.', feedback: 'Depleting a fixed lot constrains the remaining total. The closer the sample gets to a census, the less the sample mean can vary.'},
        {text: 'It should make no difference because each draw is marginally uniform.', feedback: 'Each position has the same marginal distribution under either plan. Their joint dependence changes when repetitions are excluded.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Someone proposes measuring all 100 items once to estimate the long-run mean of the process that made this lot. Which source of uncertainty survives even with perfect measurements?',
      options: [
        {text: 'Uncertainty from which 64 members were selected.', feedback: 'Under a census all 100 members are known. There is no remaining choice of a subset within this lot.'},
        {text: 'None, because the finite-population multiplier becomes zero.', feedback: 'That multiplier applies to estimating the mean of this one fixed lot. The target has changed.'},
        {text: 'Variation of this lot’s mean around the long-run process mean.', feedback: 'A census fixes this lot’s mean exactly. Another production run can still have a different mean.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 1, after: 1,
    start: {
      prompt: 'Suppose you repeated the entire sampling plan while the process stayed stable. Which feature of the stated interval procedure would vary from sample to sample?',
      options: [
        {text: 'The 95% multiplier.', feedback: 'The central confidence level and known normal model fix that multiplier before any readings arrive.'},
        {text: 'The standard error used for the mean.', feedback: 'The population spread is given as known and the number of readings stays fixed. Both inputs to the theoretical standard error remain unchanged.'},
        {text: 'The location of the interval.', feedback: 'Each new sample supplies a different mean around which the interval is placed. The known spread and fixed count keep the width constant.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the same equipment takes 144 independent readings, which claim about the central 95% interval can you make in advance?',
      options: [
        {text: 'It will have one quarter of the original width.', feedback: 'Variance of the average falls by a factor of four. Width follows the square root of that variance.'},
        {text: 'It will have half the original width.', feedback: 'Quadrupling the sample count doubles its square root. The standard error and the margin each halve.'},
        {text: 'It will contain the original sample mean.', feedback: 'The larger sample can shift the center. Its increased precision cannot guarantee overlap with a particular past estimate.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'A team plans to investigate shifts of either sign. Why would choosing an upper or lower 5% tail after seeing the sign distort the advertised false-alarm rate?',
      options: [
        {text: 'The two tails overlap near the reference value.', feedback: 'With a continuous symmetric statistic the two extreme 5% regions are disjoint. Either can trigger the selected test.'},
        {text: 'Either extreme tail could now trigger rejection.', feedback: 'Under the reference model, the procedure would reject in the top 5% or the bottom 5%. Together these events have probability 10%.'},
        {text: 'A one-sided rule must always have a lower false-alarm rate.', feedback: 'A single preplanned tail can use the entire stated level. The problem arises when the data select which tail receives that level.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Imagine a mean of 18.2 N instead of 21.8 N, keeping the planned upper-tail and two-sided rules. Which p-value changes?',
      options: [
        {text: 'Only the upper-tail p-value.', feedback: 'Reflection about 20 N preserves the absolute statistic. The upper-tail probability changes from the small right tail to its complement.'},
        {text: 'Only the two-sided p-value.', feedback: 'The two-sided calculation uses the size of the departure from 20 N. That size is unchanged.'},
        {text: 'Neither p-value.', feedback: 'The upper-tail test distinguishes negative from positive departures. A mean below the reference offers little evidence for an increase.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 2, after: 1,
    start: {
      prompt: 'Why should difference-of-means uncertainty remain sensitive to the variability in both independent lots, even though the second mean is subtracted?',
      options: [
        {text: 'Either mean can fluctuate, and independence removes their covariance.', feedback: 'Squaring the coefficients of the two random means gives one for each. Their variance contributions therefore add.'},
        {text: 'Subtracting means also subtracts their variances.', feedback: 'A random variable and its negative have equal variance. A negative coefficient reverses the sign of an observation’s deviation, leaving its square unchanged.'},
        {text: 'Only the lot with greater spread limits precision.', feedback: 'A smaller spread can still matter, especially for a smaller sample. The sample count of each lot also sets its contribution.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'For planning, treat the observed spreads as fixed. You can double the sample count of just one lot. Which doubling reduces the squared standard error most?',
      options: [
        {text: 'Double A, because its sample is smaller.', feedback: 'The smaller sample has the smaller current variance contribution here. Halving it saves only 0.375 N².'},
        {text: 'Either doubling saves the same amount.', feedback: 'Doubling halves one contribution. The current contributions differ, so their reductions also differ.'},
        {text: 'Double B, because it has the larger variance contribution.', feedback: 'Its term falls from 1 to 0.5 N², a larger reduction than halving A’s 0.75 N².'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'Under the specified randomization, what remains fixed when you enumerate alternative assignments?',
      options: [
        {text: 'The two failures stay assigned to group A.', feedback: 'This fixes the observed association that the calculation should test. Group membership is allowed to change.'},
        {text: 'Each item independently has a 50% chance to enter A regardless of prior assignments.', feedback: 'Assignment fixes the size of A. Once four items are placed there, none of the remaining items can enter.'},
        {text: 'The identities of the two failing items and the group sizes.', feedback: 'The sharp no-effect assumption fixes each outcome. Randomization changes which four items enter A.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the question had instead been a preplanned two-sided test based on distance from the expected count of one in A, which other outcome belongs in the extreme set?',
      options: [
        {text: 'One failure in A.', feedback: 'A count of one is exactly at the expectation. It is the least extreme allocation on this scale.'},
        {text: 'Zero failures in A.', feedback: 'Both failures in B produce the same distance from one as both failures in A. The equal group sizes also give the two extremes equal probability.'},
        {text: 'No other outcome, because two failures already exhaust the total.', feedback: 'The alternative also treats a shortage of failures in A as evidence. The two failures could both have landed elsewhere.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 3, after: 1,
    start: {
      prompt: 'Assume a least-squares line with an intercept and independent errors of common variance. Which interval gains most from collecting many more readings at a similar spread of inputs?',
      options: [
        {text: 'An individual prediction interval, since a larger sample removes future scatter.', feedback: 'More training data can locate the line more precisely. A fresh load still has its own random deviation about that line.'},
        {text: 'The interval for the mean response, since its estimation component can shrink toward zero.', feedback: 'At the input mean the fitted center becomes more precise as the sample grows. One new response retains its individual variation.'},
        {text: 'Neither, since the mean input already minimizes both widths.', feedback: 'A favorable input location minimizes leverage for a given sample. More observations can still reduce it further.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'At the same input, replace the one future load with the average of four independent future loads from the same model. Which variance should you use before applying the multiplier?',
      options: [
        {text: '1.2(1/5 + 1/4) N².', feedback: 'The fitted mean still comes from the five original measurements. Only the independent future noise is averaged over the four new readings.'},
        {text: '1.2(1 + 1/5)/4 N².', feedback: 'The four predictions use one shared fitted center. Its uncertainty stays common to all four readings.'},
        {text: '1.2/(5 + 4) N².', feedback: 'This pools future observations into a refit. The prediction must use only the original five measurements.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'The centered cross-product of z with load is positive. What else matters before assigning a sign to its fitted coefficient with x included?',
      options: [
        {text: 'Only the scale chosen for z, provided it is positive.', feedback: 'Rescaling by a positive constant changes the coefficient’s size while keeping its sign. It cannot account for shared predictor variation.'},
        {text: 'Only whether the two predictors have the same sum of squares.', feedback: 'Equal spread can coexist with strong correlation. Joint slopes depend on the cross-products as well.'},
        {text: 'How z varies with the load after accounting for its overlap with x.', feedback: 'A positive raw association can come from the part of z that tracks x. Its remaining variation can tell a different story.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose a coding change accidentally makes z identical to x. Even if the response is measured perfectly, what happens to the two fitted slopes?',
      options: [
        {text: 'Both must equal half the fitted single-predictor slope.', feedback: 'An equal split is one possible convention, but the fitted values are unchanged by reallocating slope from one copy to the other.'},
        {text: 'They remain unique because the response values are known.', feedback: 'Perfect response measurements cannot make two identical predictor columns linearly independent.'},
        {text: 'Only their sum is identifiable.', feedback: 'With x and z identical the fitted contribution is (b₁ + b₂)x. The system loses an independent equation for the individual slopes.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 3, after: 1,
    start: {
      prompt: 'Imagine collecting more readings on one of the same parts. Which source of variation can averaging reduce under the independent-error model?',
      options: [
        {text: 'Measurement variation around that part’s own value.', feedback: 'Independent reading errors can offset one another. Every repeat still carries the same underlying part deviation.'},
        {text: 'True differences among the sampled parts.', feedback: 'More readings can reveal those differences more precisely. The differences themselves belong to the parts.'},
        {text: 'Both sources by the same factor.', feedback: 'The part effect is shared across repeats. Averaging a shared quantity leaves it intact.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Two readings are taken on the same part. What variance would you expect for their difference using the estimated components?',
      options: [
        {text: '28 μm².', feedback: 'This adds two full single-reading variances as if the parts were independent. Both readings contain the same part effect.'},
        {text: '10 μm².', feedback: 'Subtracting cancels the shared part effect. The two independent measurement errors each contribute 5 μm² to the variance.'},
        {text: 'Zero.', feedback: 'The part effect cancels exactly. Independent measurement errors can still differ from reading to reading.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 1, after: 1,
    start: {
      prompt: 'If operators can choose A but must use the scheduled setting of B, which comparison directly informs the choice for minimum vibration?',
      options: [
        {text: 'Average over both B settings before comparing A.', feedback: 'The schedule already tells you which B setting will run. Averaging can conceal the response at that particular setting.'},
        {text: 'Compare only the two settings where the factor signs agree.', feedback: 'That changes A and B together. The resulting difference cannot tell you what happens when A alone changes within a scheduled run.'},
        {text: 'Compare the two A settings separately at each fixed B.', feedback: 'Each within-B comparison isolates the expected change for the operator’s actual choice. The preferred setting may depend on the schedule.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose one fixed A setting must now serve a schedule with low B on 75% of runs. Using the given means, what change in average vibration follows from switching A from low to high?',
      options: [
        {text: 'A rise of 2 mm/s.', feedback: 'Weight the two signed changes by the fraction of runs at each B. The increase on the more frequent low-B runs outweighs the reduction on the others.'},
        {text: 'No change.', feedback: 'The equally weighted effects cancel. The new schedule gives the increase three times as much weight as the decrease.'},
        {text: 'A fall of 2 mm/s.', feedback: 'That sign would follow if high B dominated the schedule. At low B the switch increases vibration.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
