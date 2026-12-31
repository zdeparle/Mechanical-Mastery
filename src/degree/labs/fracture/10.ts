import drawing from '../../figures/labs/fracture/10'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Will staggered test starts change a survival decision?',
  question:'A seal study ends for every remaining unit at calendar hour 100. A reviewer wants a survival estimate at 75 operating hours. Can a constant-rate forecast stand in for the empirical estimate?',
  predict:'Before seeing any ages, decide how a unit installed at hour 60 and still running at the shutdown should contribute to the record.',
  context:[
      t('Each specimen starts new, runs continuously and leaves on its first threshold leak or at shutdown. A flag of 1 denotes a leak and 0 denotes right censoring. Assume that installation time was assigned independently of life and the common operating conditions stayed fixed.'),
      t('Subtract calendar start from exit to obtain operating age. For the product-limit estimate use n at risk just before each distinct leak age and d leaks at that age. Remove a censor from subsequent risk sets without counting a failure.',String.raw`\widehat S(t)=\prod_{t_j\le t}\left(1-\frac{d_j}{n_j}\right)`),
      t('A competing exponential fit assumes constant hazard. Fit its rate as the total number of leaks divided by all observed operating hours, then use the exponential survival function.',String.raw`\widehat\lambda=\frac{\sum_i d_i}{\sum_i T_i},\qquad \widehat S_{\rm exp}(t)=e^{-\widehat\lambda t}`),
    ],
  record:{
    title:'Installation and exit clocks',
    method:'The synthetic register combines staggered starts and specified leak ages with a shared administrative stop. Times are exact hours for this exercise, including tied event ages. Use all units in both fits, with no independent validation sample.',
    columns:['Unit', 'Start (h)', 'Exit (h)', 'Leak flag'],
    rows:[
      [1,0,45,1],
      [2,20,100,0],
      [3,40,100,0],
      [4,0,70,1],
      [5,30,60,1],
      [6,10,100,0],
      [7,50,95,1],
      [8,60,100,0],
      [9,0,100,0],
    ]
  },
  tasks:[
    num('How much total operating exposure supports the rate fit?',
      'Observed exposure','h',560,0.01,
      'Each row contributes the duration between two calendar marks, even when its leak flag is zero.',[
      t('The four leak ages are 45, 70, 30 and 45 h. They contribute 190 h.'),
      t('The five censored records add 80, 60, 90, 40 and 100 h. The total is 560 h.'),
    ],'The average observed duration is about 62.22 h. This average describes time on test and does not estimate the mean time to a leak.',[
      [190,'These are only the four leak ages. The other five specimens contributed operating exposure.'],
      [770,'The unit clocks began at installation. Subtract their start times.']
    ]),
    num('Find the product-limit survival estimate at 75 operating hours. Enter a fraction between zero and one.',
      'Product-limit survival','',0.47619048,0.0006,
      'Order the exit ages and combine the two leaks at 45 h into a single conditional factor.',[
      t('At 30 h one of nine leaks. At 40 h one is censored. The two leaks at 45 h occur among seven at risk, giving cumulative survival of (8/9)(5/7).'),
      t('After censoring at 60 h, four remain at risk at 70 h. The last factor is 3/4, giving 10/21 or about 0.4762 at 75 h.'),
    ],'Three specimens remain under observation at 75 h. Their raw fraction of the original group would ignore the two earlier withdrawals.',[
      [0.555556,'Dividing the number with no recorded leak by nine assumes all five were observed through 75 h.'],
      [0.634921,'This survival level still precedes the leak at 70 h. Check which censored ages lie between 45 and 70 h.']
    ]),
    num('Fit the constant-hazard model on the whole register. What survival fraction does it predict at 75 operating hours?',
      'Exponential survival','',0.5852511,0.0006,
      'Use the four events and the total exposure, then convert the rate into a survival probability.',[
      t('The rate estimate is 4/560 per hour. Multiplying by 75 h gives a cumulative hazard of about 0.5357.'),
      t('Taking the exponential of its negative gives about 0.5853 survival.'),
    ],'A hazard that stayed constant would also give a 25-hour conditional survival of about 0.8365 regardless of the seal’s present age.',[
      [0.414749,'That is the modeled probability of having leaked by 75 h. The requested probability is its complement.'],
      [0.535714,'The accumulated hazard is dimensionless, but survival still requires an exponential.']
    ]),
    decide('The exercise requires agreement within 0.08 in survival fraction before substituting the exponential estimate. What should the reviewer do?',[
      ['Report both estimates separately pending more observations.','Their gap exceeds the chosen tolerance and only four leaks inform the rate.'],
      ['Use the higher estimate since it gives a smoother curve.','Smoothness comes from the assumed distribution. It supplies no independent evidence of agreement.'],
      ['Conclude that failure rate rises with age.','The record is too small to establish that trend from this discrepancy.']
    ],0,
      'Compare absolute probabilities at the same age. An agreement screen alone does not test the underlying mechanism.',[
      t('The exponential estimate exceeds the product-limit estimate by about 0.1091. This is larger than 0.08.'),
      t('The rule blocks a substitution for this report. Sampling variation and model choice both matter with only nine units.'),
    ],'A later comparison should specify a new test population and a precision target before viewing results.'),
  ],
  report:assignment('Correct an event flag',
    'Suppose inspection confirms that unit 8 reached the threshold at its exact exit time. Change only its flag. Determine whether the substitution screen changes.',
    ['Explain which risk sets change.', 'Recompute both estimates at 75 h.', 'Apply the same 0.08 rule and identify a follow-up check.'],[
      t('The new leak replaces a censor at age 40 h. Eight specimens were at risk there. Later risk sets stay the same, so the product-limit estimate becomes (7/8)(10/21) or about 0.4167.'),
      t('Exposure stays at 560 h. The new rate is 5/560 per hour and the exponential estimate at 75 h is about 0.5119.'),
      t('The gap remains about 0.0952, still above 0.08. Reconcile exit flags with threshold logs, including any exits exactly at shutdown, before drawing conclusions about life.'),
    ]),
  readings:[
    reading('NIST Engineering Statistics Handbook, censoring','https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm','Check how a fixed test end limits the information supplied by a surviving unit.'),
    reading('NIST Engineering Statistics Handbook, Kaplan–Meier estimation','https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm','Follow the handling of tied failure times and removals between failures.'),
    reading('NIST Engineering Statistics Handbook, maximum likelihood estimation','https://www.itl.nist.gov/div898/handbook/apr/section4/apr412.htm','Identify the contribution of each censored exposure to an exponential likelihood.'),
  ]
} satisfies Investigation
