import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case03'

export default withDrive({
  id:'03', title:'Measure the present process and its uncertainty',
  question:'Review time dropped by nine seconds on Tuesday. Did the process improve, or did Tuesday bring easier drawings?',
  goals:['Choose the job as the unit of observation.','Estimate a paired improvement with its sampling uncertainty.','Keep timing bounds, repeatability and case mix separate.'],
  needs:['Sample variance and the standard error of a mean.','A shared event clock.'],workshop:'12-02',
  sections:[
    s('Put the clock where the question is',
      t('To compare two review methods, time each from image available to final identity decision. A person who abandons a difficult image has consumed station time. Record the outcome and the retry under the same sheet identifier. Count an accepted sheet once.'),
      t('A timestamp has a resolution and a meaning. If both events use the same clock with a constant offset, subtraction cancels that offset. Quantization and a changing delay between the action and its log entry may remain.',String.raw`\hat t=(t_2+c+\epsilon_2)-(t_1+c+\epsilon_1),\qquad |\hat t-t|\le b_1+b_2`),
      t('The bound assumes each remaining error is bounded by its own b. Two unsynchronized clocks need an additional offset assessment. Watching the same log twice cannot reveal an event definition both observers misunderstood.')),
    s('Make the comparison within a sheet',
      t('Pair by sheet and reviewer when the same sheet can be judged twice. Define d as old time minus new time, so a positive result favors the new procedure. Alternate or randomize the order within blocks to limit a systematic learning advantage.'),
      t('For n independent pairs sampled under comparable conditions, use the scatter of the differences to estimate the standard error of their mean.',String.raw`s_d^2=\frac{\sum_i(d_i-\bar d)^2}{n-1},\qquad \widehat{\mathrm{SE}}(\bar d)=\frac{s_d}{\sqrt n}`),
      t('For small n, the usual Student interval needs a defensible normal model for the independent differences. The standard error estimates the scatter of independently repeated sample means. A single future job still has job-to-job variation. A hard timing bound needs separate evidence. Report the raw differences and identify a repeated operator or shared shift.')),
    s('Rebuild the expected queue',
      t('Suppose 70% of incoming sheets are clean and the others are faint. If the trial used half of each, the raw trial mean describes the wrong mix. Weight each class mean by its anticipated share.',String.raw`\bar t_{\mathrm{queue}}=\sum_j w_j\bar t_j,\qquad\sum_j w_j=1`),
      t('Use the share of accepted jobs when each job time already includes its retries. If the class counts refer to attempts, reconstruct the accepted jobs first. The denominator determines what the estimate predicts.'),
      t('Preserve one consecutive block for a later check against the prediction. Choosing the procedure and reporting its improvement on the same small block can make a weak procedure look unusually good.')),
    {title:'Separate the effect of familiarity',steps:[
      {text:'A pilot compares two methods on fresh copies of equally difficult sheets. In one group the old method runs first. The new method saves 14 s on average. Another group reverses the order and the new method saves only 2 s. Savings always mean old time minus new time.'},
      {text:'Suppose the second attempt earns the same practice benefit b in each sequence. If the method alone saves d, practice helps the new method in the first sequence and helps the old one in the second.',
        math:'d+b=14,\\qquad d-b=2'},
      {text:'Adding cancels the order term. The model puts the method saving at 8 s and practice at 6 s. A learning effect that depends on which method comes first could produce a different split. Randomize the two orders and record fatigue and prior experience before interpreting this as a method effect.'}
    ]}
  ],
  worked:[
    ex('Analyze four pairs','Four independent illustrative reductions in review time are 4, 8, 8 and 12 s. Estimate the mean and its standard error.',[
      t('The mean is 8 s. Squared deviations sum to 32 s². Divide by 3 for a sample variance of 10.667 s².'),
      t('The standard deviation is 3.266 s. Divide by two to get a standard error of 1.633 s.')],
      'With four pairs the estimate of scatter is itself uncertain.'),
    ex('Correct the sample mix','An equal-size trial gives 75 s for clean and 135 s for faint sheets, including rework. Predict the mean if 80% of accepted jobs are clean.',[
      t('The balanced trial averages 105 s. The queue prediction is 0.8 × 75 + 0.2 × 135 = 87 s.'),
      t('The apparent 18 s gain occurs without changing either class time.')],
      'At 30% faint the mean would rise to 93 s.'),
    ex('Inspect the event contract','A log records receipt of a verification message. Network delay lies between 0.1 and 0.7 s. The start is exact and the logged interval is 18.4 s. When could verification have finished?',[
      t('Subtract the largest delay for the earliest finish, 17.7 s. Subtract the smallest for the latest, 18.3 s.'),
      t('If the contract specifies actual verification, these data straddle 18 s. If it specifies receipt, the exact logged time already exceeds 18 s.')],
      'The team must agree on the end event before classification.')
  ],
  practice:[
    num('Four consecutive accepted jobs including retries occupy 90, 110, 80 and 120 s. Find the observed mean.','Mean time','s',100,.01,'Count each accepted job once.',[
      t('Include every retry in the 400 s total. The observed mean time per accepted sheet is 400/4 = 100 s.')],'The observed mean exceeds the 90 s budget by 10 s. Removing the 120 s job would silently change the sample and understate this block’s workload.'),
    num('Each timestamp can differ from its event by at most 0.25 s in either direction. With no further relation, bound the magnitude of the elapsed-time error.','Bound','s',.5,.001,'A late end can coincide with an early start.',[
      t('The difference of the errors ranges from −0.5 to +0.5 s.')],'A root-sum-square calculation would need a different error model.'),
    decide('The old method always runs first on a page. Reviewers remember the revision on the second attempt. Which change best isolates the method effect?',[
      ['Exclude unusually slow trials from the old method.','Selective removal changes the comparison.'],['Report a more precise mean time for each method.','The order effect is systematic.'],['Balance the order on fresh matched sheets.','Both familiarity and page difficulty are addressed.']],2,'Ask what else changes with the method label.',[
      t('If memory persists, use fresh matched sets with method assignment randomized within a block.')],'Define the independent experimental unit before calculating precision.'),
    num('For 16 independent paired jobs the sample standard deviation of the time reduction is 4 s. Estimate the standard error of the mean reduction.','Standard error','s',1,.001,'Divide by the square root of the number of pairs.',[
      t('The estimate is 4/√16 = 1 s.')],'The underlying differences still vary by several seconds.',[[.25,'The variance of the mean scales with 1/n. Its standard deviation scales with 1/√n.']])
  ],
  assignment:assignment('Challenge a timing claim','A proposal saves 20 s on clean jobs and 4 s on faint jobs. The present times including rework are 102 and 138 s. The archive forecasts 75% clean jobs. A two-day pilot included 19 clean jobs and a single faint job. Treat times as class means for a scenario calculation.',
    ['Compare the pilot mix and the projected queue under the new procedure.','Find the largest fraction of faint sheets compatible with a 90 s mean.','Design the next timing study, including a check on rejected work.'],[
      t('Predicted class means are 82 and 134 s. The pilot mix gives 84.6 s, while the forecast gives 95 s. A 36-sheet forecast needs 57 min.'),
      t('With faint fraction f the mean is 82 + 52f. The mean reaches 90 s at f = 8/52 = 2/13. If every job took its class mean, 36 jobs could include at most five faint sheets. Five would use 3212 s and six would use 3264 s against 3240 s available. One faint observation cannot support a precise class estimate.'),
      t('Record separate job identifiers, attempts, event definitions and reviewer order. Sample across multiple shifts, deliberately include faint cases and reserve a later consecutive queue for comparison. For each class record elapsed time to final acceptance and count every failed attempt under its original sheet. Report unresolved sheets separately. A lower mean obtained by abandoning difficult cases cannot establish the service requirement.')]),
  readings:[reading("NIST · Controlling measurement processes","https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc21.htm",'Decide which repeat measurements could reveal changes over time.'),reading("NIST · Analysis of bias","https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc45.htm",'Identify one error a longer series of repetitions would leave intact.')]
} satisfies Week,study)
