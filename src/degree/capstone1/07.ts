import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case07'

export default withDrive({
  id:'07', title:'Defend a preliminary design',
  question:'Which calculations justify committing the next term to a moving bridge, and which claims must wait for a test?',
  goals:['Consolidate a candidate architecture into linked budgets.','Distinguish positive nominal margin from a robust range.','Make a review decision with specific conditions for continuing.'],
  needs:['Constraint screening and sensitivity.','Payload rate and serial timing.'],workshop:'12-04',
  sections:[
    s('State what the review can decide',
      t('The archive team provisionally selects a bridge carrying a line sensor. The sheet stays still. A measured position requests each line. A controller associates the exposure with a file row and checks the job identity before the file can be accepted. Keep the revised area camera available as a fallback.'),
      t('A preliminary review asks whether detailed work on this architecture is justified. Include why it meets hard screens, which alternatives remain, which estimates depend on each other and which unknown could reverse the decision.'),
      t('Label every figure with its origin. A requirement, a design choice, a model prediction and a test result have different uses. The 25 µm movement ceiling comes from the case. The 0.40 ms exposure is a candidate setting. Legibility at that exposure is still a question.')),
    s('Make the numbers fit the same machine',
      t('Use a 600 mm capture stroke, 50 mm/s cruise, 0.100 mm pitch, two 0.20 s ramps and 4.0 s for sequential file completion after stopping. Both ramps lie outside the captured field. The forward stop counts as park. Allow any later return for the next sheet in the station service time.'),
      t('Compute a signed margin as limit minus demand for an upper limit. Positive is favorable. Use one denominator consistently in comparisons.',String.raw`M=T_{\max}-\left(2t_r+\frac{L}{v}+t_f\right),\qquad m=\frac{M}{T_{\max}}`),
      t('The same speed sets the trigger rate, motion during the exposure and receiver traffic. Each outcome needs its own units and limit. Adding leftover seconds to spare micrometres has no meaning.')),
    s('Push the assumptions together',
      t('Lower speed hurts pass time and higher speed hurts image travel. Avoid a blanket instruction to test everything at maximum. Identify each limiting direction. Include any relationship that prevents a pair of extremes occurring together.'),
      t('When speed can vary between positive bounds, the time to traverse a measured length is bounded even without a constant-speed trace.',String.raw`\frac{L}{v_{\max}}\le\int_0^L\frac{dx}{v(x)}\le\frac{L}{v_{\min}}`),
      t('Give each open item an owner, an observable, a deadline in the design sequence and a consequence. “Check the camera” is hard to close. “Imaging lead to show all twelve marks at the shortest planned exposure before sensor selection” can drive a decision.')),
    {title:'A shared variation can move two budgets together',steps:[
      {text:'In a preliminary timing study the processing clock setting z ranges from zero to one. A capture stage takes 13 − z seconds. A serial conversion then takes 4 + 0.8z seconds. Both durations use the same fixed setting for the entire trial.'},
      {text:'A budget that adds the two separate maxima gives 17.8 s. That pair would need two different settings. Add the expressions at a common z and take the largest feasible total.',
        math:'T(z)=17-0.2z,\\qquad 16.8\\le T(z)\\le17\\ \\mathrm{s}'},
      {text:'For these stages the sharper bound recovers 0.8 s. The recovery depends on the coupling. If conversion can switch settings on its own, the separate maxima may occur together. Require a record of the setting through both events before assigning the recovered time elsewhere.'}
    ]}
  ],
  worked:[
    ex('Read the timing margin','For the reference pass, find automatic time and margin against 18 s.',[
      t('Capture takes 600/50 = 12 s. The two ramps add 0.4 s and sequential completion adds 4.0 s. Demand is 16.4 s.'),
      t('The margin is 1.6 s, or 8.89% of the limit.')],
      'No return time belongs in this particular budget.'),
    ex('Check whether a slower run is covered','Suppose speed stays at or above 47 mm/s throughout capture and file completion takes at most 4.9 s. Both extremes can occur together. Use 0.4 s total for ramps.',[
      t('The longest allowed capture and completion times give a total of 600/47 + 0.4 + 4.9 ≈ 18.066 s. These assumptions permit an overrun.'),
      t('The allowed assumptions include an overrun. At that speed the available completion allowance is 18 − 0.4 − 600/47 ≈ 4.834 s.')],
      'An upper estimate above the limit is a reason to resolve the assumptions before making a guarantee.'),
    ex('Couple a setting to a second budget','A reviewer requests 0.55 ms exposure for better signal at the planned 50 mm/s. Assess the change.',[
      t('Motion becomes 50 × 0.00055 = 0.0275 mm, or 27.5 µm.'),
      t('At that exposure the motion limit demands at most 45.45 mm/s. The original proof at 50 mm/s no longer applies.')],
      'With the original ramp and file times, speed must also reach 600/(18 − 0.4 − 4) ≈ 44.12 mm/s. A 45 mm/s trial would take 17.73 s and move 24.75 µm during exposure. Repeat the reader check at that setting.')
  ],
  practice:[
    num('An automatic pass has 600 mm at 50 mm/s, two ramps totaling 0.4 s and a final 4 s serial file check. Find the signed margin below 18 s.','Time margin','s',1.6,.001,'Subtract demand from the limit.',[
      t('18 − 12 − 0.4 − 4 = 1.6 s.')],'Positive margin is favorable for an upper limit.'),
    discrete(num('The design stores 6,000 rows of 4,000 samples each with two bytes per sample. How many decimal megabytes does one raw image occupy?','Storage','MB',48,.001,'Use one million bytes per MB.',[
      t('The image holds 24 million two-byte samples, or 48 MB.')],'Allow space for metadata and temporary copies separately.'),'bytes'),
    decide('A simulation meets all timing bounds. The reader has yet to inspect a chart. What can the preliminary review support?',[
      ['Final acceptance of the facsimile workflow.','The user outcome remains untested.'],['Conditional detailed design with a named legibility test.','The timing analysis can justify further work while the reader question stays open.'],['Set the timing result aside until readers are tested.','Different evidence supports different decisions.']],1,'Identify the scope of this review.',[
      t('The reader result could reopen concept selection. Place it before a commitment that depends on the camera.')],'An open item needs a decision consequence.'),
    num('A receiver accepts 510 lines/s against a required 480 lines/s. Report spare rate as a percentage of receiver capacity.','Spare capacity','%',5.88235294117647,.001,'Use capacity in the denominator.',[
      t('The receiver has 510 − 480 = 30 lines/s to spare. Relative to its full capacity, that is 30/510 ≈ 5.882%.')],'Dividing by demand answers a different question.',[[6.25,'This expresses extra capacity relative to demand.']])
  ],
  assignment:assignment('Chair the preliminary design review','Use the reference bridge. Let capture speed vary from 48 to 52 mm/s. Each ramp takes at most 0.22 s, serial file handling at most 4.8 s and exposure at most 0.45 ms. The camera accepts up to 530 lines/s. Position pitch is 0.100 mm. Treat the bounds as compatible. No reader trial is available.',
    ['Submit one page with a functional diagram and three worst-direction checks.','Identify the weakest assumption for each check and a measurement that could refute it.','Give a review disposition and an explicit fallback trigger.'],[
      t('Slow travel gives at most 600/48 + 0.44 + 4.8 = 17.74 s. Fast travel gives 520 lines/s and 52 × 0.45 = 23.4 µm during exposure.'),
      t('The margins are 0.26 s, 10 lines/s and 1.6 µm. An average speed cannot establish a maximum trigger rate. Measure the shortest trigger interval and compare it with 1/530 s, about 1.887 ms. Record the longest exposure and bound file delays.'),
      t('Proceed conditionally to structural and interface studies. Keep the legibility trial, geometric error budget and heating check open. Revisit the area camera if the required exposure and feasible speed ranges cease to overlap.')]),
  readings:[reading("NASA · Systems engineering templates and review criteria","https://www.nasa.gov/reference/system-engineering-handbook-appendix/",'Look for the evidence a preliminary design review needs before detailed work.'),reading("MIT 2.007 · Design milestones","https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/assignments/",'Compare the timing of concept commitment with the evidence available at each milestone.')]
} satisfies Week,study)
