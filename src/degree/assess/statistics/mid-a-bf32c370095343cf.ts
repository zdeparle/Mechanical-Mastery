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
        {text:'The events are disjoint because the union is below one.',feedback:'Disjoint events would have union probability 0.90. The supplied union is smaller because some orders contain both items.'},
        {text:'The events are negatively associated because the intersection is smaller than either marginal.',feedback:'Any intersection is at most each marginal. Dependence is tested by comparison with the product of the marginals.'},
        {text:'The events are independent and can occur together.',feedback:'The intersection is 0.18, exactly the product 0.60 × 0.30.'},
        {text:'The events are dependent because some orders contain neither item.',feedback:'Independence concerns the intersection and the marginals. The union can be below one.'},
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
      prompt:'A test recorder operates for a run if its shared supply works and at least one of two storage channels works. The supply fails on 3% of runs. Conditional on a working supply, the two channels fail independently with probabilities 0.10 and 0.20. What percentage of runs lose the recording?',
      label:'Loss probability', unit:'%', value:100*(.03+.97*.1*.2), abs:0.007,
      slips:[
        {value:2,feedback:'This covers simultaneous channel failure given a working supply. The shared supply can also cause recording loss.'},
        {value:5,feedback:'A channel-pair loss is conditional on the supply working. Multiply it by the chance of reaching that branch before adding supply failure.'},
      ],
      hint:'Partition runs by the state of the shared supply. Only the working-supply branch calls for a two-channel calculation.',
      solution:[
        {text:'With the supply working, loss requires both channels to fail.',math:String.raw`P(L\mid S)=0.10(0.20)=0.020`},
        {text:'A supply failure always loses the recording. The two paths are disjoint.',math:String.raw`100P(L)=100[0.03+0.97(0.020)]=4.94\%`},
      ],
      check:'The success rate is 0.97 × 0.98 = 0.9506. It complements the loss rate and cannot exceed the supply reliability.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A normalized settling delay X has density 6x(1 − x) for 0 ≤ x ≤ 1 and zero elsewhere. A controller flags only delays above 0.75. What percentage of cycles are flagged by this model?',
      label:'Upper-tail probability', unit:'%', value:15.625, abs:0.018,
      slips:[
        {value:84.375,feedback:'That is the fraction at or below the threshold. The flag uses the upper tail.'},
        {value:25,feedback:'This is the interval length. The density is not uniform over the unit interval.'},
      ],
      hint:'Integrate the density over the flagged interval. A value at the boundary alone carries no probability for this continuous model.',
      solution:[
        {text:'An antiderivative gives the cumulative probability on the stated support.',math:String.raw`F(x)=\int_0^x(6t-6t^2)\,dt=3x^2-2x^3`},
        {text:'The upper tail is its complement at 0.75.',math:String.raw`100[1-F(0.75)]=100(1-0.84375)=15.625\%`},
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
      prompt:'A technician samples 15 independently selected castings from a large production stream. Each casting is scanned 20 times without moving it. The goal is uncertainty of the mean across castings. A resampling analysis should retain the full within-casting correlation. Which procedure fits this goal?',
      correct:0,
      options:[
        {text:'Resample 15 complete casting records with replacement.',feedback:'Whole-casting resampling preserves measurement clusters and reproduces the independent sampling level.'},
        {text:'Draw 300 individual scans with replacement from a common pool.',feedback:'This treats repeated readings on one casting as independent castings.'},
        {text:'Keep the 15 castings fixed and resample 20 scans within each.',feedback:'This can estimate repeat-reading variation conditional on those parts. It omits between-casting sampling variation.'},
        {text:'Sort the scans by magnitude and group adjacent sets of 20.',feedback:'Grouping by magnitude changes the physical correlation structure. The original casting labels carry the needed information.'},
      ],
      hint:'Identify what was independently selected from production. Those selections define the units that a bootstrap should reproduce.',
      solution:[
        {text:'With equal numbers of scans the grand mean is the average of the 15 casting means.',math:String.raw`\bar X=\frac1{15}\sum_{i=1}^{15}\bar X_i`},
        {text:'Resample casting labels with replacement. A repeated label contributes its entire observed cluster again. This reproduces the level of independent sampling.'},
      ],
      check:'A bootstrap over just 15 clusters may still have poor tail accuracy. Keeping the correct unit addresses dependence without creating more independent castings.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A trial records no failures among 40 independent units with a common failure probability. Use the two-sided Wilson score interval without continuity correction and z = 1.96. Find its upper endpoint as a percentage. The formula is supplied with p̂ = observed fraction.',
      math:String.raw`\frac{\hat p+z^2/(2n)+z\sqrt{\hat p(1-\hat p)/n+z^2/(4n^2)}}{1+z^2/n}`,
      label:'Upper score endpoint', unit:'%', value:100*1.96**2/(40+1.96**2), abs:0.013,
      slips:[
        {value:0,feedback:'The observed fraction is zero. The score construction retains a positive upper endpoint for a finite sample.'},
        {value:100*1.96**2/40,feedback:'This omits the score denominator. Keep the finite-sample correction 1 + z²/n.'},
      ],
      hint:'At zero observed failures the square-root term reduces to z/(2n). Combine the two equal numerator contributions.',
      solution:[
        {text:'Set the observed fraction to zero. The two numerator terms add to z²/n.',math:String.raw`U=\frac{z^2/n}{1+z^2/n}=\frac{z^2}{n+z^2}`},
        {text:'Use the supplied two-sided quantile.',math:String.raw`100U=100(3.8416)/(40+3.8416)=8.762\%`},
      ],
      check:'The lower endpoint is zero. A finite zero-failure sample leaves a range of plausible positive failure probabilities.',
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
        {text:'A favorable sample has two of the four revised and one of the eight original inserts.',math:String.raw`100P=100\frac{\binom42\binom81}{\binom{12}3}=100(48/220)=21.818\%`},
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
      prompt:'A fixed-sample calculation returns a two-sided 95% confidence interval for the population mean drag under a specified test condition. The assumptions for repeated independent experiments are satisfied. Which interpretation is warranted by the frequentist construction?',
      correct:1,
      options:[
        {text:'95% of future individual drag readings will be inside the interval.',feedback:'An interval for a mean excludes much of the variability of individual observations. Prediction intervals serve a different purpose.'},
        {text:'About 95% of intervals from repeated tests would cover the fixed mean.',feedback:'The random endpoints vary from experiment to experiment. Coverage refers to the full procedure.'},
        {text:'There is a 95% posterior probability that the fixed mean lies in this observed interval.',feedback:'A posterior probability requires a prior and a Bayesian calculation. It is not supplied by frequentist coverage alone.'},
        {text:'The next sample mean is guaranteed to fall inside the reported interval.',feedback:'A future sample is random. Coverage of the population mean gives no such guarantee.'},
      ],
      hint:'What changes across hypothetical repetitions of this experiment and what stays fixed?',
      solution:[
        {text:'A fresh random sample gives endpoints L and U that vary. The assumed construction controls their probability of covering μ.',math:String.raw`P_\mu\{L(X)\le\mu\le U(X)\}\simeq0.95`},
        {text:'After observing one sample the interval is fixed. Whether it contains the population mean remains unknown, while the method carries its repeated-sampling justification.'},
      ],
      check:'Changing the stopping rule after inspecting the results can alter the procedure and its coverage. The fixed-sample condition is part of the interpretation.',
    }},
  ],
} satisfies Assessment
