import drawing from '../../figures/labs/graphics/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'A recessed pad on a tilting fixture',
  question:'An optical inspection estimates the height of a recessed pad relative to adjacent lands. Can a three-point reading remove fixture tilt without claiming the entire surface is flat?',
  predict:'Sketch a line through two points at equal distances from the center. Predict how its midpoint height changes when the fixture translates and when it tilts about that midpoint.',
  context:[
      t('Measure positive height upward in a fixed coordinate frame. Land contacts lie at x equal to −12 and +12 mm. The recess is sampled at x equal to zero. Define local depth as interpolated land height minus center height. For this profile the reference is a straight line joining the lands.'),
      t('Each row is one independent reseating. Assume changes of fixture height and small linear tilt within a row affect all three readings together. The local depth estimate cancels both changes.',String.raw`d_j=(L_j+R_j)/2-C_j`),
      t('Use the sample standard deviation s of the depths. The depth calibration has standard uncertainty 1.40 μm. Its error shifts every inferred depth by the same amount and is independent of repeat variation. An equal offset on all three height readings would cancel. Adopt coverage factor two and a whole-interval decision rule.',String.raw`s^2=\frac{\sum_j(d_j-\bar d)^2}{n-1},\qquad U=2\sqrt{s^2/n+1.40^2}\ \mathrm{\mu m}`),
    ],
  record:{
    title:'Profiles from six independent seatings',
    method:'Synthetic heights combine a changing linear reference line with small changes in the inferred depth. Use all six rows. Values are in μm and the observed repeat scatter includes rounding. Hold the reference locations fixed and treat the given calibration uncertainty separately.',
    columns:['Seat ID', 'Left (μm)', 'Center (μm)', 'Right (μm)'],
    rows:[
      [1,94,22,106],
      [2,128,38,112],
      [3,86,12,94],
      [4,120,28,100],
      [5,102,25,108],
      [6,88,15,102],
    ]
  },
  tasks:[
    num('Calculate the average depth from the paired land and center readings.',
      'Mean local depth','μm',80,0.01,
      'Use the two land readings from the same seating to set the center reference.',[
      t('Interpolated reference heights are 100, 120, 90, 110, 105 and 95 μm.'),
      t('Subtracting each center gives depths of 78, 82, 78, 82, 80 and 80 μm. Their average is 80 μm.'),
    ],'The large changes in absolute height are mostly common motion of the fixture.',[
      [82,'Eighty-two micrometers is the high repeat. Include all six seatings.']
    ]),
    num('What standard uncertainty of the mean arises from the six repeated depth estimates alone?',
      'Standard uncertainty from repeatability','μm',0.730297,0.002,
      'Use five degrees of freedom for sample variance and six repeats for the variance of the mean.',[
      t('The squared differences about 80 μm sum to 16 μm². Dividing by five gives sample variance 3.2 μm².'),
      t('The standard uncertainty of the mean is the square root of 3.2 divided by six under the radical, or about 0.730 μm.'),
    ],'A repeated reading at only one seating could omit a real source of variation included here.',[
      [1.78885,'This is the standard deviation of individual depth estimates before averaging.']
    ]),
    num('Use the stipulated factor of two to calculate expanded uncertainty for the reported mean depth.',
      'Expanded uncertainty','μm',3.158058,0.005,
      'The shared calibration contribution is independent of repeat scatter but common to all six observations.',[
      t('The combined variance is 3.2 divided by six plus 1.40 squared, or about 2.493 μm².'),
      t('Take the square root and apply the coverage factor to obtain 3.158 μm.'),
    ],'Even with arbitrarily many independent seatings this model retains an expanded calibration contribution of 2.8 μm.',[
      [1.46059,'This includes the expanded repeat term alone and loses calibration uncertainty.']
    ]),
    decide('The local depth requirement is 76 through 84 μm inclusive. The contract accepts a result when the mean plus and minus U lies inside that interval. What can be accepted?',[
      ['This measured section clears the specified decision rule.','The interval from about 76.84 to 83.16 μm lies entirely inside the local limits.'],
      ['The result establishes conformance across the whole pad.','One profile cannot establish unsampled surface shape and the expanded uncertainty is a statistical quantity.'],
      ['Variation in fixture height disqualifies this section.','Common translation and tilt cancel in the defined local comparison.']
    ],0,
      'The inspection definition identifies both a location and a decision rule.',[
      t('The distance from the mean to either limit is 4 μm, greater than the expanded half-width.'),
      t('State the profile location and coverage convention alongside the result. The chosen factor alone does not establish exact coverage for this finite sample.'),
    ],'A different location could fail if the floor is bowed or the reference lands are damaged.'),
  ],
  report:assignment('Challenge the proposed inspection shortcut',
    'A supplier proposes using only the left land and the center, with depth estimated as left minus center. Evaluate the change and consider a larger shared standard uncertainty of 2 μm for the original three-point method.',
    ['Compare the first two left-only estimates with the paired values.', 'Recalculate the original method’s expanded interval at the larger uncertainty.', 'Specify additional stations needed to assess the full pad.'],[
      t('The first two left-only depths are 72 and 90 μm. The paired estimates are 78 and 82 μm. The shortcut inherits the signed tilt term in each setup.'),
      t('With a 2 μm shared standard uncertainty the original method gives expanded uncertainty about 4.258 μm. The interval extends from 75.742 to 84.258 μm and no longer clears the stated rule.'),
      t('Repeat profiles along the length and across both edges, tied to a consistent drawing reference. Where curvature is plausible, state the spacing and the unsampled-feature limitation.'),
    ]),
  readings:[
    reading('NIST Technical Note 1297 · Expanded uncertainty','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty','Locate the factor connecting combined standard uncertainty to expanded uncertainty.'),
    reading('NIST Technical Note 1297 · Coverage factors','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-b-coverage-factors','Check which assumptions would be needed before naming a coverage probability.'),
  ]
} satisfies Investigation
