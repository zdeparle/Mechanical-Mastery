import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  title:'Which dwell time earns a confirmation run?',
  weeks:['09','12','13','14'],
  setup:'Press stock varies by lot. How should you measure the effect of replacing a two-dwell schedule with one setting?',
  main:{
    brief:'An automated press currently chooses 2 s or 4 s with equal probability. A proposed schedule uses 3 s on every part. Smaller edge error is better. Seven independently sampled lots each provide three fresh parts, one at each dwell, in independently randomized order within each lot. Assume no carryover. The synthetic triples of edge errors in µm, always listed by dwell 2, 3 and 4 s, are (90,40,36), (92,32,28), (101,48,39), (106,39,40), (86,36,34), (106,45,38) and (92,33,32). Use the preplanned lot contrast D equal to the mean of the two extreme dwell readings minus the middle reading. Assume independent normal contrasts with common unknown variance. To justify a confirmation run the lower endpoint of a two-sided 95% interval for the population mean improvement must exceed 22 µm. Use t = 2.447 for six degrees of freedom.',
    tasks:[
      num('Estimate the change in mean error, current schedule minus proposed schedule.','Mean improvement','µm',26.714285714285715,.015,
        'Compute a single improvement for each lot. A larger positive number favours the proposed schedule.',
        [t('The first lot gives (90 + 36)/2 − 40 = 23 µm. Applying the same weights gives 23, 28, 22, 34, 24, 27 and 29 µm.',String.raw`\bar D=\frac{187}{7}=26.7143\ \mathrm{\mu m}`)],
        'Averaging each dwell column first should give the same contrast because every lot supplies one complete triple.',
        [[-26.7142857143,'This is the opposite sign convention. The old schedule is the reference from which the proposed error is subtracted.'],[53.4285714286,'The old schedule uses two equally probable alternatives. Its expectation is their average.']]),
      num('Calculate the lower endpoint used for the confirmation decision.','Lower endpoint','µm',22.87430018958227,.02,
        'Estimate variability from seven independent contrasts. The three readings that form each contrast are not three independent estimates of improvement.',
        [t('The sample standard deviation of the contrasts is 4.15188 µm, giving standard error 1.56926 µm.',String.raw`L=\bar D-2.447\frac{s_D}{\sqrt7}=22.8743\ \mathrm{\mu m}`)],
        'The corresponding upper endpoint is about 30.554 µm. The two endpoints must be equally distant from the mean.',
        [[24.4972690379,'Using 21 in the standard error counts individual parts as independent intervention comparisons.'],[23.6385310643,'The population variance was estimated from only seven contrasts. Use the supplied t multiplier.']]),
      decide('Which decision matches this analysis?',[
        ['Authorize confirmation against the current mixture, leaving the best single dwell unresolved.','The lower endpoint clears the target. Neither individual endpoint was the specified reference by itself.'],
        ['Accept 3 s as superior to both other dwells on the strength of the interval.','The average error at 4 s is actually lower in this sample. A comparison against a mixture cannot establish both individual comparisons.'],
        ['Reject the proposal because one observed improvement equals the 22 µm criterion.','Apply the threshold to the lower confidence endpoint for the mean improvement.']
      ],0,'Read the original reference policy literally. A comparison to a mixture estimates a specific weighted contrast.',
        [t('The current policy averages about 65.71 µm across these lots and the proposed one averages 39.00 µm. The 4 s column averages 35.29 µm. A different policy question would need its own planned analysis.')],
        'A common offset added to all three observations in one lot cancels from its contrast.')
    ],
    defend:'How do blocking and randomization help with different sources of error here? Explain why the conclusion cannot be expanded into a guarantee for each future lot.',
    review:[
      t('The contrast weights sum to zero. A common shift from one stock lot to another cancels within each triple. Remaining variation across contrasts still matters.'),
      t('Random order avoids systematically giving one dwell the earliest or latest part in every lot. It cannot remove all run-to-run noise.'),
      t('The interval concerns a population mean. A new lot may respond differently. Confirm the planned comparison on fresh lots.')
    ]
  },
  transfer:{
    brief:'A separate confirmation team processes nine new independent lots, always in the order 3 s, 2 s, 4 s. It reports mean observed contrast 30.50 µm and sample standard deviation 3.75 µm. Instrument drift adds zero to the first reading, d to the second and 2d to the third, with the same unknown d in every lot. An independent calibration bounds d between 2 and 4 µm per position. Assume no other change to the model. Use t = 2.306 for eight degrees of freedom and the same 22 µm condition. Require the conclusion to hold across the entire drift bound.',
    tasks:[
      num('Find the smallest drift-corrected lower endpoint across the allowed values of d.','Conservative endpoint','µm',21.6175,.015,
        'Apply the contrast weights in run order. A constant bias shifts all nine contrasts equally, so it does not inflate the sample standard deviation.',
        [t('The middle dwell is measured first. Apparent improvement gains (d + 2d)/2 = 1.5d. The most adverse correction uses d = 4 µm.',String.raw`L_{\min}=30.50-1.5(4)-2.306\frac{3.75}{3}=21.6175\ \mathrm{\mu m}`)],
        'The uncorrected lower endpoint is 27.6175 µm. The largest correction must shift it down by exactly 6 µm.',
        [[23.1175,'This uses the midpoint of the drift interval. The claimed decision must withstand the adverse endpoint.']]),
      decide('What can the confirmation team defend?',[
        ['The high observed mean proves the target because drift cancels between lots.','The identical run order gives every contrast the same positive bias. Averaging preserves it.'],
        ['The process improvement is definitely below 22 µm.','The lower endpoint is a bound from an interval procedure. Falling below the target does not establish a smaller mean.'],
        ['The result is sensitive to drift, so confirmation under the specified rule is incomplete.','Some admissible corrections leave the lower endpoint below the required value.']
      ],2,'Evaluate the correction at both ends of its interval and separate performance from strength of evidence.',
        [t('At d = 2 µm the lower endpoint is 24.6175 µm. At d = 4 µm it is 21.6175 µm. The decisions differ.')],
        'Repeating the same order more often can narrow random uncertainty while preserving the confounding.')
    ],
    defend:'Why would adding run position as another predictor fail to separate drift from dwell in the second study? Propose a revised assignment.',
    review:[
      t('Run position is fixed by the dwell label. With separate dwell effects the position column is a linear combination of the treatment indicators. The data cannot determine a unique drift slope.'),
      t('Allocate dwell permutations so each dwell occurs equally often in every position. Randomize the assignment of those orders to fresh lots and retain independent drift checks.')
    ]
  },
  rubric:[
    'Did I estimate the effect of replacing the actual mixed policy while keeping the sign of improvement clear?',
    'Did I count independent lot contrasts and distinguish uncertainty in the mean from variation of future lots?',
    'Did I propagate the full drift bound and identify a design that breaks the link between dwell and position?'
  ]
} satisfies StudyCase
