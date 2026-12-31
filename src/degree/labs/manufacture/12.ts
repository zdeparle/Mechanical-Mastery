import drawing from '../../figures/labs/manufacture/12'
import {discrete} from '../../discrete'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can two drifting cavities hide inside one stable average?',
  question:'A molding report pools equal counts from two cavities. Is the line still centered when each cavity is monitored separately?',
  predict:'Predict the path of the pooled mean if one cavity moves above target and the other moves below by the same amount. Choose a statistic that amplifies this particular change.',
  context:[
      t('Each run supplies two independent groups of four pieces, one group per cavity. The record gives their sample means as deviations from the nominal pitch. Assume a qualified independent normal baseline with both means zero and known individual standard deviations of 2 μm. Use fixed three-standard-error limits and strict exceedance.'),
      t('For each run define the pooled mean P and the signed cavity difference D. Variances of independent observations add even when one mean is subtracted. Use the baseline standard errors in the limits.',String.raw`P=(A+B)/2,\quad D=A-B,\quad s_A=s_B=2/\sqrt4,\quad s_D=\sqrt{s_A^2+s_B^2},\quad s_P=s_D/2`),
      t('A signal asks for investigation under this exercise protocol. Specifications apply to individual parts. The table contains subgroup means only.'),
    ],
  record:{
    title:'Two synchronized cavity histories',
    method:'Synthetic subgroup means use a short near-center sequence followed by opposing drift. Values are exact for the control-rule replay. Use the supplied historical baseline throughout. Treat the first four runs as a reference check and test the rest in order.',
    columns:['Run ID', 'A mean (μm)', 'B mean (μm)'],
    rows:[
      [1,-1,0.5],
      [2,0.5,0.5],
      [3,0,-0.5],
      [4,1,-1],
      [5,2.5,-2.5],
      [6,3,-2],
      [7,4.5,-3.5],
      [8,5,-5],
    ]
  },
  tasks:[
    num('Find the upper three-standard-error limit for D under the common baseline.',
      'Positive difference limit','μm',4.242641,0.005,
      'First find the standard error of each four-piece mean. Then combine independent variances.',[
      t('Each cavity mean has standard error 1 μm. The variance of their difference is 2 μm².'),
      t('Three times the square root of 2 gives a limit of about 4.243 μm.'),
    ],'The pooled mean has half this positive limit, about 2.121 μm.',[
      [3,'That is the one-cavity limit. Both means fluctuate in the difference.'],
      [6,'This adds three-standard-error magnitudes directly, instead of adding the variances of independent groups.']
    ]),
    discrete(num('At which run does the absolute difference first exceed its control limit?',
      'First difference signal by run ID','',5,0.01,
      'Replay each pair in order without adjusting the frozen baseline.',[
      t('The first four differences are −1.5, 0, 0.5 and 2 μm. All stay within the difference band.'),
      t('Run five has difference 2.5 minus negative 2.5, or 5 μm. This exceeds 4.243 μm.'),
    ],'Both cavity means at run five remain individually inside their ±3 μm bands.',[
      [7,'This is the first run where an individual cavity mean signals under its own rule.']
    ]),{count:['run','run ID','index']}),
    num('Across all eight runs, how large is the greatest absolute pooled mean deviation?',
      'Largest pooled magnitude','μm',0.5,0.001,
      'Compute the equal-size average for each pair before taking absolute values.',[
      t('The pooled means are −0.25, 0.50, −0.25, 0, 0, 0.50, 0.50 and 0 μm.'),
      t('Their maximum magnitude is 0.50 μm. None reaches the pooled threshold of about 2.121 μm.'),
    ],'The largest cavity separation, 10 μm on run eight, occurs at a zero pooled mean.',[
      [5,'The last row has two five-micrometer deviations of opposite signs. They cancel in the pooled mean.']
    ]),
    decide('The production team proposes continuing solely on the pooled mean chart. Which response follows from the replay?',[
      ['Approve because pooled means are within their prescribed limits.','A simultaneous opposite drift need not change the pooled center.'],
      ['Investigate the run-five cavity difference.','The difference series exposes an opposing change before the two separate means cross their own limits.'],
      ['Declare all pieces from run five onward out of tolerance.','Chart limits for subgroup statistics are distinct from individual product limits. Individual values are absent.']
    ],1,
      'Identify the physical distinction that pooling discards.',[
      t('Under the strict rule, a cavity mean exactly at 3 μm on run six does not signal. Both individual charts first signal at run seven.'),
      t('Inspect cavity-specific cooling, dimensional references and measurement order. The divergence could be production variation or a systematic inspection difference.'),
    ],'Monitoring several statistics also changes the overall false-signal rate. Establish the protocol before judging new data.'),
  ],
  report:assignment('Check a proposed capability claim',
    'For a planning scenario only, suppose each cavity eventually stabilizes at its run-eight mean with unchanged individual standard deviation of 2 μm. The individual pitch limits are −12 and +12 μm and each cavity needs Cpk of at least 1.33.',
    ['Calculate Cpk separately for both hypothesized steady states.', 'Compute the maximum permitted absolute mean shift at the stated spread.', 'Explain why this calculation cannot establish actual capability for the recorded run sequence.'],[
      t('The nearer limit is 7 μm away for each cavity. Dividing by three times 2 μm gives Cpk about 1.167, short of 1.33.'),
      t('The largest permitted absolute shift would be 12 minus 1.33 times 6, or 4.02 μm. The two planning means both miss that target.'),
      t('These are conditional calculations. The records show divergence and omit individual measurements, so request post-correction stability and within-cavity variation evidence before a release claim.'),
    ]),
  readings:[
    reading('NIST, control charts for subgroup means','https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm','Compare the variation of individual observations with control limits on subgroup means.'),
    reading('NIST, process capability','https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm','Check the conditions required before interpreting a capability ratio as process evidence.'),
  ]
} satisfies Investigation
