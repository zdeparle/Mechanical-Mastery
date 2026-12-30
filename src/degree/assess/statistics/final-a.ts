import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Probability and engineering statistics · Final A', minutes:160,
  description:'Check the experimental unit and independence assumptions before interpreting a test or interval. Report signed differences in the order given. All required critical values are supplied.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A new bearing process aims to reduce mean running torque. Before testing, a one-sided lower-tail z test is specified at 5% size against a baseline mean of 18 N·m. Take independent normal observations with known standard deviation 5 N·m and n = 25. What is the power in percent when the true mean is 16 N·m? Use the supplied normal values.',
      math:String.raw`z_{0.95}=1.645,\qquad \Phi(0.355)=0.6387,\quad \Phi(2.00)=0.9772`,
      label:'Power', unit:'%', value:63.87, abs:0.08,
      slips:[
        {value:36.13,feedback:'This is the probability of not rejecting at the stated alternative. Power is the rejection probability there.'},
        {value:97.72,feedback:'This uses the baseline itself as the rejection threshold. Include the chosen false-alarm rate.'},
      ],
      hint:'Compute the critical sample mean under the baseline. Then standardize that same threshold under the lower true mean.',
      solution:[
        {text:'The sample mean has standard deviation 5/√25 = 1 N·m. Reject below the preplanned lower-tail threshold.',math:String.raw`c=18-1.645(1)=16.355\ \mathrm{N\,m}`},
        {text:'Under the true mean 16, that threshold is 0.355 standard errors above the center.',math:'P_{16}(\\bar X<c)=\\Phi(0.355)\\approx0.6387=63.87\\%'},
      ],
      check:'The threshold is below the baseline and above the proposed alternative. This gives 5% false alarms at baseline and greater than 50% detection at the alternative.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Each of 18 independently sampled motors runs both controllers A and B in random order with a complete reset. Each setting yields several speed error readings. The repeat counts vary across motors and settings. The target gives each motor equal weight in the mean change from A to B. Which calculation estimates that change and uses the intended units of replication for uncertainty?',
      correct:0,
      options:[
        {text:'Average each setting within each motor. Use the 18 paired differences and their spread.',feedback:'This gives every motor weight 1/18 and preserves its role as its own control.'},
        {text:'Pool readings by controller. Use the difference between pooled means and the spread of individual readings.',feedback:'The repeat counts would set the weights. Repeated readings from one motor also share its characteristics.'},
        {text:'Average each setting within each motor. Use two independent samples of 18 setting means.',feedback:'This gives the same point estimate but discards the within-motor pairing in the uncertainty calculation.'},
        {text:'Calculate one difference per motor. Weight it by the motor’s total number of readings.',feedback:'A motor with more records would count more, contrary to the specified target.'},
      ],
      hint:'Imagine duplicating all records from one motor. Should that change the estimated mean or the number of independent motors?',
      solution:[
        {text:'First represent each controller by its own mean on the same motor. Subtract A from B within that motor.',math:String.raw`d_i=\bar y_{iB}-\bar y_{iA}`},
        {text:'Average the independent motor contrasts. Estimate the standard error from their sample spread.',math:String.raw`\bar d=\frac1{18}\sum_{i=1}^{18}d_i,\qquad \widehat{\mathrm{SE}}(\bar d)=\frac{s_d}{\sqrt{18}}`},
      ],
      check:'A constant offset shared by the two settings on a motor cancels in its difference. An analysis treating the settings as independent loses that cancellation in its standard error.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'Line A produces parts with mean mass 2.10 kg and line B produces parts with an unknown mean. Treat both line means as constant. In April, 60% of the parts came from A and the combined mean was 2.34 kg. In May, only 25% came from A. No other lines supplied parts. What combined mean mass should the May records show?',
      label:'May production mean', unit:'kg', value:2.55, abs:0.003,
      slips:[
        {value:2.34, feedback:'The recorded average applies to April’s mix. May gives greater weight to the heavier line.'},
        {value:2.7, feedback:'This is the implied mean for B alone. A still supplies a quarter of the parts.'},
        {value:2.25, feedback:'This would apply with three quarters of production from the lighter line A.'},
      ],
      hint:'Use the April balance to estimate the unknown line mean before making the May prediction.',
      solution:[
        {text:'Represent 100 April parts by their total mass. Sixty from A account for 126 kg.', math:'\\bar m_B=\\frac{234-60(2.10)}{40}=2.70\\ \\mathrm{kg}'},
        {text:'Reweight by May’s production fractions.', math:'\\bar m_{\\rm May}=0.25(2.10)+0.75(2.70)=2.55\\ \\mathrm{kg}'},
      ],
      check:'Replacing 35% of production with parts heavier by 0.60 kg adds 0.21 kg to April’s mean.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'An independent sample of 120 machined housings from method A contains 24 with chatter marks. Of 80 independent housings from method B, 6 have marks. Compute the Pearson chi-square statistic for equal mark proportions from the full two-by-two table. Use no continuity correction.',
      label:'Pearson statistic', unit:'', value:100/17, abs:0.008,
      slips:[
        {value:5,feedback:'This adds the two marked-cell contributions only. The unmarked cells also contribute.'},
        {value:Math.sqrt(100/17),feedback:'This is the magnitude of the corresponding pooled z statistic. The Pearson statistic is its square here.'},
      ],
      hint:'Use the combined marked proportion to obtain expected counts within each method. Include marked and unmarked cells.',
      solution:[
        {text:'Use one pooled mark rate under the null, retaining the number inspected by each method. The unmarked count fills the remainder of each row.',math:String.raw`E_{ij}=\frac{(\text{row total})_i(\text{column total})_j}{200}`},
        {text:'The overall proportion marked is 30/200. Expected counts under equal proportions are (18, 102) and (12, 68).',math:String.raw`O=\begin{bmatrix}24&96\\6&74\end{bmatrix},\qquad E=\begin{bmatrix}18&102\\12&68\end{bmatrix}`},
        {text:'Every squared deviation is 36. Divide by the respective expected counts and sum.',math:String.raw`X^2=36\left(\frac1{18}+\frac1{102}+\frac1{12}+\frac1{68}\right)=5.88235`},
      ],
      check:'The smallest expected count is 12. The table has one degree of freedom because fitting the common proportion leaves one independent contrast.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A fitted straight-line displacement model with intercept uses 12 independent observations with normal errors of constant variance. At x₀ = 8, the fitted value is 21.0 mm. The predictor mean is 5 and Sxx = 90. Residual standard error is 0.60 mm. Use t = 2.228 for a two-sided 95% interval. Find the upper prediction endpoint for one new independent reading at x₀.',
      label:'Upper prediction endpoint', unit:'mm', value:21+2.228*.60*Math.sqrt(1+1/12+9/90), abs:0.005,
      slips:[
        {value:21+2.228*.60*Math.sqrt(1/12+9/90),feedback:'This gives the upper confidence endpoint for the fitted mean. One new observation adds its own residual variance.'},
        {value:21+2.228*.60,feedback:'This ignores uncertainty in the fitted mean. The new response and the fitted line both contribute.'},
      ],
      hint:'Compute the leverage at the requested input. A prediction interval for an individual observation adds one to that leverage inside the variance factor.',
      solution:[
        {text:'The fitted-mean variance factor depends on both the sample size and distance from the design center.',math:String.raw`h_0=1/12+(8-5)^2/90=0.183333`},
        {text:'A new observation can miss the fitted line for two independent reasons. The estimated line can miss the true mean, and that individual reading adds fresh random error.',math:String.raw`\operatorname{Var}(Y_{\rm new}-\hat y_0)=\sigma^2+\sigma^2h_0`},
        {text:'For a new reading combine residual and fitted-mean uncertainty.',math:String.raw`U=21+2.228(0.60)\sqrt{1+0.183333}=22.4542\ \mathrm{mm}`},
      ],
      check:'The upper prediction endpoint is farther from the fit than the upper mean-response endpoint. The stated model assumes the new reading follows the same error distribution.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A shop’s work orders are either routine or urgent. Within either group, requests for balancing and requests for inspection occur independently. Both requests are more likely on urgent orders, and each group has positive probability. What follows about the requests across all orders?',
      correct:1,
      options:[
        {text:'The requests remain independent when orders are pooled.',feedback:'The two conditional rates move together across order types. Mixing the groups can induce association.'},
        {text:'The pooled requests show a positive association.',feedback:'For two groups the marginal covariance equals the product of the two positive rate shifts times the product of group shares.'},
        {text:'The pooled requests become mutually exclusive.',feedback:'The urgent class has positive rates for both and independence within class, so it contributes jointly positive probability.'},
        {text:'The pooled requests show a negative association.',feedback:'The number of types does not set the sign. The conditional rate changes point in the same direction.'},
      ],
      hint:'Let the urgent share be p and denote the two increases in request probability by positive differences. Expand the joint probability as a mixture.',
      solution:[
        {text:'Within each group the joint probability is the product of that group’s two rates. Average these products over order type.',math:String.raw`P(BI)=(1-p)b_0i_0+p b_1i_1`},
        {text:'Subtract the product of the two averaged rates. The result is positive under the stated inequalities.',math:String.raw`P(BI)-P(B)P(I)=p(1-p)(b_1-b_0)(i_1-i_0)>0`},
      ],
      check:'If either conditional rate did not vary by group, the induced term would vanish. A shared order class can explain association without one request causing the other.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A test rig uses dimensionless controls u and z. A linear model for a dimensionless response y includes an intercept, a coded setting x = 2(u − 3) and the second control z. The sample cross-products below are centered. Find the fitted slope with respect to the physical setting u at fixed z.',
      math:String.raw`S_{xx}=10,\quad S_{zz}=5,\quad S_{xz}=4,\qquad S_{xy}=25,\quad S_{zy}=7`,
      label:'Slope per unit of u', unit:'', value:2*(5*25-4*7)/(10*5-4**2), abs:0.003,
      slips:[
        {value:97/34,feedback:'This is the slope per coded x unit. A unit increase in u changes x by two units.'},
        {value:5,feedback:'An x-only fit followed by conversion to u gives 5. The two controls vary together, so include the x,z cross-product when holding z fixed.'},
      ],
      hint:'Solve for the two partial slopes using the centered predictors. Then translate one unit of u into an increment of x.',
      solution:[
        {text:'Centering removes the intercept from the two slope equations but leaves the association between controls.',math:String.raw`10b_x+4b_z=25,\qquad 4b_x+5b_z=7`},
        {text:'Multiply the first equation by five and subtract four times the second to hold the contribution from z out of the result.',math:String.raw`34b_x=125-28=97,\qquad b_x=97/34`},
        {text:'At fixed z, a one-unit increase in u changes x by two. The offset in the coding cancels in the difference.',math:String.raw`\frac{\partial \hat y}{\partial u}=2b_x=\frac{97}{17}\approx5.706`},
      ],
      check:'Recenter in u directly. Its sum of squares is 2.5, its cross-product with z is 2 and its cross-product with y is 12.5. These give the same slope with companion slope −15/17.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A homogeneous Poisson process produces an average of 1.8 interruption events per hour. An evaluation takes 20 min. What percentage of evaluations experience two or more interruptions? Assume constant rate throughout.',
      label:'Two-or-more probability', unit:'%', value:100*(1-1.6*Math.exp(-.6)), abs:0.02,
      slips:[
        {value:100*(1-Math.exp(-.6)),feedback:'This includes all evaluations with one event. Exclude exactly one as well as zero.'},
        {value:100*(1-2.8*Math.exp(-1.8)),feedback:'That applies the hourly event mean to a shorter interval. Scale the mean by duration first.'},
      ],
      hint:'Convert the rate to the mean count on the actual interval. Use the complement of the first two count probabilities.',
      solution:[
        {text:'Twenty minutes is one third of an hour. The event count has Poisson mean 0.60.',math:String.raw`\lambda t=1.8(20/60)=0.60`},
        {text:'Subtract probabilities of zero and exactly one from one.',math:'P(N\\ge2)=1-(1+0.6)e^{-0.6}\\approx12.1901\\%'},
      ],
      check:'The chance of one or more interruptions is about 45.1%, larger than the requested chance of at least two. No independence between overlapping evaluation windows is needed for this marginal probability.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A strength reading is the sum of a constant and three independent random effects. A supplier shift has variance 9 MPa², a batch shift within supplier has variance 4 MPa² and a part deviation has variance 1 MPa². Each distinct supplier, batch and part gets its own independent draw at the corresponding level. What are the covariances for two distinct parts from one batch and for two parts from different batches of one supplier, respectively?',
      correct:3,
      options:[
        {text:'14 MPa² and 13 MPa²',feedback:'Each part has total variance 14. Its own deviation does not appear in another part, and different batches have separate shifts.'},
        {text:'4 MPa² and 0 MPa²',feedback:'These would be the covariances after removing the supplier contribution. The raw readings share the same supplier shift.'},
        {text:'9 MPa² and 9 MPa²',feedback:'The supplier contribution is present in both. Parts from the same batch also share its shift.'},
        {text:'13 MPa² and 9 MPa²',feedback:'A common batch shares two effects. Moving to another batch of the same supplier leaves only the supplier contribution in common.'},
      ],
      hint:'Write the two readings side by side. A random term contributes its variance to the covariance only when the same draw enters both readings.',
      solution:[
        {text:'For two parts from batch j of supplier i, the supplier and batch terms repeat. Independent part deviations contribute no cross-covariance.',math:String.raw`Y_{ijk}=\mu+S_i+B_{ij}+E_{ijk},\qquad \operatorname{Cov}(Y_{ij1},Y_{ij2})=9+4=13\ \mathrm{MPa}^2`},
        {text:'Across two batches of the same supplier the batch draws differ. Only the supplier shift repeats.',math:String.raw`\operatorname{Cov}(Y_{i11},Y_{i21})=9\ \mathrm{MPa}^2`},
      ],
      check:'Subtract two parts in one batch. Only the two part deviations survive. Their combined variance is 2 MPa², also equal to 14 + 14 − 2(13).',
    }},
    {week:'14',task:{
      kind:'number',unitWords:'v1',
      prompt:'A balanced two-level factorial experiment varies coolant flow A and fixture stiffness B. Mean deflections in micrometers are given as rows A low, high and columns B low, high. Compute the signed AB interaction effect defined as half the difference between the effect of raising A at high B and the effect of raising A at low B.',
      math:String.raw`\begin{array}{c|cc}&B_-&B_+\\\hline A_-&24&18\\ A_+&16&20\end{array}`,
      label:'Interaction effect', unit:'μm', value:5, abs:0.008,
      slips:[
        {value:10,feedback:'This is the full difference of the two simple effects. The definition uses one half.'},
        {value:-3,feedback:'This is the average effect of increasing A over both B levels. The interaction concerns how that effect changes.'},
      ],
      hint:'Compute the high-minus-low A difference separately in each column. Preserve the stated order when subtracting the two differences.',
      solution:[
        {text:'At high B, raising A increases deflection by 2 μm. At low B it reduces deflection by 8 μm.',math:String.raw`\Delta_{A|B+}=20-18=2,\qquad\Delta_{A|B-}=16-24=-8`},
        {text:'Use half of the high-B difference less the low-B difference.',math:String.raw`E_{AB}=[2-(-8)]/2=5\ \mathrm{\mu m}`},
      ],
      check:'The sign reversal means the main effect alone hides a practical distinction between fixture conditions. Replication is needed to assess precision.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Across repeated traverses the constant travel speed V is uniformly distributed from 2 to 5 m/s. A traverse covers 12 m, so its duration is 12/V. Find the expected duration.',
      label:'Mean duration', unit:'s', value:4*Math.log(5/2), abs:0.004,
      slips:[
        {value:12/3.5,feedback:'This takes the reciprocal of the mean speed. The mean of 1/V requires averaging at each speed.'},
        {value:4.2,feedback:'This averages the endpoint times. Uniform speed does not imply uniform time.'},
      ],
      hint:'Integrate duration over the uniform speed density. A reciprocal in the integrand produces a logarithm.',
      solution:[
        {text:'The speed density is 1/3 on its three-unit interval.',math:String.raw`E[T]=\int_2^5\frac{12}{v}\frac{dv}{3}`},
        {text:'The logarithm uses a ratio of speeds in the same units.',math:String.raw`E[T]=4\ln(5/2)=3.66516\ \mathrm s`},
      ],
      check:'Durations lie from 2.4 to 6.0 s. The reciprocal is convex, so averaging durations gives a larger result than evaluating duration at the mean speed.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A two-sided test of zero mean shift yields p = 0.18 at a preplanned 5% significance level. The matching 95% confidence interval is −0.6 to +3.0 mm. Shifts beyond ±1.0 mm matter for the assembly. Which report is justified?',
      correct:2,
      options:[
        {text:'The p-value assigns an 18% probability to zero shift.',feedback:'A p-value is computed assuming the null. It is not a posterior probability of the null hypothesis.'},
        {text:'The interval includes zero and establishes equivalence within ±1.0 mm.',feedback:'The interval also contains shifts larger than the positive practical limit. Equivalence needs evidence within the chosen bounds.'},
        {text:'The interval includes both zero and shifts above +1.0 mm.',feedback:'Zero lies in the interval and the upper end exceeds 1.0 mm. Both statements can hold together.'},
        {text:'The upper endpoint establishes a shift above 1.0 mm.',feedback:'The interval also includes zero and smaller positive shifts. It cannot establish that the threshold was crossed.'},
      ],
      hint:'Check the interval against the point null and then against both edges of the practical tolerance.',
      solution:[
        {text:'The p-value exceeds the prespecified significance threshold, in agreement with zero lying inside the confidence interval.',math:String.raw`0.18>0.05,\quad 0\in[-0.6,3.0]`},
        {text:'Values greater than +1.0 mm are also inside the interval. The test leaves a practically consequential increase unresolved.'},
      ],
      check:'A larger trial with preplanned equivalence margins would address the engineering decision more directly. Failure to reject a point null cannot certify a tolerance.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two load cells have centered errors X and Y measured in N. Their standard deviations are 6 N and 8 N. Simultaneous data show that X + Y has standard deviation 10.8 N. Assuming these moments are exact, infer the correlation of X and Y.',
      label:'Correlation', unit:'', value:(10.8**2-100)/96, abs:0.00025,
      slips:[
        {value:0.3466666667,feedback:'This divides by the product of the spreads alone. The variance of a sum contains twice the covariance.'},
        {value:0,feedback:'Zero correlation would give 10 N for the sum. The measured spread is larger.'},
      ],
      hint:'Expand the variance of X + Y and solve for the coefficient multiplying the product of the standard deviations.',
      solution:[
        {text:'The joint spread determines the covariance term.',math:String.raw`10.8^2=6^2+8^2+2\rho(6)(8)`},
        {text:'Subtract the variance sum and divide by twice the product.',math:String.raw`\rho=(116.64-100)/96=0.173333`},
      ],
      check:'The result lies between −1 and 1. Positive correlation explains why the summed spread slightly exceeds the uncorrelated value.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Nine independent matched pairs of test pieces are compared. Each signed difference is strength under treatment minus strength under the reference. The differences have sample mean +4.2 MPa and sample standard deviation 3.0 MPa. Assume normally distributed differences and use t = 2.306 for a two-sided 95% confidence interval. Find the lower endpoint for the mean difference.',
      label:'Lower endpoint', unit:'MPa', value:1.894, abs:0.003,
      slips:[
        {value:6.506,feedback:'That is the upper endpoint. The lower one subtracts the margin.'},
        {value:4.2-2.306*3/Math.sqrt(18),feedback:'The independent unit is a matched pair. There are nine independent differences.'},
      ],
      hint:'Use the standard deviation of differences as supplied. The denominator is the square root of the number of independent pairs.',
      solution:[
        {text:'There are eight residual degrees of freedom. The standard error is one MPa.',math:String.raw`\mathrm{SE}=\frac{3.0}{\sqrt9}=1.0\ \mathrm{MPa}`},
        {text:'Subtract the two-sided margin from the mean difference.',math:String.raw`L=4.2-2.306(1.0)=1.894\ \mathrm{MPa}`},
      ],
      check:'Both endpoints are above zero, but the interval still contains mean improvements smaller than 2 MPa. A practical minimum needs its own comparison.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'An accelerometer outputs 20,000 readings from a single short record. Neighboring values have strong positive autocorrelation and a slow drift is visible. An analyst quotes the sample standard deviation divided by √20000 as the uncertainty of a long-run process mean. What is the main problem?',
      correct:0,
      options:[
        {text:'The calculation assumes independent readings with a common mean.',feedback:'The covariance of nearby readings can inflate mean uncertainty. Drift also challenges whether this record represents the target mean.'},
        {text:'The record exceeds 1000 readings, making the calculation exact.',feedback:'Large raw sample size does not establish independence or stationarity.'},
        {text:'The calculation should divide the standard deviation by 20 000.',feedback:'For independent readings variance divides by the count. A standard deviation uses its square root. Neither removes positive covariance.'},
        {text:'The record needs sorting before averaging to remove the correlation.',feedback:'A reordering leaves the mean and spread unchanged. Sorting would discard the evidence in time order.'},
      ],
      hint:'Write the variance of a sum including the covariance terms. Then consider what the slow drift says about the sampling period.',
      solution:[
        {text:'A general variance formula retains every pairwise covariance.',math:String.raw`\operatorname{Var}(\bar X)=\frac1{n^2}\left(\sum_i\operatorname{Var}(X_i)+2\sum_{i<j}\operatorname{Cov}(X_i,X_j)\right)`},
        {text:'Positive serial terms can make the independent formula optimistic. A drifting mean also calls for a defensible time window or independent repeat runs over the intended operating range.'},
      ],
      check:'Doubling the sampling rate over the same brief interval need not double information about a long-run process. Independent runs and known exposure are more informative.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'Observed counts in six fixed categories are compared with a smooth multinomial family. One shape parameter is estimated by maximum likelihood from the grouped counts. Assume an identifiable interior parameter, independent observations, adequate expected counts and regular large-sample conditions. How many degrees of freedom apply to the Pearson reference distribution?',
      correct:1,
      options:[
        {text:'Five',feedback:'This would apply to six specified probabilities with no parameters estimated from the observed categories.'},
        {text:'Four',feedback:'The fixed total removes one degree of freedom and fitting one independent shape parameter removes another.'},
        {text:'Six',feedback:'The counts sum to a fixed total. They cannot all vary independently.'},
        {text:'Three',feedback:'Only one model parameter was fitted in addition to the total-count constraint. No second parameter is supplied.'},
      ],
      hint:'Start with the number of category counts and account for the fixed total and each independently fitted parameter.',
      solution:[
        {text:'The fixed total leaves five independent directions for deviations among the six counts.',math:String.raw`k-1=6-1=5`},
        {text:'Fitting one regular shape parameter from those counts consumes one additional direction.',math:String.raw`\nu=k-1-p=6-1-1=4`},
      ],
      check:'If a separate study had fixed the shape parameter before this data collection, the usual fully specified reference would instead have five degrees of freedom.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Twelve independent normally distributed measurements of insulation thickness have sample mean 4.50 mm and sample standard deviation 0.36 mm. A one-sided 95% lower confidence bound for the population mean uses t = 1.796. Compute the lower bound.',
      label:'Lower confidence bound', unit:'mm', value:4.5-1.796*.36/Math.sqrt(12), abs:0.002,
      slips:[
        {value:3.85344,feedback:'This uses the spread of one observation. Estimate uncertainty in a mean from the standard error.'},
        {value:4.5+1.796*.36/Math.sqrt(12),feedback:'That is the upper one-sided bound. A lower confidence bound subtracts the margin.'},
      ],
      hint:'The t multiplier is already specified for the side and confidence level. Use the sample standard error of the mean.',
      solution:[
        {text:'The standard error uses 12 independent observations.',math:String.raw`s/\sqrt n=0.36/\sqrt{12}=0.103923\ \mathrm{mm}`},
        {text:'Subtract the one-sided margin from the observed mean.',math:String.raw`L=4.50-1.796(0.103923)=4.31335\ \mathrm{mm}`},
      ],
      check:'The bound concerns the population mean. It gives no guarantee that every coating exceeds the computed thickness.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A straight-line fit with intercept uses 18 independent observations with constant error variance. The residual sum of squares is 36 mm². The centered predictor sum of squares is 144 s². Estimate the standard error of the fitted slope.',
      label:'Slope standard error', unit:'mm/s', value:0.125, abs:0.0002,
      slips:[
        {value:Math.sqrt(36/18/144),feedback:'Two coefficients were fitted. The residual mean square uses n − 2 degrees of freedom.'},
        {value:1.5,feedback:'This is the residual standard deviation in millimeters. Scale by the spread of predictor values to estimate slope uncertainty.'},
      ],
      hint:'Estimate residual variance with both fitted coefficients accounted for. Divide by the centered predictor sum of squares before taking the square root.',
      solution:[
        {text:'The residual standard deviation uses 16 degrees of freedom.',math:String.raw`s^2=36/(18-2)=2.25\ \mathrm{mm^2}`},
        {text:'The slope variance estimate scales inversely with predictor spread.',math:String.raw`\mathrm{SE}(\hat b)=\sqrt{2.25/144}=0.125\ \mathrm{mm/s}`},
      ],
      check:'Using predictor seconds and response millimeters gives the reported velocity units. A wider predictor span reduces this standard error at fixed residual variance.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A regression team repeatedly compares candidate models on a reserved validation set and selects the one with the lowest validation error. It then advertises that same error as an independent estimate of the selected model’s future performance. What is the most defensible next step?',
      correct:2,
      options:[
        {text:'Use the validation error since coefficient fitting excluded those cases.',feedback:'Model choice also uses outcome data. Repeated comparison makes the chosen model depend on these cases.'},
        {text:'Refit the candidates on the validation cases and compare errors there.',feedback:'Evaluation on cases used for fitting adds another source of optimism.'},
        {text:'Freeze the selected procedure and test it on new representative cases.',feedback:'A separate assessment set protects the performance estimate from the earlier selection decisions.'},
        {text:'Use the training residual mean since the original fit reproduces it.',feedback:'Training residual means can be constrained by the fitting equations and do not measure future predictive accuracy.'},
      ],
      hint:'Trace every decision that used the reserved outcomes, including choices between predictors and transformations.',
      solution:[
        {text:'Even if candidate coefficients were estimated separately, choosing the minimum observed validation error makes its outcome part of the selection.',math:String.raw`j^*=\arg\min_j E_j^{\rm validation}`},
        {text:'The chosen procedure needs an independent evaluation. Lock predictors, transformations, thresholds and scoring before using the new outcomes.'},
      ],
      check:'Repeatedly revising the model after inspecting the new evaluation would turn that set into another selection set. A nested resampling design can separate the two stages.',
    }},
    {week:'14',task:discrete({
      kind:'number',
      prompt:'A balanced 2 × 2 factorial study will use a common response variance of 9 mm² for planning. All runs are independent. Define the main effect of A as mean at A high minus mean at A low, averaging B levels equally. What is the minimum integer number of runs in each of the four cells giving standard error at most 0.80 mm for that effect?',
      label:'Runs per cell', unit:'count', value:15, abs:0.001,
      slips:[
        {value:14,feedback:'At 14 runs per cell the standard error is 3/√14, slightly above 0.80 mm.'},
        {value:60,feedback:'This is the total number of runs across all four cells. The question asks for the count in one cell.'},
      ],
      hint:'With r replicates per cell there are 2r observations at each level of A. Add the two independent mean variances.',
      solution:[
        {text:'Each of four cell means gets weight +½ or −½ in the A contrast. Every cell mean uses r independent runs. Squaring the weights shows how replication controls precision.',math:String.raw`\widehat E_A=\tfrac12(\bar y_{++}+\bar y_{+-}-\bar y_{-+}-\bar y_{--})`},
        {text:'Each level mean has variance 9/(2r). The difference has twice this variance.',math:String.raw`\mathrm{SE}(\widehat E_A)=\sqrt{9/(2r)+9/(2r)}=3/\sqrt r`},
        {text:'Round upward to the smallest integer meeting the requirement.',math:String.raw`r\ge(3/0.80)^2=14.0625\quad\Rightarrow\quad r=15`},
      ],
      check:'With 60 total runs the planned standard error is about 0.775 mm. This precision calculation uses the stipulated variance and does not guarantee a particular power.',
    },{count:['run','runs','runs/cell','runs per cell']})},
  ],
} satisfies Assessment
