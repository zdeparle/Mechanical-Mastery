import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case05'

export default withDrive({
  id:'05', title:'Generate concepts and screen for feasibility',
  question:'Should the archive move the page, move a line sensor or photograph the whole bed at once?',
  goals:['Generate distinct operating principles for the same functions.','Bound speed, field of view and exposure before assigning preference scores.','Separate a violated constraint from a missing measurement.'],
  needs:['Spatial and temporal sampling.','Uniform motion and rectangular fields.'],workshop:'02-04',
  sections:[
    s('Make one decision at a time',
      t('Sketch three ways to bring object and sensor together. A moving bed transports the sheet under fixed optics. A bridge carries a line sensor across a stationary bed. A fixed array sees the whole field or a mosaic. Give each sketch the same input and the same accepted output.'),
      t('Next vary functions independently. A line can be located by a free clock, measured position or a printed scale in the scene. A file can be associated with a sheet by a visible identifier or a separate manifest. Combine options before discussing your favorite mechanism.'),
      t('With independent option counts nⱼ the product counts candidate tuples. It overcounts viable machines if an option implies a different architecture. A clock that schedules lines has little meaning on a one-exposure area array.',String.raw`N_{\mathrm{tuples}}=\prod_{j=1}^m n_j`)),
    s('Find an interval that can exist',
      t('The bridge needs to cross length L in time T after all other serial events consume B. At constant capture speed it must run at least L/(T−B). For exposure duration τ and allowed image travel d, its speed cannot exceed d/τ.',String.raw`\frac{L}{T-B}\le v\le \min\left(\frac{d}{\tau},p f_{\max}\right),\quad T>B`),
      t('The second upper bound comes from a camera accepting at most fmax lines per second at chosen pitch p. Treat B as an assigned bound here. If acceleration time depends on v, restore it to the model before selecting the drive.'),
      t('An empty interval rejects this combination of assumptions. Preserve the failure equation. It tells whether a different lens, shorter exposure, faster interface or changed timing allocation might reopen the concept.')),
    s('Screen the entire field',
      t('A 24 million sample area camera can still miss the required pitch on one axis. Compare the two dimensions separately at the stated magnification and check edge coverage after distortion correction.'),
      t('For adjacent tiles of width W and overlap o, the first covers W and each further tile adds W − o. Solve the resulting inequality and round the count up.',String.raw`W+(n-1)(W-o)\ge L,\qquad 0\le o<W`),
      t('An overlap permits registration only if it carries usable information. A blank margin may offer no unique match. Distinguish an arithmetic pass from unresolved alignment, focus and reader performance.')),
    {title:'Can two short views replace one long bridge?',steps:[
      {text:'A proposed camera covers 315 mm along X after a border crop, with the full Y field usable. Two images must overlap by at least 24 mm for alignment. In this concept exercise the first view starts at the left edge. The separation of the views can differ from its command by up to 4 mm.'},
      {text:'For the second image to reach 600 mm even on a short step, command a step of at least 289 mm. For the overlap to survive a long step, command at most 287 mm.',
        math:'315+(s-4)\\ge600,\\qquad315-(s+4)\\ge24'},
      {text:'No command satisfies both. With a 3 mm error bound, a single 288 mm setting just works. Before spending effort on the stitching software, ask whether the usable view could grow or the position bound could shrink. Recheck pitch and legibility separately.'}
    ]}
  ],
  worked:[
    ex('Reject the wrong rectangle','An area sensor gives 8,000 × 3,000 usable samples with the long side along X. It images the full 600 × 400 mm field. Check both nominal pitches.',[
      t('X pitch is 600/8,000 = 0.075 mm. Y pitch is 400/3,000 ≈ 0.133 mm.'),
      t('The Y pitch exceeds 0.100 mm even though the total count is 24 million.')],
      'Discarding edge pixels would leave still fewer samples across the same field.'),
    ex('Test a bridge','Allow 18 s overall with 5 s assigned to all noncruise events. Over the 600 mm field the camera accepts at most 600 lines/s at 0.100 mm pitch. Each exposure lasts 0.40 ms and allows 25 µm of travel. What range of constant speeds works, and does 50 mm/s lie inside it?',[
      t('Lower speed is 600/13 = 46.154 mm/s. Motion imposes 0.025/0.00040 = 62.5 mm/s. Sampling imposes 60 mm/s.'),
      t('The intersection spans about 46.154 to 60 mm/s. A 50 mm/s study point is feasible on these three checks.')],
      'The noncruise allowance and illumination still need support.'),
    ex('Give a shuttle room','A 640 mm long translating bed moves a total of 610 mm between extremes. Its projected footprint must fit 1,200 mm along the translation axis without overhang.',[
      t('In a coordinate fixed to the bay, the two extreme bed intervals can be written [0,640] and [610,1250] mm. Their union spans 1250 mm.'),
      t('The bed alone exceeds the available length by 50 mm, before any enclosure allowance.')],
      'The stationary bed remains in contention on this constraint.')
  ],
  practice:[
    discrete(num('A concept table contains three carriage choices, two index methods and three identifier methods. Count all combinations before compatibility screening.','Candidate tuples','',18,0,'Pick one entry per function.',[
      t('The product is 3 × 2 × 3 = 18.')],'Test compatibility before calling these buildable options.'),{count:['tuple','tuples','combination','combinations']}),
    {
      ...num('A candidate integrates for 0.40 ms. Find its highest constant speed if travel in one exposure must be at most 25 µm.','Speed ceiling','mm/s',62.5,0,'A micrometre per millisecond is a millimetre per second.',[
        t('25/0.40 = 62.5 mm/s.')],'This calculation bounds motion alone.'),
      context:'specified limit',limitFeedback:{
        below:'The head travels less than 25 µm in 0.40 ms. Find the speed at equality.',
        above:'At this speed the head travels more than 25 µm during one exposure.',
      },
    },
    discrete(num('Tiles each span 220 mm in X with 20 mm overlap between neighbors. What is the fewest whole tiles that cover at least 600 mm?','Tile count','',3,0,'The first tile contributes its full width.',[
      t('The first tile covers 220 mm. Each added tile contributes 200 mm, so the span grows from 420 mm with two tiles to 620 mm with three. The minimum is 3 tiles.')],'Do not round a fractional requirement downward.'),{count:['tile','tiles']}),
    decide('The mosaic meets pitch on both axes, but the overlap crosses only unmarked paper. There is no independent stage scale. How should the alignment row read?',[
      ['Approve on both pixel counts alone.','A high count cannot identify a translation of a uniform patch.'],['Leave open pending an independent alignment check.','The proposed evidence cannot distinguish the relative offsets.'],['Reject mosaic capture as a viable design.','Other position references may make a mosaic viable.']],1,'Consider sliding one featureless image over another.',[
      t('Different translations can yield the same overlap values. Add an independent reference and test on a held-out chart.')],'Keep the missing evidence attached to this specific concept.')
  ],
  assignment:assignment('Eliminate one concept fairly','Compare a single 6,400 × 3,800 usable area image, a bridge limited to 480 lines/s at 0.100 mm pitch, and a shuttle needing 1,250 mm in a 1,200 mm bay. Use the full 600 × 400 mm field. The bridge has 5 s noncruise time, 0.50 ms exposure and an 18 s pass limit. Keep the 25 µm motion limit.',
    ['Draw a functional sketch for each and derive a feasibility test.','Report the width of the allowable bridge speed interval.','Propose one revision to a rejected option and one test of the surviving option.'],[
      t('The area image gives 0.09375 and 0.10526 mm pitches. The second exceeds the limit. The shuttle exceeds the bay by 50 mm.'),
      t('Bridge speed must reach 600/13 = 46.154 mm/s. Blur caps it at 50 mm/s and acquisition at 48 mm/s. The feasible interval is [600/13, 48] mm/s, about 1.846 mm/s wide. At 47 mm/s the trial takes 5 + 600/47 ≈ 17.77 s, requests 470 lines/s and moves 23.5 µm per exposure. The 50 mm/s reference from the earlier example would exceed this variant’s camera limit.'),
      t('Keeping at least 6000 usable X samples and increasing usable Y samples to at least 4000 could restore the area concept. Verify corrected edge coverage and repeat the reader test for the new sensor. For the bridge, challenge the assumed 5 s allowance with file verification delays and motion ramps at both ends of the proposed range.')]),
  readings:[reading("MIT · Concept generation","https://ocw.mit.edu/courses/15-783j-product-design-and-development-spring-2006/aa38be3463667d088c7a51c73712382e_clas7_cncpt_genr.pdf",'Compare decomposing a functional problem with drawing a complete product first.'),reading("MIT · Product design and development notes","https://live.ocw.mit.edu/courses/15-783j-product-design-and-development-spring-2006/pages/lecture-notes/",'Find how early concept work changes the evidence needed for selection.')]
} satisfies Week,study)
