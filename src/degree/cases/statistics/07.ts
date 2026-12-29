import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  title:'How much energy should the depot budget?',
  weeks:['01','05','06','07'],
  setup:'A depot deliberately tests more long routes than its vans normally run. How should a test on one route class influence the daily forecast, and what information does the extra testing improve?',
  main:{
    brief:'For a simulated depot, 72% of deliveries follow a short route and 28% a long route. Treat these operating shares as fixed and exact. The target is the population mean electrical energy per delivery under this mix. A planned study samples 18 independent short deliveries averaging 1.180 kWh and 14 independent long deliveries averaging 2.050 kWh. The two groups are independent. Within each route class assume a normal model for recorded energy with known standard deviations 0.160 and 0.390 kWh respectively. Treat the measurements as unbiased. Before sampling, the team agreed to support the budget only if the upper endpoint of a two-sided 95% confidence interval for the mixed mean is at most 1.500 kWh. Use z = 1.96. Keep unrounded values through this comparison.',
    tasks:[
      num('Estimate the population mean for one delivery under the operating mix.','Mean per delivery','kW·h',1.4236,.0003,
        'Imagine a ledger containing 100 ordinary deliveries. Assign the two class means to the corresponding counts in that ledger.',
        [t('Operating frequencies weight the class means. The number tested within each class controls precision.',String.raw`\hat\mu=0.72(1.180)+0.28(2.050)=1.42360\ \mathrm{kWh}`)],
        'The result must lie between the class means and closer to the short-route mean.',
        [[1.560625,'This pools all test deliveries with equal weight. The long routes make up a larger share of the study than of normal operations.'],[1.615,'Equal class weights describe a fleet making equal numbers of both trips.']]),
      num('What is the standard error of that estimated mixed mean?','Standard error','kW·h',.039862764580495424,.00006,
        'Find the variance of each sample mean. Weighting a random quantity by a constant multiplies its variance by the square of that constant.',
        [t('Independence removes the covariance term. Use the actual sample counts to determine both sampling variances.',String.raw`\operatorname{SE}(\hat\mu)=\sqrt{0.72^2\frac{0.160^2}{18}+0.28^2\frac{0.390^2}{14}}=0.039863\ \mathrm{kWh}`)],
        'The two weighted standard errors are about 0.0272 and 0.0292 kWh. Their independent combination lies between the larger term and their sum.',
        [[.0563378280144,'Adding the standard errors directly would describe perfectly positively correlated errors.'],[.0637651942677,'Each operating weight enters twice when computing a variance.']]),
      decide('Which finding should go into the budget review?',[
        ['The agreed evidence threshold is met because the estimated mean is under budget.','The estimate alone ignores the margin required by the agreed interval.'],
        ['The study establishes that the true mean exceeds 1.500 kWh.','The interval includes means on both sides of the spending threshold.'],
        ['The evidence falls short of the agreed condition for supporting the budget.','The upper endpoint is slightly above 1.500 kWh. The study leaves both lower and higher population means plausible.']
      ],2,'Use the stated two-sided multiplier and evaluate the unrounded upper endpoint before printing it.',
        [t('The margin is 1.96 × 0.0398628 = 0.07813 kWh. The interval runs from about 1.34547 to 1.50173 kWh. Rounding the latter to two decimal places would hide the difference.')],
        'Using a one-sided multiplier after seeing the result changes the predeclared rule.')
    ],
    defend:'Why can neither the confidence interval nor the weighted mean determine the energy reserve for one future delivery?',
    review:[
      t('The target is the long-run average with fixed route shares. Its sampling variation shrinks when the two within-route sample sizes grow.'),
      t('A future delivery also has a route identity and its own variation around that route mean. More observations improve the forecast of a mean while leaving this physical variability.'),
      t('For an individual trip, first identify the route or model the mixture of both route distributions. State a desired exceedance probability before selecting a reserve.')
    ]
  },
  transfer:{
    brief:'A second study uses 16 independent days. Each day supplies exactly one short and one long delivery, with jointly normal readings of correlation +0.65 within a day due to shared conditions. Treat the correlation and the original route standard deviations as known. This fresh study gives sample means of 1.160 and 2.032 kWh respectively. Keep the operating weights, confidence procedure and budget criterion. Analyse the new study alone.',
    tasks:[
      num('What is the upper confidence endpoint from the paired-day study?','Upper endpoint','kW·h',1.504040069219039,.0003,
        'Form one weighted energy score for each day. Derive its variance before averaging those independent daily scores.',
        [t('Write a = 0.72 × 0.160 and b = 0.28 × 0.390 in kWh. Positive covariance adds to the variance of this sum. The weighted mean is 1.40416 kWh.',String.raw`U=1.40416+1.96\sqrt{\frac{a^2+b^2+2(0.65)ab}{16}}=1.50404\ \mathrm{kWh}`)],
        'A model treating the two readings within a day as independent must give a smaller endpoint than the positively correlated model.',
        [[1.48193842097,'This uses the correct group sizes but omits the shared daily conditions.']]),
      decide('A reviewer says pairing should always improve precision. How does that claim apply here?',[
        ['It holds because both readings are observed on the same day.','A shared day can move both energy readings upward together, increasing the variation of their sum.'],
        ['Pairing can help a difference while hurting a weighted sum.','A plus sign preserves the covariance term. A subtraction reverses its sign.'],
        ['Pairing is irrelevant because each route still has 16 observations.','Within-day dependence changes the sampling variance of any weighted combination using both routes.']
      ],1,'Compare the cross terms in the variance of a sum and a difference for the same two route readings.',
        [t('The standard error here is 0.05096 kWh versus 0.03968 kWh for independent groups of the same sizes. The budget evidence again falls short.')],
        'Setting the correlation to zero must recover the independent-groups formula.')
    ],
    defend:'What would be the independent sampling unit in a repeat of this study? Explain what should stay together if whole observations were resampled.',
    review:[
      t('A day is one independent draw. Keep its two route readings paired, or preserve the calculated weighted score for that day.'),
      t('Drawing the two routes separately would destroy the observed dependence. That would understate uncertainty here and could produce an unsupported budget decision.')
    ]
  },
  rubric:[
    'Did I use operating shares to define the target and study counts to determine precision?',
    'Did I apply the agreed confidence rule before rounding and distinguish insufficient evidence from evidence of a violation?',
    'Did I identify the paired sampling unit and justify the covariance sign for the actual target?'
  ]
} satisfies StudyCase
