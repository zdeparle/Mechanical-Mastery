import {discrete} from '../../discrete'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'Can one lamp setting close the review?',
  weeks:['08','10','11','14'],
  setup:'A bright target and a dark target are tested separately, but the operator must leave the illumination control fixed. Draw the sets you would need to intersect to choose a setting.',
  main:{
    brief:'A separate teaching fixture photographs two types of printed tag. Use one integer lamp setting k from 4 to 16 for the whole job. The frozen review requires a contrast score of at least 27 on each type and a worst local temperature rise no greater than 1.95 K. For revision L2 the supplied qualification model below gives nominal scores on cream and charcoal stock and the larger temperature rise in kelvins. It applies at every listed integer in this range and includes the worst prescribed sequence. Absolute bounds are ±1.0 score point for cream, ±1.2 for charcoal and ±0.10 K for rise. Treat all bounds as inclusive. For these three criteria only, support a setting when all allowed outcomes meet all limits.',
    math:String.raw`x=k-4,\qquad C=21+1.5x,\qquad B=18+1.8x,\qquad H=1.20+0.08x`,
    tasks:[
      discrete(num('What is the lowest integer setting meeting both contrast requirements with their bounds?','Minimum setting','',10,.001,'Use lower endpoints for required minimum scores. Round the more restrictive lower limit upward.',[
        t('Cream needs 21 + 1.5x − 1 ≥ 27, so x ≥ 14/3. Charcoal needs 18 + 1.8x − 1.2 ≥ 27, so x ≥ 17/3.'),
        t('The smallest common integer x is 6, corresponding to k = 10.')],
        'At k = 10 the lower scores are 29.0 and 27.6.',[[9,'Cream passes here, but the lower charcoal value is only 25.8.'],[6,'The fitted coordinate is offset from the physical dial by four divisions.']]),{count:['setting']}),
      discrete(num('What is the largest integer setting supported by the temperature comparison?','Maximum setting','',12,.001,'For a ceiling, use the upper endpoint and round toward the feasible side.',[
        t('Require 1.20 + 0.08x + 0.10 ≤ 1.95, so x ≤ 8.125. The last allowed integer is x = 8, or k = 12.')],
        'The next step raises the upper bound to 2.02 K.',[[13,'This setting fits the nominal temperature but the uncertainty allowance crosses the ceiling.']]),{count:['setting']}),
      num('At k = 12, compute the signed remaining thermal margin after guarding. Use positive values for spare capacity.','Temperature margin','ΔK',.01,.00005,'Subtract the highest plausible rise from its ceiling.',[
        t('The nominal rise is 1.84 K. The upper bound is 1.94 K, leaving 1.95 − 1.94 = 0.01 K.')],
        'Increasing the dial by one demands an additional 0.08 K of modeled rise.',[[.11,'That margin does not reserve the full comparison bound.']]),
      decide('The review also asks whether all printed identifiers were linked to the correct digital records. No association record accompanies the table. What can you sign?',[
        ['Full workflow release at a setting in the supported interval.','The three modeled comparisons never test the association between a tag and a record.'],
        ['A demonstrated data-link failure.','Missing association evidence alone cannot show an actual wrong link.'],
        ['A recommendation limited to the three tested criteria.','Preserve the scope of the evidence and request an independent reconciliation.']],2,'List the observed quantities and identify the absent one.',[
          t('A high contrast score may coexist with a swapped identifier. A separate record must connect each input with the output.')],
        'Visual performance and record identity answer different questions.')
    ],
    defend:'Give all supported dial settings and select one for an independent rehearsal. Explain your preference using separate margins and name the evidence that would settle the open question.',
    review:[
      t('Monotonic lower contrasts and upper rise restrict L2 to k = 10, 11 or 12. At k = 11 the lower scores are 30.5 and 29.4 and upper rise is 1.86 K.'),
      t('The middle setting gives 2.4 points of spare contrast on charcoal and 0.09 K of spare thermal capacity. A preference can be justified without adding margins in dissimilar units.'),
      t('Freeze the fixture revision, stock, sequence and setting. Reconcile each independently labeled input with its output and include a known shuffled pair to test the checking procedure.')
    ]},
  transfer:{
    brief:'Revision L3 uses a protective cover. A separate comparison now establishes that the charcoal score drops exactly 2.7 points throughout the range. For this exercise the other response models and all bounds transfer unchanged. The team proposes using the L2 temperature run at k = 12 and a new charcoal image at k = 13 to approve a fixed setting.',
    tasks:[
      discrete(num('What is the first integer setting on L3 that supports the charcoal minimum?','Revised lower setting','',12,.001,'Apply the loss before comparing the lower contrast endpoint to 27.',[
        t('The revised requirement is 18 + 1.8x − 2.7 − 1.2 ≥ 27. This requires x ≥ 43/6. The first admissible integer is x = 8, giving k = 12.')],
        'At k = 11 the new lower score is 26.7.'),{count:['setting']}),
      num('At k = 12, what is the signed guarded charcoal margin in score points?','Score points','score points',1.5,.0005,'Subtract the loss, then the bound, then the required minimum.',[
        t('The lower score is 18 + 14.4 − 2.7 − 1.2 = 28.5. Subtracting 27 leaves 1.5 points.')],
        'The cover consumes 2.7 points of the original 4.2-point margin.'),
      decide('What should the reviewer do about the proposed pairing?',[
        ['Test the three criteria at one common modeled setting.','At k = 12 all three bounded model tests pass. The two offered observations describe different settings.'],
        ['Approve k = 13 using the temperature run one division lower.','Thermal rise increases with the setting. Its guarded value at 13 exceeds the ceiling.'],
        ['Disqualify L3 across the proposed settings.','The model still gives one admissible integer.']],0,'Intersect the updated contrast range with the unchanged thermal range.',[
          t('L3 admits only k = 12. A high-setting image by itself cannot demonstrate performance at the intended lower setting.')],
        'The unresolved identity check remains a separate matter.')
    ],
    defend:'Draft a two-sentence decision for L3 naming what transferred, what needs a matched confirmation and what prevents broader release.',
    review:[
      t('Under the supplied transfer evidence and 2.7-point loss, k = 12 alone meets the three model criteria, with only 0.01 K of thermal reserve. Confirm this revision at that setting with both stocks and the prescribed sequence.'),
      t('The mixed observations do not jointly test that setting. Hold the workflow claim pending an independent identifier reconciliation, retaining both earlier observations under their original conditions.')
    ]},
  rubric:['Did I use the correct end of each interval before rounding an integer setting?','Did I preserve revision and dial setting when comparing the evidence?','Did I distinguish a model recommendation from workflow evidence and keep unlike margins separate?']
} satisfies StudyCase
