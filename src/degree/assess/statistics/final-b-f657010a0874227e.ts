import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Probability and engineering statistics · Final B', minutes:160,
  description:'Use the stated models, reference distributions and decision rules. Distinguish estimation from testing, and predictions for an individual from estimates of an average response.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A lab checks 12 features with 12 prespecified two-sided hypothesis tests. It wants a familywise false-rejection probability no larger than 0.05 under arbitrary dependence among the valid individual tests. Which thresholding rule gives that guarantee by the union bound?',
      correct:3,
      options:[
        {text:'Run the two-sided tests at 0.05 each.',feedback:'Sidedness determines how one test allocates its size. It does not control repeated testing across features.'},
        {text:'Use the per-test threshold 1 − (0.95)^(1/12).',feedback:'This calibration comes from independent tests. Arbitrary dependence requires a bound that does not use the product rule.'},
        {text:'Use 0.05 divided by the square root of 12.',feedback:'The sum of individual error probabilities could exceed 0.05 at that level.'},
        {text:'Use 0.05/12 per two-sided test.',feedback:'Adding the size bounds for the true nulls gives at most 0.05, even with dependence.'},
      ],
      hint:'Bound the probability of at least one false rejection by the sum of the individual false-rejection probabilities.',
      solution:[
        {text:'At most 12 null hypotheses can be true. Let each valid test have size at most a.',math:String.raw`P(\text{any false rejection})\le\sum_{i\ {\rm true}}P(\text{reject }i)\le12a`},
        {text:'Choose a = 0.05/12 ≈ 0.004167 for the whole two-sided test. A symmetric test would split this amount between its two tails.'},
      ],
      check:'This control can be conservative when tests overlap strongly. The argument requires valid marginal test sizes and no independence assumption.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Two independent assembly methods are assessed on separate random samples. For A, n = 16, mean = 42 s, sample standard deviation = 8 s. For B, n = 25, mean = 38 s, sample standard deviation = 5 s. Use a Welch two-sided 95% interval for mean A minus mean B with supplied multiplier 2.07. Find its upper endpoint. Assume independent normal errors within each group.',
      label:'Upper endpoint', unit:'s', value:4+2.07*Math.sqrt(5), abs:0.012,
      slips:[
        {value:4-2.07*Math.sqrt(5),feedback:'This is the lower endpoint for A minus B.'},
        {value:10.21,feedback:'This adds the two group standard errors directly. Independent mean variances add.'},
      ],
      hint:'Compute the two mean variances from separate sample spreads. Preserve the order A minus B for the center.',
      solution:[
        {text:'The mean difference is four seconds. The variance estimate sums the two group contributions.',math:String.raw`\widehat{\operatorname{Var}}(\bar A-\bar B)=8^2/16+5^2/25=4+1=5\ \mathrm{s^2}`},
        {text:'Use the supplied Welch multiplier for the two-sided interval.',math:String.raw`U=4+2.07\sqrt5=8.62866\ \mathrm s`},
      ],
      check:'The matching lower endpoint is about −0.63 s. This interval includes zero even though the observed difference is positive.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Before observing 200 independent maintenance calls, a model assigns probabilities 0.50, 0.30, 0.15 and 0.05 to four mutually exclusive, exhaustive causes. The observed counts in that order are 94, 54, 32 and 20. No probabilities are fitted. What percentage of the total Pearson statistic comes from the fourth cause?',
      label:'Fourth-cell share', unit:'%', value:100*10/(.36+.6+4/30+10), abs:0.035,
      slips:[
        {value:10,feedback:'Ten is both the fourth cell’s raw contribution and its observed percentage of calls. Divide the cell contribution by the total statistic.'},
        {value:50,feedback:'The observed fourth count is twice its expected count. The contribution share also depends on discrepancies in all other cells.'},
      ],
      hint:'Compute one squared count discrepancy divided by its expectation per cell. Normalize the fourth of those four terms by their sum.',
      solution:[
        {text:'The expected counts are 100, 60, 30 and 10. Compute all four terms.',math:String.raw`X^2=36/100+36/60+4/30+100/10=11.09333`},
        {text:'The last term equals ten, so it accounts for most of the statistic.',math:String.raw`100(10/11.09333)=90.1442\%`},
      ],
      check:'Only 10% of calls are classified in that category. A large standardized discrepancy can dominate a goodness-of-fit statistic even in a small category.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A plant receives returns from multiple service sites. A survey of lifetime uses only units sent for warranty replacement before 12 months. Investigators want the mean lifetime of every unit shipped. Which concern most directly threatens that claim?',
      correct:1,
      options:[
        {text:'There is no concern once the number of warranty records becomes large.',feedback:'A large sample of early returns remains selected for early return. More similar cases cannot represent survivors.'},
        {text:'The early returns fail to represent the full shipment cohort.',feedback:'The observation mechanism depends on the outcome. A shipment cohort with service follow-up would address the target more directly.'},
        {text:'Replacing the mean by the median removes selection bias.',feedback:'Changing the summary does not bring the missing units back into the study.'},
        {text:'Randomly reordering the return records would make the full population representative.',feedback:'Reordering observed cases does not change which cases are eligible to appear.'},
      ],
      hint:'Identify the population named in the claim. List the conditions a unit must satisfy to enter the data.',
      solution:[
        {text:'The records condition on a replacement occurring before 12 months. A sample mean from these records targets a selected subgroup.',math:String.raw`E[T\mid\text{early warranty return}]\quad\text{versus}\quad E[T]`},
        {text:'Follow units sampled at shipment and record their exposure, service outcomes and any incomplete follow-up. The original sample omits the units needed to distinguish different possible lifetime distributions.'},
      ],
      check:'Two production streams could have identical early return records and completely different survival after the warranty window.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A simple linear regression with intercept predicts wear y in micrometers from sliding distance x in kilometers. Training summaries are x̄ = 6, ȳ = 14, Sxx = 40 and Sxy = 60 in the corresponding units. A new test at 9 km records 17.2 μm. Find the signed prediction residual, defined as observation minus the fitted value.',
      label:'New residual', unit:'μm', value:-1.3, abs:0.003,
      slips:[
        {value:1.3,feedback:'Use observation minus fitted value. The measured wear is below the prediction.'},
        {value:3.2,feedback:'This removes only the training mean. Adjust the prediction for the new sliding distance.'},
      ],
      hint:'Write the line in centered form, evaluate it at 9 km and compare that prediction with the new observation.',
      solution:[
        {text:'The least-squares slope is 1.5 μm/km. A fitted line with intercept passes through the centroid of the training data.',math:String.raw`\hat y(9)=14+(60/40)(9-6)=18.5\ \mathrm{\mu m}`},
        {text:'Use the signed residual convention supplied for the new observation.',math:String.raw`e_{\rm new}=17.2-18.5=-1.3\ \mathrm{\mu m}`},
      ],
      check:'The intercept form is 5 + 1.5x, giving the same prediction. One negative residual alone cannot establish a systematic prediction bias.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A fixture has five labeled sockets and a distinct set of five inserts, each matched to one socket. A random permutation assigns all inserts to sockets with equal probability for every permutation. Find the percentage of assignments in which inserts A and B are both in their correct sockets, regardless of the other inserts.',
      label:'Correct-pair probability', unit:'%', value:5, abs:0.007,
      slips:[
        {value:4,feedback:'This treats the second placement as independent with five choices remaining. One socket is already occupied.'},
        {value:100/120,feedback:'This counts only the one fully correct permutation. Any arrangement of the remaining three inserts is allowed.'},
      ],
      hint:'Fix the required two positions first. Count how many permutations remain free and compare with the full count.',
      solution:[
        {text:'There are five factorial equally likely assignments. Fixing two correct placements leaves three factorial assignments.',math:String.raw`P(A\cap B)=3!/5!=6/120`},
        {text:'Convert the probability to a percentage.',math:String.raw`100P(A\cap B)=5.00\%`},
      ],
      check:'The conditional route gives (1/5)(1/4), the same result. Correct placement of A reduces the remaining uncertainty about B.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A deflection regression has three columns, an intercept and two copies of the same load, one in newtons and the other in kilonewtons. Loads include at least two distinct levels. A solver reports two load coefficients. What follows?',
      correct:2,
      options:[
        {text:'The two coefficients independently estimate low-load and high-load sensitivity.',feedback:'Both predictors represent every observation on two scales. They do not separate load regimes.'},
        {text:'The distinct numbers from two unit systems give independent load information.',feedback:'The two columns are proportional. Changing units adds no independent direction to the fit.'},
        {text:'The data determine a combined slope, with its split unresolved.',feedback:'A proportional pair of columns leaves infinitely many coefficient pairs for the same slope. Drop a duplicate or impose an independently justified constraint.'},
        {text:'A larger sample at the same unit scales will separate the coefficients.',feedback:'The same proportionality persists for any additional rows. Sample size cannot repair the algebraic identity.'},
      ],
      hint:'Write one predictor as a constant times the other. Substitute into the fitted equation and collect coefficients.',
      solution:[
        {text:'Let x be the load in N. The other column is x/1000.',math:String.raw`\hat y=b_0+b_1x+b_2(x/1000)=b_0+(b_1+b_2/1000)x`},
        {text:'For varying loads the data identify a single slope. Adding c to the first coefficient and subtracting 1000c from the second leaves predictions unchanged.'},
      ],
      check:'A numerical algorithm may choose one coefficient pair by a convention. That choice does not mean two independent physical effects were measured.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'In a one-way fixed-effects experiment, three lubricant formulations each receive five independent runs. Group mean temperatures are 60, 64 and 68 °C. The within-group sum of squares pooled across all runs is 96 K². Compute the ordinary ANOVA F statistic assuming independent normal errors of equal variance.',
      label:'F statistic', unit:'', value:10, abs:0.01,
      slips:[
        {value:20,feedback:'Divide the between-group sum of squares by two degrees of freedom before taking the ratio.'},
        {value:12.5,feedback:'This uses all 15 observations in the within-group denominator. Three means were estimated.'},
      ],
      hint:'Compute the grand mean, form the count-weighted squared group deviations, and divide each source by its own degrees of freedom.',
      solution:[
        {text:'With equal group sizes the grand mean is 64 °C. The between-group sum is 160 K².',math:String.raw`SS_B=5[(60-64)^2+(64-64)^2+(68-64)^2]=160`},
        {text:'The group and error degrees of freedom are 2 and 12.',math:String.raw`F=\frac{160/2}{96/12}=10`},
      ],
      check:'The total sum of squares is 256 K² on 14 degrees of freedom. The F statistic summarizes evidence for any group difference without identifying a particular pair.',
    }},
    {week:'03',task:discrete({
      kind:'number',
      prompt:'Independent repeated dimension checks detect an out-of-control condition with probability 0.20 on each check while the condition persists. Find the fewest checks needed for at least 95% probability of detecting it at least once.',
      label:'Minimum checks', unit:'count', value:14, abs:0.001,
      slips:[
        {value:5,feedback:'Five is the expected number of checks to first detection. It does not meet a 95% detection requirement.'},
        {value:13,feedback:'Rounding the continuous count down gives a miss probability slightly above 5%.'},
      ],
      hint:'The probability of seeing no detections multiplies across independent checks. Compare this complement with 0.05.',
      solution:[
        {text:'The chance of missing all n opportunities is 0.80 to the nth power.',math:String.raw`0.80^n\le0.05`},
        {text:'Take logarithms and reverse the inequality when dividing by a negative number.',math:String.raw`n\ge\ln(0.05)/\ln(0.80)=13.425\quad\Rightarrow\quad n=14`},
      ],
      check:'Thirteen checks miss with probability 0.05498. Fourteen miss with probability 0.04398. A shared cause of missed detections would invalidate the independence calculation.',
    },{count:['check','checks','trial','trials']})},
    {week:'14',task:{
      kind:'choice',
      prompt:'A lab wants to compare two adhesives using six material batches. Each batch can supply two matched specimens, and tests on different batches are independent. Resin properties may drift between batches. Which plan most directly separates the adhesive contrast from the batch effect?',
      correct:0,
      options:[
        {text:'Within each batch, randomly assign one specimen to each adhesive and analyze the six paired contrasts.',feedback:'Each treatment appears in every batch. A common batch shift cancels within its contrast.'},
        {text:'Use adhesive A on the first three batches and B on the last three, then randomize order within each treatment.',feedback:'Treatment remains tied to chronological batch group. Within-group reordering cannot remove that confounding.'},
        {text:'Apply both adhesives to one specimen after another without replacing it.',feedback:'The first treatment and destructive test can change the specimen. Matched independent pieces are available.'},
        {text:'Randomize treatment labels only after all the responses are recorded.',feedback:'Labels must describe actual assignment. Post hoc relabeling does not randomize the treatment given to a specimen.'},
      ],
      hint:'Make both treatment levels observable in each nuisance condition. Decide when physical assignment must occur.',
      solution:[
        {text:'For a simple additive model a batch offset enters both responses equally.',math:String.raw`Y_{i,A}=\mu_A+b_i+e_{i,A},\qquad Y_{i,B}=\mu_B+b_i+e_{i,B}`},
        {text:'A within-batch difference cancels bᵢ. Random assignment within each matched pair limits systematic specimen-selection effects.'},
      ],
      check:'There are six independent batch contrasts. Treating all twelve observations as unrelated would discard the intended blocking structure.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Insertion depth in a process follows a normal model with mean 18.0 mm and standard deviation 0.40 mm. Pieces are accepted from 17.20 through 18.60 mm. What percentage lies outside these limits? Use the supplied standard normal values.',
      math:String.raw`\Phi(-2.0)=0.02275,\qquad\Phi(1.5)=0.93319`,
      label:'Outside limits', unit:'%', value:8.956, abs:0.009,
      slips:[
        {value:91.044,feedback:'This is the percentage inside the two limits. Take the complement.'},
        {value:13.362,feedback:'This doubles the upper tail. The lower limit is farther from the mean than the upper limit.'},
      ],
      hint:'Standardize the two limits separately. The outside event is the union of two disjoint tails.',
      solution:[
        {text:'Subtract the mean and divide by 0.40 mm at each boundary.',math:String.raw`z_L=(17.20-18.0)/0.40=-2,\quad z_U=(18.60-18.0)/0.40=1.5`},
        {text:'Add lower and upper tail probabilities.',math:String.raw`100P(\text{outside})=100[0.02275+(1-0.93319)]=8.956\%`},
      ],
      check:'The upper tail contributes more because its limit is closer to the mean. For a continuous model including or excluding the exact limit has no effect.',
    }},
    {week:'08',task:discrete({
      kind:'number',
      prompt:'A one-sided upper-tail z test is planned for independent normal cycle durations with known standard deviation 2.40 s. Target a 1.00 s mean increase, a 5% false-alarm probability at the null and power at least 90% at that increase. With the supplied quantiles find the smallest integer sample size.',
      math:String.raw`z_{0.95}=1.645,\qquad z_{0.90}=1.282`,
      label:'Sample size', unit:'count', value:50, abs:0.001,
      slips:[
        {value:49,feedback:'This rounds down the continuous requirement. The target power must be met or exceeded.'},
        {value:16,feedback:'This places the rejection threshold near the target mean, giving only about 50% power. Include the power quantile.'},
      ],
      hint:'Express the same rejection threshold relative to both the null mean and the raised mean. Their separation in standard errors must contain both quantiles.',
      solution:[
        {text:'For a 5% false alarm the threshold sits 1.645 standard errors above the null mean. For 90% power that same threshold must sit at least 1.282 standard errors below the shifted mean.',math:String.raw`\mu_0+1.645\frac{\sigma}{\sqrt n}\le\mu_0+1.00-1.282\frac{\sigma}{\sqrt n}`},
        {text:'The required shift in standard errors is the sum of the two supplied positive quantiles.',math:String.raw`\frac{1.00\sqrt n}{2.40}\ge1.645+1.282=2.927`},
        {text:'Square the positive inequality and round the resulting minimum upward.',math:String.raw`n\ge(2.927\cdot2.40)^2=49.348\quad\Rightarrow\quad n=50`},
      ],
      check:'At n = 49 the standardized shift is about 2.917, below the target. At n = 50 it is about 2.946.',
    },{count:['sample','samples','observation','observations']})},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two digital indicators share the same additive zero offset B on each run. Write their readings as X = x + B + e₁ and Y = y + B + e₂. The independent zero-mean noise terms have standard deviations 3 and 4 μm, independent of B. The true x and y are fixed. What is the standard deviation of X − Y across runs?',
      correct:3,
      options:[
        {text:'7 μm plus twice the standard deviation of B',feedback:'Adding magnitudes would describe a conservative envelope. The common term cancels exactly in a difference.'},
        {text:'1 μm because the two noise standard deviations subtract',feedback:'Independent random noise variances add for a difference. The signed difference of spreads is not its spread.'},
        {text:'Unknown until the distribution of B is specified',feedback:'The two B terms enter with identical coefficients before subtraction. Their values cancel run by run.'},
        {text:'5 μm because only the two independent noise terms remain',feedback:'The common offset cancels and 3² + 4² = 25 μm².'},
      ],
      hint:'Subtract the two observation models symbolically before computing any variance.',
      solution:[
        {text:'Both readings contain exactly the same B.',math:String.raw`X-Y=(x-y)+e_1-e_2`},
        {text:'Independence of the remaining noise terms removes the covariance term. The minus sign squares away.',math:String.raw`\sigma_{X-Y}=\sqrt{3^2+4^2}=5\ \mathrm{\mu m}`},
      ],
      check:'If readings were taken on different runs with different offsets, this cancellation would no longer be guaranteed.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Two independent lines are checked for missed labels. Treat units within each line as independent Bernoulli trials with a common rate for that line. Line A has 18 misses in 150 units and B has 10 in 250. For the large-sample test of equal proportions, use a pooled null proportion and no continuity correction. Find the signed z statistic for A minus B.',
      label:'Pooled z statistic', unit:'', value:.08/Math.sqrt(.07*.93*(1/150+1/250)), abs:0.004,
      slips:[
        {value:-.08/Math.sqrt(.07*.93*(1/150+1/250)),feedback:'The requested difference is A minus B. The first observed proportion is higher.'},
        {value:.08/Math.sqrt(.12*.88/150+.04*.96/250),feedback:'This uses an unpooled standard error. The specified test imposes a common null proportion.'},
      ],
      hint:'Pool the counts and denominators under the equality hypothesis. The numerator remains the observed difference in line proportions.',
      solution:[
        {text:'The sample proportions are 0.12 and 0.04. The pooled null estimate is 28/400 = 0.07.',math:String.raw`\mathrm{SE}_0=\sqrt{0.07(0.93)(1/150+1/250)}`},
        {text:'Under equality both sample proportions estimate one common rate. Their difference has two independent sources of sampling variation. Add the variances even though the point estimates are subtracted.',math:String.raw`\operatorname{Var}_0(\hat p_A-\hat p_B)=\frac{p(1-p)}{n_A}+\frac{p(1-p)}{n_B}`},
        {text:'Divide the signed difference by this standard error.',math:String.raw`z=(0.12-0.04)/\mathrm{SE}_0=3.0359`},
      ],
      check:'The two null expected miss counts are 10.5 and 17.5. Squaring this statistic gives the uncorrected two-by-two Pearson statistic.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A stable process has mean cycle time 40 s and standard deviation 8 s. For a sample mean of 64 independent cycles, assume a normal approximation is adequate. Estimate the percentage of such sample means exceeding 41.5 s. Use Φ(1.50) = 0.9332.',
      label:'Upper-tail percentage', unit:'%', value:6.68, abs:0.008,
      slips:[
        {value:93.32,feedback:'This is the fraction of sample means below the threshold. Take the upper tail.'},
        {value:50,feedback:'The threshold is above the center by 1.5 standard errors. Symmetry gives 50% only at the center.'},
      ],
      hint:'Standardize the threshold using the sampling distribution of a mean. A single cycle has a different spread.',
      solution:[
        {text:'For the mean, the standard error is one second.',math:String.raw`\mathrm{SE}=8/\sqrt{64}=1,\qquad z=(41.5-40)/1=1.50`},
        {text:'Convert the supplied lower-tail probability to the upper tail.',math:String.raw`100P(\bar X>41.5)\approx100(1-0.9332)=6.68\%`},
      ],
      check:'The mean distribution is narrower than the original cycle distribution. Positive autocorrelation would require a different standard error.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A planned comparison records a rare crack indication in 1 of 12 independent pieces from process A and 0 of 12 from B. The binary endpoint, groups and two-sided test were specified before inspection. Which analysis addresses these sparse counts most directly?',
      correct:1,
      options:[
        {text:'Use the ordinary large-sample Pearson approximation because both group totals exceed ten.',feedback:'The expected counts for indications under equality are only one half per group. Group totals alone cannot justify the approximation.'},
        {text:'Use a conditional exact test based on the allocation of the one indication given the margins.',feedback:'The small number of indications makes the conditional distribution easy to enumerate. It avoids an asymptotic tail approximation.'},
        {text:'Discard the indication because the second group has no matching observation.',feedback:'Removing a rare observation changes both the evidence and the prespecified outcome.'},
        {text:'Use a normal test of the two percentages with both variances set to zero.',feedback:'A zero count in one sample does not establish zero underlying event probability or zero sampling uncertainty.'},
      ],
      hint:'Under equal indication probability, condition on the total number observed. Count how many allocations to the two equal-size groups are possible.',
      solution:[
        {text:'If one of the 24 pieces has an indication, the conditional probabilities of finding it in either group are equal.',math:String.raw`P(X_A=1\mid X_A+X_B=1)=\frac{\binom{12}1\binom{12}0}{\binom{24}1}=\frac12`},
        {text:'The two conditional outcomes have equal probability. The ordinary two-sided exact test gives p = 1 and supplies little evidence of a difference.'},
      ],
      check:'One observed event provides little precision about either process. A nonsignificant test with such counts does not establish equivalence.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'A random sample from a normal process is used to estimate the mean output. The population standard deviation is known to be 3.0 N. A two-sided 95% confidence interval must have total width no greater than 1.40 N. Use z = 1.96 and independent sampling. What is the smallest integer sample size?',
      label:'Sample size', unit:'count', value:71, abs:0.001,
      slips:[
        {value:18,feedback:'This treats 1.40 N as the half-width. The specified full interval spans twice the margin.'},
        {value:70,feedback:'Rounding down makes the interval slightly too wide. Use the next whole number.'},
      ],
      hint:'The distance from the mean estimate to one endpoint is half the desired width. Set the standard normal margin to that amount.',
      solution:[
        {text:'The full width is twice the margin.',math:String.raw`2(1.96)(3.0)/\sqrt n\le1.40`},
        {text:'Isolate n and round upward.',math:String.raw`n\ge(1.96\cdot3.0/0.70)^2=70.56\quad\Rightarrow\quad n=71`},
      ],
      check:'At 71 observations the width is about 1.396 N. A known population spread is what allows this deterministic width calculation.',
    },{count:['sample','samples','observation','observations']})},
    {week:'12',task:{
      kind:'number',
      prompt:'Two nested ordinary least-squares regressions are fit to the same 30 independent observations. The reduced model has 3 coefficients and residual sum of squares 86. The full model has 5 coefficients and residual sum of squares 50. Both counts include the intercept. Assume full rank and independent normal errors of common variance. Find the partial F statistic for adding the two terms.',
      label:'Partial F statistic', unit:'', value:9, abs:0.012,
      slips:[
        {value:18,feedback:'That is the reduction in residual sum of squares per added term. Divide by the full model residual mean square.'},
        {value:10.8,feedback:'The full model has 25 residual degrees of freedom. Using 30 would ignore its fitted coefficients.'},
      ],
      hint:'The reduction in error sum is compared with the residual variation left in the full model. Use a distinct degrees-of-freedom count for each.',
      solution:[
        {text:'Two additional coefficients explain 36 units of squared error.',math:String.raw`MS_{\rm added}=(86-50)/(5-3)=18`},
        {text:'The full-model residual mean square is based on 30 − 5 degrees of freedom.',math:String.raw`F=\frac{18}{50/25}=9`},
      ],
      check:'The reference degrees of freedom under the joint null are 2 and 25. The statistic examines the terms together at fixed values of the retained predictors.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A balanced one-way random-effects study samples ten material lots and measures four independent specimens per lot. For length responses in mm, the between-lot mean square is 0.82 mm² and the within-lot mean square is 0.10 mm². Use the ordinary moment estimators under a common within-lot variance. Find the estimated standard deviation of the lot effect.',
      label:'Lot standard deviation', unit:'mm', value:Math.sqrt(.18), abs:0.0006,
      slips:[
        {value:0.18,feedback:'That is the variance component. The requested answer is its square root.'},
        {value:Math.sqrt(.72),feedback:'The difference in mean squares estimates four times the lot variance. Divide by specimens per lot first.'},
      ],
      hint:'The between-lot mean square contains both within-lot variation and the multiplied lot component. The multiplier is the number of specimens per lot.',
      solution:[
        {text:'The mean of four specimens retains the whole shared lot effect. Independent specimen scatter contributes only one quarter of its variance. The between-lot mean square rescales the variance of those means by four.',math:String.raw`E[MS_B]=4(\sigma_{\rm lot}^2+\sigma_w^2/4),\quad E[MS_W]=\sigma_w^2`},
        {text:'Subtract the within-lot estimate and divide by the replication count.',math:String.raw`\hat\sigma^2_{\rm lot}=(0.82-0.10)/4=0.18\ \mathrm{mm^2}`},
        {text:'Return to the original length scale.',math:String.raw`\hat\sigma_{\rm lot}=\sqrt{0.18}=0.42426\ \mathrm{mm}`},
      ],
      check:'The implied variance for one randomly selected specimen is 0.18 + 0.10 = 0.28 mm². Repeated samples from one lot share its lot effect.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A balanced replicated two-factor experiment records the mean response shown. Entries are in seconds. Rows are low and high clamp preload A, columns are low and high advance rate B. Smaller time is preferred. What pattern should guide a confirmation run?',
      math:String.raw`\begin{array}{c|cc}&B_-&B_+\\\hline A_-&13&8\\A_+&9&12\end{array}`,
      correct:2,
      options:[
        {text:'Increasing A saves 4 s at either level of B.',feedback:'That reads only the low-B column. At high B the time increases from 8 to 12.'},
        {text:'A has no role because its two marginal means equal 10.5 s.',feedback:'Equal marginal means can hide opposite effects in the two columns.'},
        {text:'Raising A saves 4 s at low B and adds 4 s at high B.',feedback:'The direction reverses between columns. The lowest mean is 8 s at low A and high B. Confirm that combination in new trials.'},
        {text:'Raise both factors because that setting has the highest combined factor level.',feedback:'The high-high mean is 12 s, above the best observed 8 s. Factor levels are not themselves performance measures.'},
      ],
      hint:'Compute the high-minus-low A effect within each B setting before averaging across B.',
      solution:[
        {text:'The two simple effects are equal in size with opposite signs.',math:String.raw`\Delta_{A|B-}=9-13=-4,\qquad \Delta_{A|B+}=12-8=+4\quad(\mathrm s)`},
        {text:'Their average is zero while their difference is large. The observed low-A, high-B setting deserves confirmation with independent runs against the relevant baseline.'},
      ],
      check:'No standard errors are provided, so the observed ranking is provisional. Confirmation should preserve the original operating range and test other required responses too.',
    }},
  ],
} satisfies Assessment
