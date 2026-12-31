import drawing from '../../figures/labs/fracture/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Does a coating increase crack advance?',
  question:'Two finishing routes were trialed on three material lots. A pooled comparison makes the new coating look worse. Would the same conclusion hold if both routes supplied the intended production mix?',
  predict:'Sketch how unequal exposure to a difficult lot could reverse the apparent direction of a treatment effect when all coupons are pooled.',
  context:[
      t('For each lot, coupons were randomized to the original finish A or the proposed coating B with the stated allocation. All coupons started with comparable flaws and completed the same cycling exposure. The outcome is mean crack advance per coupon in micrometers. Smaller is preferable.'),
      t('A raw route average weights the lots by its own coupon counts. For a production estimate use identical prescribed shares w for both routes. Define benefit as A minus B, positive for lower advance with B.',String.raw`\bar a_j=\frac{\sum_i n_{ij}\bar a_{ij}}{\sum_i n_{ij}},\qquad G=\sum_i w_i(\bar a_{iA}-\bar a_{iB})`),
      t('The target mix assigns 35 percent to lot 1, 45 percent to lot 2 and 20 percent to lot 3. These weights describe a proposed future workload. They are not estimates from the test.'),
    ],
  record:{
    title:'Completed coupons by material lot and route',
    method:'Synthetic group means were constructed with different lot effects, treatment changes and allocations. Counts and route codes are exact. Means are rounded to the nearest 0.1 µm. Use all six groups. No individual scatter or separate confirmation lot is supplied.',
    columns:['Lot', 'Route (A=0, B=1)', 'Count', 'Mean (µm)'],
    rows:[
      [1,0,10,15],
      [1,1,2,12],
      [2,0,6,26],
      [2,1,6,20],
      [3,0,2,45],
      [3,1,10,38],
    ]
  },
  tasks:[
    num('Ignoring lots, find the original pooled mean minus the new pooled mean.',
      'Pooled benefit','µm',-7.111111,0.01,
      'Multiply each reported mean by the corresponding count to recover the group total implied by the table.',[
      t('Route A has 18 coupons and total advance of 150 + 156 + 90 = 396 µm, or 22 µm per coupon.'),
      t('Route B also has 18 coupons, with total advance of 24 + 120 + 380 = 524 µm. The pooled benefit is about −7.111 µm.'),
    ],'Equal route totals say nothing about balance within a lot. Ten of the B coupons came from the lot with the greatest advance.',[
      [7.111111,'Use the original finish as the first term. A higher pooled value with B gives a negative benefit.'],
      [5.333333,'Equal lot weighting removes the allocation effect. This question asks for the raw pooled comparison.']
    ]),
    num('What is the smallest benefit after comparing the two routes within each material lot?',
      'Smallest lot benefit','µm',3,0.01,
      'Take the difference of group means within each lot before looking for the minimum.',[
      t('The benefits are 15 − 12 = 3 µm, 26 − 20 = 6 µm and 45 − 38 = 7 µm.'),
      t('All are positive. Lot 1 has the smallest observed benefit at 3 µm.'),
    ],'The direction in each lot is the opposite of the raw pooled result. Allocation can account for the reversal.',[
      [7,'That is the largest within-lot benefit. Find the least improvement.'],
      [-7.111111,'The pooled comparison combines differences in the material mix with the route change.']
    ]),
    num('Estimate the mean benefit for the proposed future workload.',
      'Projected benefit','µm',5.15,0.005,
      'The same three production shares must weight each route.',[
      t('The weighted benefits are 0.35 times 3, 0.45 times 6 and 0.20 times 7 µm.'),
      t('The sum is 1.05 + 2.70 + 1.40 = 5.15 µm.'),
    ],'Computing route averages separately with the target mix gives 25.95 µm and 20.80 µm. Their difference is the same.',[
      [5.333333,'A third per lot describes a different workload. Lot 3 contributes only one fifth of the planned mix.'],
      [515,'Convert the shares from percentages into fractions summing to one.']
    ]),
    decide('Advance to a confirmation trial if the smallest observed lot benefit reaches 2.5 µm and the projected benefit reaches 5.0 µm, allowing for rounding in both. What decision follows?',[
      ['Stop on the evidence of the raw pooled mean.','The two pools represent different mixes and neither matches the proposed workload.'],
      ['Advance to a fresh trial using material lot as a block.','The observed differences clear both thresholds after allowing for display rounding.'],
      ['Release B and claim a proven increase in service life.','No individual variability, independent confirmation or service-life endpoint is available.']
    ],1,
      'Bound each difference of means using two opposing rounding errors. Check the weights sum to one.',[
      t('Two rounded means allow at most 0.10 µm of rounding error in a contrast. A weighted mean of those contrasts has the same conservative error bound.'),
      t('The lower ends of the rounding intervals are 2.90 µm for the weakest lot and 5.05 µm overall. Both meet the trial screen.'),
    ],'Rounding bounds describe the precision of the table. They do not quantify sampling uncertainty.'),
  ],
  report:assignment('Revisit a change in product mix',
    'Operations proposes moving 10 percentage points of work from lot 3 to lot 1. Assess the same confirmation rule and design a follow-up capable of measuring uncertainty.',
    ['Compute the revised benefit.', 'State how much work can shift while maintaining the rounding-adjusted requirement.', 'Specify a blocked trial and record the relevant response.'],[
      t('The new weights are 0.45, 0.45 and 0.10. Replacing a 7 µm benefit with a 3 µm benefit for one tenth of the work lowers the projection to 4.75 µm. The revised mix fails.'),
      t('With a shift x expressed as a fraction, the conservative projection is 5.05 − 4x µm. To reach 5.0 µm the shift must be at most 0.0125, or 1.25 percentage points.'),
      t('Randomize both finishes within fresh lots, retain individual advances and starting flaws, and check for interactions between lot and route. Revisit the weighting rule if future lots differ from those represented here.'),
    ]),
  readings:[
    reading('NIST Engineering Statistics Handbook, randomized blocks','https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm','Identify the nuisance variation that a material-lot block absorbs and the comparison it preserves.'),
    reading('NASA Goddard, failure modes and effects analysis and risk assessment','https://standards.nasa.gov/sites/default/files/standards/GSFC/Baseline/0/GSFC-HDBK-8004_Approved_1.pdf','Trace why reduced coupon crack advance alone cannot establish the final system effect of a change.'),
  ]
} satisfies Investigation
