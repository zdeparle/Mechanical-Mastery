import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Probability and engineering statistics · Midterm A', minutes:100,
  description:'Match each probability model to its sampling procedure. Report percentages on a 0 to 100 scale where requested. Use the supplied critical values and keep unrounded intermediate quantities.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A machine-performed lift takes one of two routes. Route A accounts for 70% of all lifts, with mean duration 20 s and population standard deviation 2 s. Route B accounts for the rest, with mean 30 s and population standard deviation 3 s. A lift is selected at random from the full stream. Find the population standard deviation of its duration.',
      label:'Duration standard deviation', unit:'s', value:Math.sqrt(26.5), abs:0.006,
      slips:[
        {value:Math.sqrt(5.5),feedback:'This includes scatter within routes only. The route means differ by ten seconds.'},
        {value:2.3,feedback:'A weighted mean of standard deviations omits both variance addition and the difference in route centers.'},
      ],
      hint:'First compute the full-stream mean. Within each route, add its own variance to the squared distance of its mean from the overall mean.',
      solution:[
        {text:'The overall mean follows from the route proportions.',math:String.raw`\mu=0.70(20)+0.30(30)=23\ \mathrm s`},
        {text:'Write a lift’s deviation as scatter around its own route mean plus that route’s offset from 23 s. Within each route the scatter averages to zero, so the cross term drops out.',math:String.raw`E[(X-23)^2\mid j]=\sigma_j^2+(\mu_j-23)^2`},
        {text:'Decompose mean squared deviation into within-route variation and route offsets.',math:String.raw`\sigma^2=0.70(2^2+3^2)+0.30(3^2+7^2)=26.5\ \mathrm{s^2}`},
        {text:'Take the square root to return to seconds.',math:String.raw`\sigma=\sqrt{26.5}=5.1478\ \mathrm s`},
      ],
      check:'The overall spread exceeds either within-route spread. The route mean changes from lift to lift, contributing 21 s² of the total variance.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'On a randomly selected work order let A mean a bracket is supplied and B mean a seal is supplied. Records give P(A) = 0.60, P(B) = 0.30 and P(A or B or both) = 0.72. What do these values imply?',
      correct:2,
      options:[
        {text:'The requests occur on disjoint sets of work orders.',feedback:'Disjoint events would have union probability 0.90. The supplied union is smaller because some orders contain both items.'},
        {text:'Orders with a bracket have a lower seal rate than other orders.',feedback:'Any intersection is at most each marginal. Dependence is tested by comparison with the product of the marginals.'},
        {text:'The requests overlap at the rate expected for independent events.',feedback:'The intersection is 0.18, exactly the product 0.60 × 0.30.'},
        {text:'The orders with neither item indicate dependent requests.',feedback:'Independence concerns the intersection and the marginals. The union can be below one.'},
      ],
      hint:'Recover the joint occurrence probability using the union identity before testing independence.',
      solution:[
        {text:'Subtract the union from the sum of the marginals.',math:String.raw`P(A\cap B)=0.60+0.30-0.72=0.18`},
        {text:'This equals the product of the two marginals and is strictly positive.',math:String.raw`P(A)P(B)=0.60(0.30)=0.18`},
      ],
      check:'Equivalently, P(B given A) is 0.18/0.60 = 0.30. Knowing that a bracket is supplied leaves the seal probability unchanged.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A test recorder writes to two channels. A record is lost exactly when both channels fail. On 94% of runs the mounting is quiet and the respective failure probabilities are 0.10 and 0.15. On the other runs vibration raises them to 0.40 and 0.50. The channels fail independently conditional on the mounting condition. Find the percentage of runs with a lost record.',
      label:'Loss probability', unit:'%', value:2.61, abs:0.007,
      slips:[
        {value:2.0178, feedback:'This multiplies the marginal failure probabilities. The more difficult condition raises both probabilities together.'},
        {value:1.5, feedback:'This describes quiet runs alone. Include the runs with vibration at their stated frequency.'},
        {value:10.75, feedback:'This gives equal weight to quiet and vibrating mounts. The vibration group represents only 6% of runs.'},
      ],
      hint:'Divide the runs into two groups. Apply independence inside each group before combining them.',
      solution:[
        {text:'Conditional loss probabilities are 0.015 and 0.20.', math:'P(L\\mid Q)=0.10(0.15),\\qquad P(L\\mid V)=0.40(0.50)'},
        {text:'Weight each by the probability of its mounting condition.', math:'P(L)=0.94(0.015)+0.06(0.20)=0.0261=2.61\\%'},
      ],
      check:'In a model of 10,000 runs, the expected lost counts are 141 among quiet runs and 120 among vibrating runs. Together they account for 2.61%.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A normalized settling delay X has density 6x(1 − x) for 0 ≤ x ≤ 1 and zero elsewhere. A controller flags a cycle exactly when its delay exceeds 0.75. What percentage of cycles are flagged by this model?',
      label:'Upper-tail probability', unit:'%', value:15.625, abs:0.018,
      slips:[
        {value:84.375,feedback:'That is the fraction at or below the threshold. The flag uses the upper tail.'},
        {value:25,feedback:'This is the interval length. The density is not uniform over the unit interval.'},
      ],
      hint:'Integrate the density over the flagged interval. A value at the boundary alone carries no probability for this continuous model.',
      solution:[
        {text:'An antiderivative gives the cumulative probability on the stated support.',math:String.raw`F(x)=\int_0^x(6t-6t^2)\,dt=3x^2-2x^3`},
        {text:'The upper tail is its complement at 0.75.',math:'1-F(0.75)=1-0.84375=0.15625=15.625\\%'},
      ],
      check:'The density is symmetric about 0.5, so the same probability lies below 0.25. The full integral is one.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two sensors read force on the same test cycle. The first has measurement error standard deviation 4 N and the second 6 N. Their simultaneous errors have correlation −0.50. A fused estimate uses 60% of the first reading and 40% of the second. Find the standard deviation of its measurement error.',
      label:'Error standard deviation', unit:'N', value:2.4, abs:0.003,
      slips:[
        {value:Math.sqrt(2)*2.4,feedback:'This omits the negative covariance term. The two errors partially cancel.'},
        {value:4.8,feedback:'Adding the weighted standard deviations would give a fully aligned worst case under correlation +1.'},
      ],
      hint:'Write the variance of the weighted sum. Include the signs of the two weights and the correlation in the cross term.',
      solution:[
        {text:'After weighting, each contribution has standard deviation 2.4 N.',math:String.raw`\sigma_f^2=(0.6\cdot4)^2+(0.4\cdot6)^2+2(-0.50)(0.6\cdot4)(0.4\cdot6)`},
        {text:'The negative covariance removes half of the independent-sum variance.',math:String.raw`\sigma_f=\sqrt{5.76+5.76-5.76}=2.40\ \mathrm N`},
      ],
      check:'Perfect anticorrelation would cancel these equally scaled errors exactly. A correlation of −0.50 gives only partial cancellation and says nothing about fixed bias.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'The 16 independently selected castings have unequal scan counts, ranging from 3 to 12 per casting. Repeat readings can be correlated within a casting. The target is the mean for a randomly selected casting, giving every sampled casting equal weight. Which bootstrap replicate preserves this weighting and keeps the observed within-casting dependence intact?',
      options:[
        {text:'Draw 16 whole records with replacement and average their 16 record means.', feedback:'Each draw represents one casting. Its entire set of observations stays together, and each drawn mean gets one vote.'},
        {text:'Draw 16 whole records with replacement and average all their individual readings.', feedback:'The records stay intact, but a casting with twelve readings gets four times the weight of one with three.'},
        {text:'Draw individual readings with replacement from one pool, then average them.', feedback:'This gives more chances of selection to heavily scanned castings and breaks dependence within a casting.'},
        {text:'Draw each record once, then resample its individual readings and average the 16 means.', feedback:'The casting sample stays fixed. Resampling individual scans also abandons the stated dependence structure.'},
      ],
      correct:0,
      hint:'Use a casting with three scans and another with twelve. Decide how much each should influence the replicate mean when each is drawn once.',
      solution:[
        {text:'First compute one mean per record, retaining each complete record and its identity.', math:'\\bar y_i=\\frac{1}{m_i}\\sum_{j=1}^{m_i}y_{ij}'},
        {text:'Sample sixteen record indices with replacement and weight every draw equally.', math:'\\bar y^*=\\frac{1}{16}\\sum_{k=1}^{16}\\bar y_{i_k}'},
      ],
      check:'Repeating every scan in a single record without changing its readings leaves its record mean and desired weight unchanged.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Three of 60 independently selected valve housings fail the same inspection. Model each as a Bernoulli trial with a common probability p. Find the upper endpoint of the two-sided Wilson score interval for p as a percentage, with z = 1.96 and no continuity correction. Use the supplied formula with p̂ equal to the observed failure fraction.',
      math:'p_U=\\frac{\\hat p+z^2/(2n)+z\\sqrt{\\hat p(1-\\hat p)/n+z^2/(4n^2)}}{1+z^2/n}',
      label:'Upper score endpoint', unit:'%', value:13.700734625099836, abs:0.013,
      slips:[
        {value:10.514768051937152, feedback:'That is the symmetric normal approximation centered on the observed fraction. The score endpoint retains the z² terms.'},
        {value:6.01739304779329, feedback:'That result assumes zero failures. All three observed failures enter the score calculation.'},
        {value:5, feedback:'Five percent is the observed fraction. The requested endpoint includes uncertainty from sampling.'},
      ],
      hint:'Keep p̂ as a fraction inside the formula. Convert to a percentage only after dividing by the denominator.',
      solution:[
        {text:'Use the observed fraction and form the two small terms under the radical.', math:'\\hat p=3/60=0.05,\\qquad r=\\frac{0.05(0.95)}{60}+\\frac{1.96^2}{4(60)^2}'},
        {text:'Choose the plus branch for the upper endpoint.', math:'p_U=\\frac{0.05+1.96^2/120+1.96\\sqrt r}{1+1.96^2/60}\\approx0.137007'},
        {text:'The upper endpoint is about 13.701%.'},
      ],
      check:'Substituting this fraction in the score equation gives (pᵤ − 0.05)√60 ≈ 1.96√(pᵤ(1 − pᵤ)).',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A rack contains 12 distinct tooling inserts, 4 from a revised process and 8 from the original process. A sample of three distinct inserts is chosen uniformly without replacement. What percentage of possible samples contain exactly two revised inserts?',
      label:'Sample probability', unit:'%', value:100*48/220, abs:0.025,
      slips:[
        {value:100*3*(1/3)**2*(2/3),feedback:'This is the with-replacement binomial model. Each draw changes the remaining composition.'},
        {value:100*52/220,feedback:'This also includes samples with three revised inserts. The question asks for exactly two.'},
      ],
      hint:'Count unordered samples. Choose revised and original members separately before multiplying the counts.',
      solution:[
        {text:'The number of equally likely triples counts all subsets of size three.',math:String.raw`\binom{12}3=220`},
        {text:'A favorable sample has two of the four revised and one of the eight original inserts.',math:'P=\\frac{\\binom42\\binom81}{\\binom{12}3}=\\frac{48}{220}\\approx21.818\\%'},
      ],
      check:'Ordered sampling gives the same result by adding the three possible positions for the original insert. The order cancels in the probability.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A lifetime model has an exactly constant positive hazard rate λ. A component is still operating after t hours. The test team asks for the probability it survives an additional u hours, with u positive. Which expression follows under this model?',
      correct:3,
      options:[
        {text:'exp(−λ(t + u))',feedback:'That is survival through both intervals for a new component. Survival through t is already known.'},
        {text:'1 − exp(−λu)',feedback:'This is conditional failure within the next u hours. The requested quantity is survival.'},
        {text:'exp(−λt) − exp(−λ(t + u))',feedback:'This gives unconditional probability of failure between t and t + u for a new component.'},
        {text:'exp(−λu)',feedback:'The constant-hazard exponential model has a conditional survival ratio independent of the elapsed time.'},
      ],
      hint:'Write the conditional probability as a ratio of survival functions before substituting the constant-hazard model.',
      solution:[
        {text:'Constant hazard gives an exponential survival curve.',math:String.raw`S(v)=e^{-\lambda v}`},
        {text:'Divide survival through t + u by survival through t.',math:String.raw`P(T>t+u\mid T>t)=S(t+u)/S(t)=e^{-\lambda u}`},
      ],
      check:'At u = 0 the probability returns to one for every observed age t. Age-independent future survival is a special feature of the exponential model.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A joint density is constant on the triangle 0 < y < x < 2 and zero elsewhere. Conditional on X = 1.5, what is the conditional mean of Y? Use the conditional density defined by the joint and marginal densities.',
      label:'Conditional mean', unit:'', value:0.75, abs:0.001,
      slips:[
        {value:1,feedback:'This treats the entire interval from 0 to 2 as admissible. The slice at x = 1.5 limits y.'},
        {value:2/3,feedback:'This is the unconditional mean of Y for the triangle. Restrict to the specified slice.'},
      ],
      hint:'Fix x, inspect the allowed y interval and normalize the constant joint density on that slice.',
      solution:[
        {text:'The conditional support is 0 < y < 1.5. Dividing the constant joint density by the slice integral gives a uniform density.',math:String.raw`f_{Y\mid X}(y\mid1.5)=1/1.5`},
        {text:'Integrate y over that slice with its normalized density.',math:String.raw`E[Y\mid X=1.5]=\int_0^{1.5}\frac{y}{1.5}\,dy=0.75`},
      ],
      check:'The mean is the midpoint of the admissible segment. The slice density integrates to one even though any single exact x value has probability zero.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A finite population of 100 cutter lifetimes has standard deviation 12 h, defined with denominator 100. A simple random sample of 36 distinct cutters is drawn without replacement. Find the design-based standard error of the sample mean.',
      label:'Standard error', unit:'h', value:2*Math.sqrt(64/99), abs:0.002,
      slips:[
        {value:2,feedback:'This uses independent draws with replacement. A sample of 36 from 100 reduces uncertainty through the finite-population correction.'},
        {value:2*64/99,feedback:'This applies a variance correction directly to a standard deviation. Take its square root.'},
      ],
      hint:'Use the correction appropriate for a population variance defined with denominator N. Sampling every unit would give zero error.',
      solution:[
        {text:'Imagine drawing all 100 in random order. Their sum is fixed, so its covariance with the first draw is zero. The first variance is offset by 99 equal covariances.',math:String.raw`0=\sigma^2+99\operatorname{Cov}(X_1,X_2),\qquad \operatorname{Var}(\bar X)=\frac{\sigma^2+35\operatorname{Cov}(X_1,X_2)}{36}`},
        {text:'The independent-draw standard error would be 12/√36 = 2 h. Without replacement the sample observations have negative covariance.',math:String.raw`\operatorname{Var}(\bar X)=\frac{12^2}{36}\frac{100-36}{100-1}`},
        {text:'Take the square root on the time scale.',math:String.raw`\operatorname{SE}(\bar X)=2\sqrt{64/99}=1.6081\ \mathrm h`},
      ],
      check:'At sample size one this correction is one. At sample size 100 the error vanishes because the population mean is then observed exactly.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Two independent fixed-size samples from the same process each generate an interval with exactly 95% repeated-sampling coverage for a common mean. A team reports the intersection, counting an empty intersection as a miss. What is the coverage of this reporting rule?',
      options:[
        {text:'95% because both intervals target the same mean.', feedback:'The proposed interval covers only when both original intervals succeed. One correct interval cannot repair a miss.'},
        {text:'90.25% because both intervals must cover.', feedback:'Independent samples give independent coverage events for a fixed parameter. Multiply the two coverage probabilities.'},
        {text:'99.75% because both intervals must miss.', feedback:'That value is the chance of at least one covering interval. It describes coverage by the union.'},
        {text:'90% because each interval loses five points.', feedback:'Adding the miss probabilities counts the trials where both miss twice. Independence lets you include that overlap exactly.'},
      ],
      correct:1,
      hint:'Label a complete pair of samples by whether each interval includes the fixed mean. Which labels put the mean in the intersection?',
      solution:[
        {text:'Denote the two coverage events by A and B. Covering with the intersection is exactly the event A ∩ B.', math:'P(A\\cap B)=P(A)P(B)=0.95^2=0.9025'},
        {text:'An empty report cannot cover and already lies outside that event. There is no need to condition on the intervals overlapping.'},
      ],
      check:'In 10,000 independent repetitions the expected number covering both ways is 9,025. The remaining 975 miss in at least one sample.',
    }},
  ],
} satisfies Assessment
