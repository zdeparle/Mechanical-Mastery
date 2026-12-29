import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Probability and engineering statistics · Midterm B', minutes:100,
  description:'Distinguish conditional probabilities from population shares and repeat readings from independent units. Treat all stated distributions and instrument models as assumptions for these exercises.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Three torque transducers measure the same reference shaft ten times each at a fixed true torque. Only transducer A has a mean reading consistently above the reference. All three have closely matched small within-instrument scatter. Which statement best describes the evidence?',
      correct:3,
      options:[
        {text:'The similar spreads show equally accurate means at this torque.',feedback:'Repeatability alone does not control offset. A tightly repeated reading can remain biased.'},
        {text:'The readings represent thirty independent production instruments.',feedback:'Repeated use of one device supplies repeated readings from that device, not new independent devices.'},
        {text:'More repeats on transducer A will average away its offset.',feedback:'Averaging independent zero-mean noise reduces random scatter. A persistent additive shift remains.'},
        {text:'The tight spread on A is consistent with a bias at this torque.',feedback:'A stable displacement of the center can coexist with low scatter. Additional references would test whether the offset changes across the range.'},
      ],
      hint:'Separate the mean error from the variation around that mean. Identify the object being sampled independently.',
      solution:[
        {text:'For a reference torque T, model repeated readings as reference plus a device offset and a zero-mean random term.',math:String.raw`Y_{ij}=T+b_i+\epsilon_{ij}`},
        {text:'The within-device spread estimates repeatability. The difference between the device mean and T estimates its bias at this point, subject to reference uncertainty and sample error.'},
      ],
      check:'A second reference at another torque could distinguish a constant shift from a gain error. One reference level cannot identify both.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A vibration detector monitors equal-duration records. Exactly 4% of records contain a known test excitation. Conditional detection probability is 0.95 for excited records and 0.06 for unexcited records. A record selected randomly from all flagged records is reviewed. What percentage of these flagged records contain the excitation?',
      label:'Excitation among flags', unit:'%', value:100*.04*.95/(.04*.95+.96*.06), abs:0.04,
      slips:[
        {value:95,feedback:'This is the detection probability among excited records. The conditioning event is reversed.'},
        {value:100*.95/(.95+.06),feedback:'That would give both excitation states equal prior weight. The supplied prevalence is 4%.'},
      ],
      hint:'Imagine a large batch of records. Count true flags and false flags on the same total-record basis.',
      solution:[
        {text:'Among 10,000 records the model expects 400 excited and 9600 unexcited records.',math:String.raw`N_{\rm true}=400(0.95)=380,\qquad N_{\rm false}=9600(0.06)=576`},
        {text:'Conditioning on a flag changes the group being sampled. Even with only 6% of unexcited records flagged, that larger pool supplies more flags than the excited group.',math:String.raw`P(F)=P(F\mid E)P(E)+P(F\mid E^c)P(E^c)`},
        {text:'Only the flagged population appears in the denominator.',math:'P(E\\mid F)=\\frac{380}{380+576}\\approx39.749\\%'},
      ],
      check:'False flags outnumber true flags despite the high detection rate. The large unexcited population explains that outcome.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Independent modules in a test stand each have a 0.15 chance of needing replacement during the test. A tray holds two replacement modules for a set of six installed modules. Each installed module can require at most one replacement and no replacement itself fails. Find the expected number of unmet replacement requests per test, counting zero when the tray suffices.',
      label:'Expected unmet count per test', unit:'requests/test', value:6*.15-2+2*.85**6+6*.15*.85**5, abs:0.00006,
      slips:[
        {value:0.9,feedback:'This is expected total demand before using the two replacements.'},
        {value:1-.85**6-6*.15*.85**5-15*.15**2*.85**4,feedback:'This is the chance of any shortage. A test can have more than one unmet request.'},
      ],
      hint:'Let demand be binomial. Weight each possible demand greater than two by the number left after using the tray.',
      solution:[
        {text:'For X requests, shortage is the positive part of X − 2. Its probability-weighted count is the desired mean.',math:String.raw`E[(X-2)_+]=\sum_{k=3}^{6}(k-2)\binom6k(0.15)^k(0.85)^{6-k}`},
        {text:'Three requests leave one unfilled. Four leave two, so those tests contribute twice their probability to the average shortage. A stockout probability would count both events just once.',math:String.raw`E[S]=P(X=3)+2P(X=4)+3P(X=5)+4P(X=6)`},
        {text:'Equivalently start from E[X] − 2 and remove negative contributions from X = 0 and X = 1.',math:String.raw`0.9-2+2(0.85)^6+6(0.15)(0.85)^5=0.0536338`},
      ],
      check:'Shortages of at least one occur less often than this expected count because some shortages require multiple units. The number is an average across tests.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An instrument has remained within tolerance through age 250 h. Its first drift time T has the survival law given below, with t in hours. What percentage of the instruments still within tolerance at 250 h will first drift during the later interval from 400 to 500 h? The interval from 250 to 400 h is outside the count of interest.',
      math:'S(t)=\\Pr(T>t)=e^{-(t/500)^2},\\qquad t\\ge0',
      label:'Conditional drift probability', unit:'%', value:20.469032175714993, abs:0.03,
      slips:[
        {value:15.94129828716062, feedback:'This uses the original population as the denominator. Eligibility here is established at 250 h.'},
        {value:30.232367392896887, feedback:'That conditional percentage uses instruments still in tolerance at 400 h. The given observation ends earlier.'},
        {value:52.763344725898534, feedback:'This counts every drift after 250 h and through 500 h, including those before 400 h.'},
      ],
      hint:'Express the later event as a difference of two survivor counts. Which count describes the population from which the instrument came?',
      solution:[
        {text:'Subtract the fraction surviving to 500 h from the fraction surviving to 400 h.', math:'P(400<T\\le500)=e^{-0.64}-e^{-1}'},
        {text:'Every instrument in that difference survived to 250 h. Divide by the fraction eligible at that age.', math:'100\\frac{S(400)-S(500)}{S(250)}=100(e^{-0.39}-e^{-0.75})\\approx20.469'},
      ],
      check:'Conditioning instead at 400 h gives a larger fraction. Multiplying it by S(400)/S(250) recovers the result.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A fixture offset X is uniform on [1, 3] mm. Two dimensionless error indicators are computed from the numerical value x in millimeters. Y = (x − 2)² and Z = x². Which pair gives the signs of Cov(X, Y) and Cov(X, Z), respectively?',
      options:[
        {text:'Positive and positive', feedback:'Y falls and then rises about the mean. Its contributions to covariance from equal distances on opposite sides cancel.'},
        {text:'Zero and positive', feedback:'Writing x = 2 + u gives Y = u². In Z there is also a linear term 4u that contributes a positive covariance.'},
        {text:'Zero and zero', feedback:'Squaring the raw coordinate preserves a term linear in the centered offset. The symmetry of x − 2 only removes the odd central moments.'},
        {text:'Negative and positive', feedback:'Y decreases up to x = 2 but increases above it. The equally weighted halves offset each other.'},
      ],
      correct:1,
      hint:'Center the offset at two before expanding the indicators. Use symmetry on the centered interval.',
      solution:[
        {text:'Write U = X − 2 in numerical millimeters. Its mean and third moment vanish.', math:'\\operatorname{Cov}(X,Y)=E[U^3]=0'},
        {text:'The extra linear term in Z contributes four times the variance of U.', math:'\\operatorname{Cov}(X,Z)=E[U(4+4U+U^2)]=4E[U^2]=4/3'},
      ],
      check:'The observed X still determines Y. Zero covariance in the first pair does not establish independence.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A test averages 30 readings in six independent runs of five readings each. Every reading has marginal standard deviation 3.0 N, and any two distinct readings within the same run have correlation 0.40. Find the standard error of the mean of all 30 readings.',
      label:'Standard error', unit:'N', value:Math.sqrt(.78), abs:0.001,
      slips:[
        {value:0.5477225575051661,feedback:'This assumes all 30 readings are independent. Within-run covariance increases the variance.'},
        {value:1.2247448713915892,feedback:'This treats all five readings within a run as perfectly correlated. Their correlation is 0.40.'},
      ],
      hint:'Compute the variance of a five-reading run mean. Then average six independent run means.',
      solution:[
        {text:'Within a run the five variances and twenty ordered covariances contribute.',math:String.raw`\operatorname{Var}(\bar X_{\rm run})=\frac{3^2}{5}[1+(5-1)(0.40)]=4.68\ \mathrm{N^2}`},
        {text:'Equal run sizes make the overall mean the average of six independent run means.',math:String.raw`\operatorname{SE}(\bar X)=\sqrt{4.68/6}=0.88318\ \mathrm N`},
      ],
      check:'The error lies between the values for 30 independent readings and six perfectly internally correlated runs. Adding independent runs would target the remaining between-run uncertainty.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Ten independent deflection readings from one normal population give sample standard deviation 0.18 mm, using denominator n − 1. For a two-sided 95% interval on the population standard deviation use the supplied chi-square quantiles for nine degrees of freedom. Find the upper endpoint in millimeters.',
      math:String.raw`\chi^2_{0.025,9}=2.700,\qquad \chi^2_{0.975,9}=19.023`,
      label:'Upper standard deviation', unit:'mm', value:.18*Math.sqrt(9/2.7), abs:0.0005,
      slips:[
        {value:.18*Math.sqrt(9/19.023),feedback:'The larger chi-square quantile gives the lower endpoint after inversion.'},
        {value:.18**2*9/2.7,feedback:'That is the upper endpoint for variance in mm². Take its square root for standard deviation.'},
      ],
      hint:'Use the chi-square distribution of (n − 1)s² divided by the true variance. Inverting the ratio reverses the endpoint order.',
      solution:[
        {text:'The normal-sample pivot has nine degrees of freedom. For fixed observed scatter, increasing the candidate population variance decreases the pivot. That reverses the endpoints when solving for variance.',math:String.raw`2.700\le\frac{9s^2}{\sigma^2}\le19.023`},
        {text:'The upper variance endpoint uses the smaller positive quantile.',math:String.raw`U_{\sigma^2}=9(0.18)^2/2.700=0.108\ \mathrm{mm^2}`},
        {text:'The square root is increasing on this interval.',math:String.raw`U_\sigma=\sqrt{0.108}=0.32863\ \mathrm{mm}`},
      ],
      check:'The upper endpoint exceeds the measured sample spread. The chi-square pivot for variance depends on the normal, independent sampling assumption.',
    }},
    {week:'01',task:{
      kind:'number',unitWords:'v1',
      prompt:'An encoder is checked in four independent readings against a fixed reference. Signed deviations in micrometers are −3, 1, 1 and 5. Estimate repeatability by the usual sample standard deviation about the measured mean, using n − 1.',
      label:'Sample standard deviation', unit:'μm', value:Math.sqrt(32/3), abs:0.004,
      slips:[
        {value:Math.sqrt(8),feedback:'This divides the centered sum of squares by n. Use n − 1 for the requested sample estimate.'},
        {value:3,feedback:'This is the root mean square about zero. Remove the mean offset to estimate repeatability.'},
      ],
      hint:'Estimate the mean error first. Subtracting it removes the common offset before computing spread.',
      solution:[
        {text:'The mean deviation is 1 μm. The centered values are −4, 0, 0 and 4 μm.',math:String.raw`\sum_i(x_i-\bar x)^2=16+0+0+16=32\ \mathrm{\mu m^2}`},
        {text:'Divide by three degrees of freedom and take the square root.',math:String.raw`s=\sqrt{32/3}=3.2660\ \mathrm{\mu m}`},
      ],
      check:'Adding a common offset to all readings would change the root mean square about zero but would leave this repeatability estimate unchanged.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A detector examines independent units with a constant probability p of a rare surface mark, where 0 < p < 1. A run stops immediately on finding the first mark. The variable of interest is the number of units inspected, including the marked unit. Which model applies?',
      correct:0,
      options:[
        {text:'Geometric on 1, 2, 3, … with mean 1/p',feedback:'The first k − 1 units must be clean and the kth must have the mark.'},
        {text:'Binomial with a fixed number of trials and mean np',feedback:'The number of inspected units is random because the run ends at the first detection.'},
        {text:'Poisson with mean p per completed run',feedback:'The outcome is the trial index of a first event. It is neither an event count over fixed exposure nor supported at zero.'},
        {text:'Geometric on 0, 1, 2, … with mean (1 − p)/p',feedback:'This counts clean units before the first mark. The question also counts the marked unit.'},
      ],
      hint:'Check the smallest possible reported value. A mark on the first unit gives one inspection.',
      solution:[
        {text:'A first detection on inspection k requires k − 1 preceding misses.',math:String.raw`P(T=k)=(1-p)^{k-1}p,\qquad k=1,2,\ldots`},
        {text:'Sum the tail probabilities to obtain the mean waiting count.',math:String.raw`E[T]=\sum_{k=0}^{\infty}(1-p)^k=1/p`},
      ],
      check:'As p approaches one, the expected inspection count approaches one. Counting only the preceding clean units would instead approach zero.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A laser spot has transverse position y = L sin θ. Nominal values are L = 2.00 m and θ = 30°. Their small errors are uncorrelated with standard deviations 0.0040 m and 0.0020 rad respectively. Use first-order propagation to estimate the standard deviation of y in millimeters.',
      label:'Position uncertainty', unit:'mm', value:4, abs:0.005,
      slips:[
        {value:2+2*Math.sqrt(3),feedback:'This adds the two standard deviation contributions directly. Their errors are uncorrelated, so add variances.'},
        {value:2*Math.sqrt(3),feedback:'This includes angular uncertainty alone. The length also varies.'},
      ],
      hint:'Use the derivatives with respect to length and angle. The angular standard deviation is already in radians.',
      solution:[
        {text:'Keep first-order terms in the two perturbations. The angle derivative assumes radians. The covariance term vanishes because the two errors are uncorrelated.',math:String.raw`\delta y\approx\sin\theta\,\delta L+L\cos\theta\,\delta\theta`},
        {text:'The length contribution is 0.5(0.0040) m. The angular contribution is 2 cos(30°)(0.0020) m.',math:String.raw`\operatorname{Var}(y)\approx(\sin\theta\,\sigma_L)^2+(L\cos\theta\,\sigma_\theta)^2`},
        {text:'Express the two contributions in millimeters before combining them.',math:String.raw`\sigma_y\approx\sqrt{2^2+(2\sqrt3)^2}=4.00\ \mathrm{mm}`},
      ],
      check:'The estimate exceeds either individual contribution but is below their direct sum. For large angular errors a first-order approximation would require a separate check.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A proposed control limit uses a normal approximation to the number of failed checks in 100 independent trials at a fixed failure probability of 0.002. The limit concerns a rare upper-tail event. What is the strongest approach here?',
      correct:2,
      options:[
        {text:'Use a normal tail since the trial count exceeds 30.',feedback:'The shape depends on the success probability too. The expected count is far below one.'},
        {text:'Use a normal tail with mean 100 and variance 0.002.',feedback:'Those are trial count and probability. They are not the count distribution’s mean and variance.'},
        {text:'Use the binomial tail for n = 100 and p = 0.002.',feedback:'The exact discrete model is available. Its mass is heavily concentrated near zero, where a continuous symmetric approximation can mislead.'},
        {text:'Use a symmetric binomial tail with probability 0.5.',feedback:'Changing the event probability changes the physical model and the tail being estimated.'},
      ],
      hint:'Estimate the expected number of failures and the chance of observing no failures. Compare that shape with a continuous symmetric curve.',
      solution:[
        {text:'The expected count is 0.20, and the mass at zero is large.',math:String.raw`E[X]=100(0.002)=0.20,\quad P(X=0)=0.998^{100}\approx0.819`},
        {text:'An exact binomial sum retains the integer support and skewness. It avoids an approximation at the very tail used for the decision.'},
      ],
      check:'A Poisson approximation may also be informative for a rare event. The exact binomial calculation is practical for the stated size.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A sensor reports an estimate of a fixed position. Its systematic bias is +0.60 mm and its standard deviation about its own mean is 0.80 mm on each independent reading. The reported estimate is the average of four readings, with no bias correction. Find its root mean squared error relative to the true position.',
      label:'Root mean squared error', unit:'mm', value:Math.sqrt(.52), abs:0.001,
      slips:[
        {value:0.4,feedback:'This is the random standard deviation of the average. The fixed bias remains.'},
        {value:0.5,feedback:'This divides the single-reading root mean squared error by two. Averaging does not halve a fixed systematic bias.'},
      ],
      hint:'Separate the unchanged bias from the variance of the average. Add their squared contributions before taking a square root.',
      solution:[
        {text:'Averaging independent noise divides its variance by four. The systematic term is unchanged.',math:String.raw`\operatorname{MSE}(\bar X)=0.60^2+\frac{0.80^2}{4}=0.52\ \mathrm{mm^2}`},
        {text:'Take the square root to return to the position scale.',math:String.raw`\operatorname{RMSE}=\sqrt{0.52}=0.72111\ \mathrm{mm}`},
      ],
      check:'With indefinitely many independent readings the root mean squared error would approach 0.60 mm. A separate bias estimate or calibration is needed to lower that floor.',
    }},
  ],
} satisfies Assessment
