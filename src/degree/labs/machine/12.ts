import drawing from '../../figures/labs/machine/12'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did a shared fixture hide an assembly tolerance problem?',
  question:'A supplier machines paired housing depths and spacer lengths in the same setup. The delivered gaps show very little scatter. Should that observed scatter also be used to predict future repairs with a separately sourced spacer?',
  predict:'Suppose both dimensions grow equally when their shared tool setting changes. Predict the effect on their difference and on the gap after one member is replaced.',
  context:[
      t('The nominal end gap is 60 μm. The record gives signed deviations h of housing depth and s of spacer length. Positive housing deviation opens the gap and positive spacer deviation closes it. The acceptance band is 55 through 65 μm inclusive.'),
      t('Use sample variances and sample covariance, all with denominator n minus one. Covariance measures whether signed deviations tend to change together. A shared positive deviation cancels in a difference.',String.raw`g=60+h-s,\qquad s_g^2=s_h^2+s_s^2-2s_{hs},\qquad s_{hs}=\frac{\sum_i(h_i-\bar h)(s_i-\bar s)}{n-1}`),
    ],
  record:{
    title:'Paired dimensions after finish machining',
    method:'Synthetic deviations share a setup-dependent shift and a smaller within-pair difference. Treat readings as exact. The six original pairs are the observed sample. For a separate service challenge consider all 36 combinations of these housings and spacers without assuming production probabilities.',
    columns:['Pair ID', 'Depth h (μm)', 'Spacer s (μm)'],
    rows:[
      [1,-6,-5],
      [2,-4,-5],
      [3,-2,-2],
      [4,2,2],
      [5,4,3],
      [6,6,7],
    ]
  },
  tasks:[
    num('Calculate the sample standard deviation of the six assembled gaps.',
      'Paired gap deviation','μm',0.894427,0.002,
      'Compute the six signed differences before calculating their spread.',[
      t('The observed gaps are 59, 61, 60, 60, 61 and 59 μm. The mean is 60 μm.'),
      t('The sum of squared deviations is 4 μm². Dividing by five and taking a square root gives about 0.894 μm.'),
    ],'All six as-built pairs satisfy the tolerance. This conclusion applies to the retained pairing.',[
      [0.8165,'This uses the population denominator of six instead of the requested sample denominator.']
    ]),
    num('Find the sample covariance between housing and spacer deviations.',
      'Sample covariance','μm²',22.4,0.01,
      'Both column means are zero. Sum the products within original pairs and use the same sample denominator.',[
      t('The six products are 30, 20, 4, 4, 12 and 42 μm².'),
      t('Their sum of 112 divided by five gives 22.4 μm².'),
    ],'The sample variances of h and s are 22.4 and 23.2 μm². Subtracting twice the covariance from their sum recovers the paired gap variance of 0.8 μm².',[
      [18.66667,'This uses six in the denominator. The sample covariance uses five here.']
    ]),
    num('If future housing and spacer deviations were independently drawn with the estimated marginal variances, what standard deviation would that model predict for the gap?',
      'Independent model spread','μm',6.752777,0.002,
      'Remove the covariance term while keeping both marginal sample variances.',[
      t('Independence gives zero covariance under the proposed model.'),
      t('The resulting variance is 22.4 plus 23.2, or 45.6 μm². The predicted standard deviation is about 6.753 μm.'),
    ],'This hypothetical model gives a spread over seven times the observed paired value. It does not give a guaranteed production bound.',[
      [0.89443,'This retains the observed pairing dependence, which the proposed model removes.']
    ]),
    decide('A service planner wants to approve every one of the 36 stock combinations. What does the record establish?',[
      ['Approve because original pairs differ by only 1 μm from nominal.','A common shift can cancel within each original pair and survive a cross-pair replacement.'],
      ['Approve because both individual sample means equal zero.','The means cannot bound the gap for an adverse combination.'],
      ['Decline because swaps can violate either gap limit.','The smallest attainable gap is 47 μm and the largest is 71 μm.']
    ],2,
      'Search for an extreme combination using values from different rows.',[
      t('Combining the shallowest housing with the longest spacer gives 60 minus 6 minus 7, or 47 μm.'),
      t('Combining the deepest housing with a shortest spacer gives 60 plus 6 plus 5, or 71 μm. Either example disproves unrestricted replacement.'),
    ],'The six pairs are a finite inventory, so checking all combinations is a stronger test of this particular claim than fitting a normal distribution.'),
  ],
  report:assignment('Set an independent sourcing rule',
    'For future production assume deterministic housing deviation limits of ±3 μm and symmetric independent spacer limits of ±b. Retain the nominal gap and the same required band. Ignore other contributions first, then reserve an extra ±1 μm for thermal movement.',
    ['Find b for both deterministic cases.', 'Explain why a sample covariance cannot be credited in that calculation.', 'Identify one supplier record that would help estimate an actual replacement distribution.'],[
      t('The nominal gap leaves 5 μm to either limit. Housing variation spends 3 μm, leaving b at most 2 μm before thermal movement.'),
      t('The extra thermal term reduces the largest permitted symmetric spacer deviation to 1 μm.'),
      t('Worst-case limits must accommodate opposite extreme deviations unless a physical selection rule prevents them. A sample correlation from the old setup provides no such guarantee.'),
      t('Request time-ordered and lot-identified dimensional records from both processes. Record whether replacement inventory remains paired or is mixed before fitting a probabilistic model.'),
    ]),
  readings:[
    reading('University of Washington, tolerance stack analysis methods','https://faculty.washington.edu/fscholz/DATAFILES/Rtolerancing/TOLSTACK.pdf','Compare arithmetic worst-case addition with statistical variation under assumptions about dependence.'),
    reading('MIT 2.875, variation in mechanical assembly','https://ocw.mit.edu/courses/2-875-mechanical-assembly-and-its-role-in-product-development-fall-2004/290ff5175c9d657c882a3be78ed8453d_cls9_assy_var04b.pdf','Identify how common manufacturing variation propagates through an assembly.'),
  ]
} satisfies Investigation
