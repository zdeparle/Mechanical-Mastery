import figures03 from '../figures/returns/statistics/03'
import figures14 from '../figures/returns/statistics/14'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Weight subgroup measurements according to the population or experimental unit named in the question.",
    checks:[
      decide("A supplier contributes 90% of a plant’s bearings and another supplies 10%. A study tests equal numbers of randomly selected bearings from each. Which average directly estimates the mean across plant deliveries under those proportions?", [
          ["A 50/50 average of the two sample means","This gives the mean for an equally mixed supplier population."],
          ["A mean weighted 10% for the main supplier and 90% for the other","This reverses the delivery proportions."],
          ["A mean weighted 90% for the main supplier and 10% for the other","A randomly delivered bearing comes from the suppliers at those frequencies."],
        ], 2, "Separate how the sample was allocated from how many units arrive from each supplier.", [
          text("For a random delivered unit, average the two conditional means using their population proportions."),
          text("Thus the estimator uses 0.90 times the main supplier’s mean plus 0.10 times the other mean. Balanced sample sizes do not change the target."),
        ], "If both suppliers had the same true mean, the population weighting would leave that common value unchanged."),
      numerical("An inspection day consists of 300 shafts from machine A and 700 from B. Separate random samples estimate their mean diameters as 20.040 and 19.990 mm. Estimate the mean diameter across that day’s 1000 shafts.",
        "Estimated mean", "mm", 20.005, .0001,
        "Combine the estimated subgroup totals first.", [
          text("The estimated sum of all diameters is 300 × 20.040 + 700 × 19.990 mm."),
          text("Divide by 1000 to obtain 20.005 mm. The higher-volume machine receives more weight."),
        ], "The estimate lies closer to 19.990 mm, as B supplies 70% of the shafts.",
        [[20.015, "A simple average would give the two machines equal influence despite different production counts."]]),
    ]
  },
  {
    week:"02", anchor:5, objective:"Reverse a conditional probability using the correct base rate and all routes to an observation.",
    checks:[
      numerical("Only 4% of bearings in a shipment are from line A. A mark appears on 75% of A’s bearings and on 5% of bearings from the other lines. For a randomly selected bearing with the mark, what is the probability it came from A? Give a percentage.",
        "Conditional probability", "%", 100*30/78, .01,
        "Count marked bearings from both groups in an imaginary shipment of 1000.", [
          text("Use expected counts per 1000 bearings. Of 40 from A, about 30 carry the mark. Of 960 from elsewhere, about 48 carry it."),
          text("Among 78 marked bearings, 30 come from A. The conditional probability is 30/78 ≈ 38.46%."),
        ], "More marked bearings come from the other lines because they supply most of the shipment.",
        [[75, "This is the probability of the mark given A. The requested probability conditions on already seeing the mark."]]),
      decide("Two production lines have identical rates of a harmless packaging mark, 20% on each line. One line supplies three times as many units. After observing the mark on a random unit, what is the probability it came from the larger line?", [
          ["Three quarters","Equal mark probabilities leave the original production odds unchanged."],
          ["One half","Equal conditional mark frequencies do not imply equal production volumes."],
          ["The common mark rate","That rate gives the incidence of the mark. Its source depends on production shares."],
        ], 0, "Let p denote the common mark probability and count marked units from each line.", [
          text("The larger and smaller lines contribute marked-unit probabilities 0.75p and 0.25p."),
          text("Divide the larger contribution by their sum p. The common positive mark rate cancels, leaving 0.75."),
        ], "The same reasoning works when observing an unmarked unit, since the two unmarked rates also agree."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:4, objective:"Condition parallel-channel reliability on a shared component and avoid counting common failures twice.",
    checks:[
      decide("A logger works if its power supply works and at least one of two sensors works. The supply succeeds with probability p. Given supply success the sensors independently succeed with probability q each. Which expression gives logger success for all 0 < p, q < 1?", [
          ["1 − (1 − pq)²","This treats the two powered channels as independent even though both use the same supply."],
          ["p[1 − (1 − q)²]","First require the shared supply, then exclude joint sensor failure conditional on supply success."],
          ["pq²","This requires both sensors to work. The logger needs only one."],
        ], 1, "Condition first on the event that enables both sensors.", [
          text("Given adequate power, both sensors fail with probability (1 − q)²."),
          text("The complement gives conditional success. Multiply that by p since the logger cannot work without power."),
        ], "At q = 1 the logger succeeds with probability p. Redundant sensors cannot compensate for absent power."),
      numerical("A recorder succeeds exactly when its shared controller and at least one of its two communication paths work. Controller reliability over the run is 0.90. Given controller success, path failure probabilities are 0.10 and 0.20 and are independent. What is recorder success probability as a percentage?",
        "Success probability", "%", 88.2, .01,
        "Calculate the chance that both paths fail when the controller works.", [
          text("Conditional joint path failure has probability 0.10 × 0.20 = 0.02. One or both paths work with probability 0.98."),
          text("The full success probability is 0.90 × 0.98 = 0.882, or 88.2%."),
        ], "The result stays below controller reliability. Even two perfect paths could only reach 90%.",
        [[98, "This is success conditional on the controller working. Its own reliability still matters."]]),
    ]
  },
  {
    week:"04", anchor:5, objective:"Use survival probabilities to distinguish conditional remaining life from total life since new.",
    checks:[
      numerical("A teaching lifetime model gives survival S(t) = exp[−(t/1000)²], with t in hours. A component has already survived 600 h. What is the probability it survives to 1000 h, conditional on that observation? Give a percentage.",
        "Conditional survival", "%", 100*Math.exp(-.64), .01,
        "Survival to 1000 h already implies survival past 600 h.", [
          text("The conditional probability is S(1000)/S(600). The exponent becomes −1 + 0.36 = −0.64."),
          text("This gives exp(−0.64) ≈ 0.5273, or 52.73%."),
        ], "A fresh component has about 85.21% chance of surviving 400 h. This increasing-hazard model does not restart at age 600.",
        [[100*Math.exp(-.16), "This restarts the model at age zero for the next 400 h. The squared-time survival law retains the current age."]]),
      decide("A bearing lifetime is modeled by S(t) = exp(−t/500) for nonnegative hours. Compare the chance of surviving the next 100 h for a bearing that has reached 900 h with that of a new bearing.", [
          ["It is lower at age 900 h.","This survival model has constant hazard with no aging effect."],
          ["It is higher at age 900 h.","Survival to date does not change the next-interval probability under this model."],
          ["The two conditional chances agree.","Dividing survival to 1000 h by survival to 900 h leaves exactly the new-bearing 100 h probability."],
        ], 2, "Take the ratio of survival probabilities at the end and start of the interval.", [
          text("The ratio exp(−1000/500)/exp(−900/500) simplifies to exp(−100/500)."),
          text("This matches survival over the first 100 h of a fresh bearing. The result depends on the exponential assumption."),
        ], "Real wear mechanisms can violate constant hazard. Check field data before transferring that conclusion."),
    ]
  },
  {
    week:"05", anchor:3, objective:"Include covariance when propagating uncertainty through a sum or difference.",
    checks:[
      decide("Two simultaneous readings of the same fixed quantity include the same additive random zero drift plus independent zero-mean noise of positive variance. Drift has positive variance and is independent of both noises. What terms remain when the second reading is subtracted from the first?", [
          ["The common drift cancels, leaving the two noise contributions.","The shared term has coefficient +1 in one reading and −1 in the difference’s other term."],
          ["The common drift variance doubles.","That would treat identical drift realizations as independent draws."],
          ["Both independent noises cancel with the drift.","Independent fluctuations generally do not have the same realized value."],
        ], 0, "Write the same drift symbol in both expressions before subtracting.", [
          text("If the measurements are a + d + e₁ and b + d + e₂, their difference is a − b + e₁ − e₂."),
          text("The drift has vanished. The independent noises contribute the sum of their variances to the difference."),
        ], "If the readings were made at different times, equal drift would need separate justification."),
      numerical("Two synchronous probe readings each have standard deviation 6 μm. Their arithmetic mean has standard deviation 5 μm. Treat those values as population moments and assume finite variances. What correlation between the two readings is implied?",
        "Correlation", "", 7/18, .0005,
        "The variance of the sum is four times the variance of its mean.", [
          text("The sum variance is 4 × 25 = 100 μm². The two individual variances contribute 72 μm², leaving 28 μm² for twice the covariance."),
          text("The covariance is 14 μm². Divide by 6 × 6 μm² to get a correlation of 14/36 ≈ 0.389."),
        ], "Independent readings would give a mean standard deviation of 6/√2 ≈ 4.24 μm. The larger observed value is consistent with positive correlation.",
        [[7/9, "The 28 μm² remainder represents two covariance terms. Dividing the full remainder by the product of standard deviations doubles the correlation."]]),
    ]
  },
  {
    week:"06", anchor:4, objective:"Count independent units separately from repeated readings when estimating the precision of a mean.",
    checks:[
      numerical("Nine randomly selected parts are independent. Their underlying lengths have standard deviation 6 µm. Each part is measured four times with independent zero-mean measurement errors of standard deviation 4 µm, independent of part lengths. Find the standard deviation of the grand mean of all 36 readings.",
        "Standard error", "µm", Math.sqrt(40)/3, .005,
        "Each part contributes one underlying length and the mean of four independent errors.", [
          text("The variance of each part’s average is 6² + 4²/4 = 40 µm². There are nine independent part averages."),
          text("The grand mean therefore has standard deviation √(40/9) ≈ 2.108 µm."),
        ], "Even infinitely many repeats per part would leave 6/√9 = 2 µm from the nine separate parts.",
        [[Math.sqrt(52)/6, "Dividing the single-reading variance by 36 treats repeats from the same part as independent parts."]]),
      decide("A study randomly samples ten castings and takes six repeated readings on each. The goal is the population mean of casting lengths. The instrument’s repeatability error becomes negligible. Which new data would directly reduce uncertainty from casting-to-casting variation?", [
          ["Six more readings on each existing casting","Those readings refine the same ten underlying casting values."],
          ["Ten additional independently selected castings","They add independent population draws and reduce the sampling uncertainty of the mean."],
          ["A second instrument reading only the same castings","That can investigate measurement bias but leaves the sample of castings unchanged."],
        ], 1, "Which random quantity varies across the population being estimated?", [
          text("Once repeatability error is negligible, each casting contributes essentially one length value."),
          text("The mean’s sampling variance from production scatter is the between-casting variance divided by the number of independently sampled castings."),
        ], "Doubling independent castings halves that variance and divides the standard error by √2."),
    ]
  },
  {
    week:"07", anchor:3, objective:"Choose the correct standard error and interpret a confidence interval as a repeated-procedure guarantee.",
    checks:[
      decide("For an unbiased normal measurement process with known variance, a team repeatedly collects independent samples of a fixed size and constructs ordinary two-sided 95% confidence intervals for the mean. What receives 95% coverage under that model?", [
          ["Individual readings from the next sample","A confidence interval for a mean omits much of the variation of individual readings."],
          ["The observed interval’s fixed endpoints after data collection","The endpoints become known once the sample is observed. The coverage claim is about the procedure."],
          ["The fixed population mean across repetitions of the procedure","Each random interval either covers the mean or misses it. The procedure covers in 95% of repetitions in the long run."],
        ], 2, "What changes when the experiment is repeated under the same model?", [
          text("A fresh sample changes the sample mean and therefore the interval endpoints. The population mean stays fixed."),
          text("The coverage probability refers to that random interval containing the fixed mean over repeated sampling."),
        ], "A prediction interval for a new reading would also include its individual measurement noise."),
      discrete(numerical("A gauge’s independent readings are normal with known standard deviation 12 µm. For a two-sided 95% confidence interval for the mean, use the specified multiplier 1.96. What smallest integer sample size gives a half-width no greater than 3 µm?",
        "Sample size", "", 62, .001,
        "The requested width is the distance from the midpoint to one end.", [
          text("The half-width condition is 1.96 × 12/√n ≤ 3. Rearranging gives n ≥ 61.4656."),
          text("The smallest sufficient integer is 62. Rounding down would miss the precision target."),
        ], "With 61 readings the half-width is about 3.011 µm. With 62 it is about 2.987 µm.",
        [[61, "Nearest-integer rounding can violate a width requirement. Check the half-width at this count."]]),{count:['sample','samples','reading','readings']}),
    ]
  },
  {
    week:"08", anchor:5, objective:"Distinguish a false-alarm threshold from power at a specified mean shift.",
    checks:[
      numerical("A one-sided test flags large means. Readings are independent normal with known σ = 8 N and n = 16. The flag threshold is 54 N. If the true mean is 56 N, what percentage of samples trigger the flag? Use Φ(1) = 0.8413 for a standard normal variable.",
        "Power", "%", 84.13, .01,
        "Standardize the threshold using the shifted mean and the standard error.", [
          text("The mean’s standard error is 8/√16 = 2 N. Under the stated true mean the threshold is one standard error below center."),
          text("The upper-tail probability above −1 is Φ(1) = 0.8413, giving 84.13%."),
        ], "The threshold is below the true mean, so more than half of repeated samples should trigger.",
        [[15.87, "The lower tail below the threshold gives the missed-detection probability. The flag uses the upper tail."]]),
      decide("An upper-tail normal mean test keeps the same sample size, known positive standard deviation and positive target shift. Its false-alarm allowance is tightened from 5% to 1%. How does power at that shift change?", [
          ["It falls.","The rejection cutoff rises and fewer samples cross it under the shifted mean."],
          ["It rises.","Stronger evidence is needed to trigger, which also removes some true detections."],
          ["It stays fixed because the target shift stays fixed.","Power depends on the decision threshold as well as the shifted distribution."],
        ], 0, "Locate the new cutoff on the same null distribution.", [
          text("A smaller upper-tail false-alarm rate moves the cutoff right. The distribution of the sample mean at the target shift stays fixed."),
          text("The probability above that higher cutoff decreases. Increasing sample size could compensate."),
        ], "For a cutoff taken arbitrarily high, the false-alarm probability and power both tend toward zero."),
    ]
  },
  {
    week:"09", anchor:1, objective:"Use within-pair differences to preserve matching when comparing two procedures.",
    checks:[
      decide("Eight randomly selected shafts are each measured by two gauges in randomized order. The goal is the average difference between gauges. Which analysis preserves the pairing?", [
          ["Compute one signed difference per shaft and analyze the eight differences.","Each comparison is made on the same physical item, controlling for its true length."],
          ["Pool the sixteen values as independent lengths.","This discards the shared length and mixes the two instrument effects."],
          ["Sort each gauge’s column separately before subtracting.","Sorting can compare different shafts and distort the variance of the differences."],
        ], 0, "What is the unit that carries both readings?", [
          text("For each shaft subtract gauge B’s reading from A’s in the recorded pair. Any shared true length cancels."),
          text("The independent sampling units are the eight shafts. The scatter of their differences determines precision for the mean difference."),
        ], "Sorting separately can leave the mean difference unchanged while changing its standard error."),
      numerical("Four independent assemblies are timed before and after a revision. Paired times in seconds, listed as (before, after), are (20, 19), (35, 32), (24, 23) and (40, 37). Estimate the standard error of the mean time saving using the sample standard deviation of paired differences.",
        "Standard error", "s", 1/Math.sqrt(3), .0005,
        "Reduce each pair to one signed time saving before calculating variation.", [
          text("Savings are 1, 3, 1 and 3 s with mean 2 s. Their squared deviations sum to 4 s², giving sample variance 4/3 s²."),
          text("Divide the sample standard deviation by √4. The standard error is √(1/3) ≈ 0.577 s."),
        ], "The standard error should be half the sample standard deviation here because four independent pairs contribute.",
        [[2/Math.sqrt(3), "This is the scatter among individual savings. The average of four independent pairs has smaller standard error."]]),
    ]
  },
  {
    week:"10", anchor:3, objective:"Compute a categorical lack-of-fit contribution with its expected count as the scale.",
    checks:[
      numerical("In a fixed-probability model, 20% of 240 independently classified parts are expected in category A. The observed count is 36. What is category A’s contribution to the Pearson chi-square statistic?",
        "Contribution", "", 3, .001,
        "First determine the model’s expected count.", [
          text("The reference model expects 0.20 × 240 = 48 parts. The signed residual is 36 − 48 = −12."),
          text("Square the residual and divide by the expected count. The contribution is 144/48 = 3."),
        ], "An observed count of 60 would give the same contribution because the discrepancy has the same magnitude.",
        [[4, "Dividing by the observed 36 changes the weighting. Pearson’s contribution uses the model expectation."]]),
      decide("Two categories have expected counts of 25 and 100 under a specified multinomial model. Both observed counts exceed their expected values by five. Other categories absorb the deficits. How do the two Pearson contributions compare?", [
          ["The larger category contributes four times as much.","Its larger expected count reduces the weight on the same discrepancy."],
          ["They contribute equally.","The numerator matches, while the denominators differ."],
          ["The smaller category contributes four times as much.","The common squared residual 25 is divided by 25 and 100, respectively."],
        ], 2, "Compare the discrepancies in units of the square root of the expected count.", [
          text("The Pearson residuals are 5/√25 = 1 and 5/√100 = 0.5."),
          text("Squaring gives 1 and 0.25. The first contribution is four times as large."),
        ], "These are contributions to one overall statistic. A total test would need all categories."),
    ]
  },
  {
    week:"11", anchor:5, objective:"Distinguish uncertainty in a fitted mean from prediction error for one new observation.",
    checks:[
      decide("A normal straight-line regression with intercept has positive residual variance. At the same predictor value and confidence level, which interval is wider under the usual independent constant-variance model?", [
          ["The interval for mean response","The mean interval reflects fit uncertainty alone. An individual outcome adds scatter."],
          ["The prediction interval for one future response","The new response has its own independent noise as well as uncertainty in the fitted mean."],
          ["They are equally wide at the predictor mean.","At the center the slope contribution vanishes, but individual observation noise remains."],
        ], 1, "List the random terms involved in predicting one future value.", [
          text("For leverage h and residual standard deviation s, the standard error of a fitted mean is s√h."),
          text("Predicting one independent response uses s√(1 + h). The same positive critical multiplier gives a strictly wider interval."),
        ], "With many measurements near the center the mean can be precise while individual outcomes remain variable."),
      numerical("A straight-line model with intercept is fitted to 16 independent observations with constant noise variance. Its residual standard deviation is 8 N. At the sample mean of the predictor, find the estimated standard error for prediction of one new independent response.",
        "Prediction standard error", "N", Math.sqrt(68), .005,
        "At the predictor mean the fitted mean has variance estimate s²/n.", [
          text("The fitted mean contributes 8²/16 = 4 N². A new observation contributes another 8² = 64 N² independently."),
          text("The prediction standard error is √68 ≈ 8.246 N. No interval multiplier is requested."),
        ], "The result should exceed 8 N because it includes estimating the mean from a finite sample.",
        [[2, "This is the standard error of the fitted mean at the center. An individual future response also has its own noise."]]),
    ]
  },
  {
    week:"12", anchor:1, objective:"Interpret an interaction coefficient as a change in a conditional slope.",
    checks:[
      numerical("A fitted response in newtons is given below for dimensionless inputs x and z. At z = −1, what change does the model predict as x increases from 0.5 to 2?",
        "Predicted change", "N", 9, .005,
        "Collect the terms multiplying x before using its change.", [
          text("The conditional slope in x is 4 − 2z. At z = −1 that slope is 6 N per unit of x."),
          text("The step in x is 1.5. The predicted change is 6 × 1.5 = +9 N."),
        ], "The two fitted values are 12 and 21 N. Their difference gives the same result.",
        [[6, "At this z, the slope is 6 N per unit x. The main term alone also adds 6 N across this step. Include the interaction and use the full 1.5-unit change."]], String.raw`\hat F=12+4x+3z-2xz`),
      decide("A fitted response is 20 + 3u − 2v + 5uv in coded variables. A reviewer says increasing u by one always adds three. In which slice is that claim correct?", [
          ["At v = 0","The conditional slope 3 + 5v equals three only at this setting."],
          ["At u = 0 for any v","A step from zero still changes the product uv by v."],
          ["At v = 1","Here the predicted one-unit change is 3 + 5 = 8."],
        ], 0, "Subtract the prediction at u from the prediction at u + 1 with v fixed.", [
          text("The constant and the pure v term cancel. The u term adds three and the product term adds 5v."),
          text("The total change equals three exactly when v = 0."),
        ], "At v = −1 the predicted change is −2. The conditional effect can even switch sign."),
    ]
  },
  {
    week:"13", anchor:3, objective:"Normalize between-group and within-group sums of squares by their own degrees of freedom before comparison.",
    checks:[
      decide("A one-way analysis of three fixed treatments gives a between-treatment sum of squares of 60 and residual sum of squares of 60. There are 15 independent observations in total and all groups are represented. What is the F statistic?", [
          ["1","Equal sums of squares need not yield equal mean squares."],
          ["2","The number of treatment degrees of freedom alone does not determine the ratio."],
          ["6","The treatment and residual mean squares are 30 and 5."],
        ], 2, "Find the two degrees of freedom from the group and observation counts.", [
          text("Treatment degrees of freedom are 3 − 1 = 2. The residual uses 15 − 3 = 12."),
          text("The ratio (60/2)/(60/12) is 6. Its significance would require the reference distribution and a decision rule."),
        ], "For equal sums the F ratio reduces to residual degrees of freedom divided by treatment degrees of freedom."),
      numerical("A one-way fixed-effects analysis has five groups and 25 independent observations. The between-group sum of squares is 48. Use F = 3 exactly. Find the residual sum of squares. The measured response is dimensionless.",
        "Residual sum of squares", "", 80, .005,
        "Recover the residual mean square before multiplying by its degrees of freedom.", [
          text("Four group degrees of freedom give between-group mean square 48/4 = 12. The F ratio is that quantity divided by the residual mean square."),
          text("The residual mean square is 12/3 = 4. Its 25 − 5 = 20 degrees of freedom give a sum of 80."),
        ], "The degrees of freedom add to 24, the total available after estimating the grand mean.",
        [[4, "This is the residual mean square. Multiply by the residual degrees of freedom for the sum."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:3, objective:"Separate a marginal factorial effect from a change in the conditional effect across settings.",
    checks:[
      numerical("In a balanced two-level experiment the mean response rises by 14 N when A changes from low to high at low B. The same A change lowers the response by 6 N at high B. Define the AB effect as half the high-B simple effect minus half the low-B simple effect. Find that signed AB effect.",
        "Interaction effect", "N", -10, .005,
        "Write a fall as a negative simple effect.", [
          text("The A effect is +14 N at low B and −6 N at high B. Their high-minus-low contrast is −20 N."),
          text("The requested convention halves that contrast to −10 N. The marginal A effect instead averages the two and equals +4 N."),
        ], "Combining the +4 N average with ±10 N recovers the two stated changes.",
        [[-20, "This is the unscaled difference of simple effects. The question defines AB using half that difference."]]),
      decide("A balanced two-factor trial gives a mean response change of +5 units when A increases at low B, but −5 when A increases at high B. What can the team conclude about these cell means?", [
          ["A has no effect at either B setting.","A zero average can arise from effects of opposite signs."],
          ["A has zero marginal effect and a nonzero interaction with B.","The two conditional effects cancel in the average but differ from one another."],
          ["A has a +5 marginal effect and no interaction.","That interpretation uses the low-B comparison alone."],
        ], 1, "Average the two conditional effects, then take their difference.", [
          text("The marginal A effect is [5 + (−5)]/2 = 0 under equal weighting."),
          text("The A response changes by −10 across B levels. This is an interaction in the observed means. A significance claim would need uncertainty information."),
        ], "Pooling both settings before inspecting the cell means would hide the reversal."),
    ]
  },
] satisfies RecallPair[]
