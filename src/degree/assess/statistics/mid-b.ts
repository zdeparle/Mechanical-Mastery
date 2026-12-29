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
        {text:'The three small spreads establish equally accurate mean readings.',feedback:'Repeatability alone does not control offset. A tightly repeated reading can remain biased.'},
        {text:'Thirty readings represent thirty independent transducers from production.',feedback:'Repeated use of one device supplies repeated readings from that device, not new independent devices.'},
        {text:'Collecting more readings removes the observed offset on A.',feedback:'Averaging independent zero-mean noise reduces random scatter. A persistent additive shift remains.'},
        {text:'A may combine good repeatability with a systematic offset at this reference point.',feedback:'A stable displacement of the center can coexist with low scatter. Additional references would test whether the offset changes across the range.'},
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
        {text:'Only the flagged population appears in the denominator.',math:String.raw`100P(E\mid F)=100(380)/(380+576)=39.749\%`},
      ],
      check:'False flags outnumber true flags despite the high detection rate. The large unexcited population explains that outcome.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Independent modules in a test stand each have a 0.15 chance of needing replacement during the test. A tray holds two replacement modules for a set of six installed modules. Each installed module can require at most one replacement and no replacement itself fails. Find the expected number of unmet replacement requests per test, counting zero when the tray suffices.',
      label:'Expected unmet count per test', unit:'', value:6*.15-2+2*.85**6+6*.15*.85**5, abs:0.00006,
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
      prompt:'The survival function for a time-to-drift measurement is supplied in hours. An instrument has already remained within tolerance for 200 h. Conditional on that observation, what percentage of comparable instruments drift out of tolerance within the next 100 h?',
      math:String.raw`S(t)=\exp[-(t/400)^2],\qquad t\ge0`,
      label:'Conditional drift probability', unit:'%', value:100*(1-Math.exp(-.3125)), abs:0.03,
      slips:[
        {value:100*(1-Math.exp(-.0625)),feedback:'That treats the instrument as new at the start of the next 100 hours. This survival model is age dependent.'},
        {value:100*Math.exp(-.3125),feedback:'That is the probability of continued survival. Take its complement for drift.'},
      ],
      hint:'The denominator is survival to the already observed age. Condition before taking the probability of drift.',
      solution:[
        {text:'Let T denote time to first drift. Survival to hour 300 already implies survival to hour 200, so the intersection of those two events is simply the later event.',math:String.raw`P(T>300\mid T>200)=\frac{P(T>300,\ T>200)}{P(T>200)}`},
        {text:'The conditional survival ratio removes instruments that had already drifted before hour 200.',math:String.raw`S(300)/S(200)=\exp[-(300^2-200^2)/400^2]=e^{-0.3125}`},
        {text:'Drift during the interval is the complement.',math:String.raw`100(1-e^{-0.3125})=26.8384\%`},
      ],
      check:'A new instrument has a smaller 100-hour drift probability. The hazard for this shape increases with elapsed time.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A scaled position X is uniform on [−1, 1]. A second quantity is Y = X². Which statement describes their relationship?',
      correct:1,
      options:[
        {text:'They are independent because positive and negative positions balance.',feedback:'The magnitude of X completely determines Y. For example Y below 0.25 forces the magnitude of X below 0.5.'},
        {text:'Their covariance is zero even though Y is determined by X.',feedback:'The odd moments vanish by symmetry. Zero covariance does not remove nonlinear dependence.'},
        {text:'Their correlation is exactly one because the relation has no noise.',feedback:'Perfect positive linear correlation requires an increasing affine relation. The square folds the two signs together.'},
        {text:'Their covariance is positive because Y is nonnegative.',feedback:'Covariance uses a centered cross-product. The sign of Y by itself cannot determine it.'},
      ],
      hint:'Use symmetry to compute the first and third moments. Then check what a known value of X implies about Y.',
      solution:[
        {text:'Even density on a symmetric interval makes both odd moments vanish.',math:String.raw`\operatorname{Cov}(X,Y)=E[X^3]-E[X]E[X^2]=0`},
        {text:'Knowledge of X still determines Y exactly. In particular the events Y < 1/4 and |X| < 1/2 coincide and have probability one half.'},
      ],
      check:'If those two events were independent their joint probability would be one quarter. It is actually one half.',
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
      kind:'number',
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
        {text:'Apply a normal approximation above 30 trials.',feedback:'The shape depends on the success probability too. The expected count is far below one.'},
        {text:'Model the count by a normal distribution with mean 100 and variance 0.002.',feedback:'Those are trial count and probability. They are not the count distribution’s mean and variance.'},
        {text:'Compute the binomial tail directly under the stated model.',feedback:'The exact discrete model is available. Its mass is heavily concentrated near zero, where a continuous symmetric approximation can mislead.'},
        {text:'Replace the rare-event probability by 0.5 to obtain a symmetric reference count.',feedback:'Changing the event probability changes the physical model and the tail being estimated.'},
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
