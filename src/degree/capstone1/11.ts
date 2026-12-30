import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case11'

export default withDrive({
  id:'11', title:'Treat hazards and single-point failures',
  question:'Two independent status lights show a valid position. Both read the same frozen encoder. What does their agreement tell you?',
  goals:['Trace an initiating event through a failed function to a consequence.','Estimate a fault travel envelope with explicit assumptions.','Show how a shared cause changes a redundancy argument.'],
  needs:['Conditional probability.','Motion during a delay and constant deceleration.'],workshop:'03-03',
  sections:[
    s('Begin with the consequence',
      t('Imagine a control log showing zero speed while the bridge is moving. The imaging software might accept repeated rows. Illumination might linger over one area. A person could believe the mechanism is at rest. These consequences have different owners and require separate treatment.'),
      t('For this assignment stay in the paper model. List the initiating event, affected function, local effect, downstream consequence, detection mechanism, response and remaining concern. Include loading, return, interrupted power and service states. Do not perform physical fault trials.'),
      t('Ask first whether the hazardous interaction can be removed by design. Then consider a different operating principle, separation and engineered controls before relying on instructions. A project review must refer actual machine safety decisions to qualified people with the applicable requirements and physical evidence.')),
    s('Bound what happens before rest',
      t('In an illustrative fault model speed stays at v for detection and response delay d. Deceleration then has magnitude at least a until rest. With no further drive or rebound the resulting forward travel is bounded above.',String.raw`s_{\mathrm{fault}}\le vd+\frac{v^2}{2a}`),
      t('If constant forward acceleration A continues for d seconds, the speed at the changeover is v + Ad. The area under the speed trace before braking is d times the mean of v and v + Ad. Add the triangular braking area for constant deceleration a. The delayed speed enters quadratically.',String.raw`s_{\mathrm{model}}=vd+\tfrac12Ad^2+\frac{(v+Ad)^2}{2a}`),
      t('Include position uncertainty, compliance, relevant direction and starting point in the review. A planned 5 mm deceleration ramp is a trajectory choice. A possible fault at another position has its own distance requirement. Neither calculation establishes protective separation for a person.')),
    s('Draw the common cause',
      t('Suppose two diagnostic channels each miss a fault with conditional probabilities p and q when their common supply is healthy. Assume conditional independence in that state. With probability c the common cause defeats both. Partition by the common event.',String.raw`P(\mathrm{both\ miss})=c+(1-c)pq`),
      t('A second screen attached to the same frozen data may give two copies of one wrong answer. Independence requires evidence about sensing, computation, communication and shared environmental conditions.'),
      t('The probabilities here illustrate logic. A severity judgment, exposure model and test evidence are still needed. Multiplying ordinal severity and frequency labels cannot turn them into a physical failure probability.')),
    {title:'A sequence number that repeats',steps:[
      {text:'In a simulated file handoff, a scanner attaches a sequence number from 0 through 15, then starts over. A receiver accepts a delayed file whenever its number matches the current job. The model allows a delayed copy to arrive up to 20 job intervals later, including the endpoint.'},
      {text:'Job 3 and job 19 share a number. A perfect checksum only shows that the old file arrived intact. It gives no evidence that the drawing belongs to job 19.',
        math:'19\\bmod 16=3'},
      {text:'If numbers advance exactly once per job with no restarts, the first repeat must lie more than 20 intervals away. That takes at least 21 distinct values, or five bits for a binary counter. A restart can violate the premise. In the exercise, replay a delayed copy across a restart and require a separate session identity and source association.'}
    ]}
  ],
  worked:[
    ex('Count the whole delay','At 50 mm/s the illustrative monitor samples every 20 ms. Decision and response take up to 60 ms more. Use 250 mm/s² deceleration after the response and constant speed until then.',[
      t('An event just after a sample can wait nearly 20 ms for the next reading. Use a full period as a bound and assume every scheduled reading arrives. Total delay is 0.080 s and travel during delay is 4 mm.'),
      t('The braking distance is 50²/(2 × 250) = 5 mm. Modeled total is at most 9 mm.')],
      'This already exceeds the nominal 5 mm ramp distance.'),
    ex('Challenge a frozen-speed assumption','In the same model forward acceleration could continue at 100 mm/s² during the 0.080 s delay. Use the same subsequent deceleration.',[
      t('Delayed speed is 58 mm/s. Delay travel becomes 4 + 0.32 = 4.32 mm.'),
      t('Braking adds 58²/500 = 6.728 mm for 11.048 mm total.')],
      'The largest change comes from braking at the higher starting speed.'),
    ex('Find the dominant failure path','Two checks each miss 1% of cases independently when their shared clock works. In 0.2% of all cases a shared clock fault defeats both.',[
      t('The joint miss probability is 0.002 + 0.998 × 0.01² = 0.0020998.'),
      t('In ten million simulated cases, expect 20,000 shared misses plus 998 misses when the clock works. That is 0.20998% overall, compared with 0.01% if the clock always works.')],
      'These are assumed teaching probabilities per case.')
  ],
  practice:[
    num('At a fixed 50 mm/s, response begins 80 ms after a simulated fault. Constant deceleration then has magnitude 250 mm/s². Find total travel to rest.','Modeled travel','mm',9,.001,'Add the rectangle and triangle under speed versus time.',[
      t('The delay adds 50 × 0.080 = 4 mm. Braking takes 50/250 = 0.20 s at a mean speed of 25 mm/s. Total travel is 4 + 5 = 9 mm.')],'Omitting the delay understates travel.',[[5,'This includes braking alone.']]),
    decide('Two displays share the same position packet. A frozen packet can retain a valid value. Which observation adds genuinely different information?',[
      ['A second terminal displaying the same packet.','It duplicates the source.'],['More decimal places on the reported position.','Precision does not indicate freshness.'],['A time-stamped independent position reading.','A separate reference can expose disagreement, subject to shared-cause review.']],2,'Trace each proposed signal to its source.',[
      t('Compare the independent reference with the reported state and test how each can become stale.')],'Redundancy claims depend on the failure being considered.'),
    num('With a healthy supply, two conditionally independent channels miss 2% and 3% of simulated faults respectively. What percentage do both miss under that condition?','Conditional misses','%',.06,.0001,'Multiply the fractions before converting to percent.',[
      t('0.02 × 0.03 = 0.0006, or 0.06%.')],'The result is conditional on the healthy supply.'),
    num('A shared cause defeats both channels in 1% of all trials. In the remaining trials the independent miss rates are 2% and 3%. Find the overall percentage of joint misses.','Joint miss rate','%',1.0594,.0001,'Weight the conditional result by 0.99 and add the common path.',[
      t('Add the shared loss to joint misses on the remaining trials. The probability is 0.01 + 0.99 × 0.0006 = 0.010594, or 1.0594%.')],'The common path sets a floor of 1%.')
  ],
  assignment:assignment('Present a fault review','A simulated stale-position event occurs at 55 mm/s with 12 mm of modeled runway. Delay can reach 0.10 s at constant speed. Guaranteed modeled deceleration after that delay is 220 mm/s². The actual start can be 1 mm farther forward than the recorded position used to compute that runway. File identity and illumination both use the same controller state.',
    ['Draw two consequence chains and one shared dependency.','Calculate the modeled overrun including position error.','Specify an architectural change and a purely simulated challenge that could expose a remaining defect.'],[
      t('Stale position can duplicate lines in an apparently complete image and leave a light command active. A separate issue is the relation between actual motion and reported rest. Keep those consequences distinct.'),
      t('With the slowest allowed braking, the model gives a maximum travel of 5.5 + 55²/440 = 12.375 mm. At the most advanced starting point only 11 mm remains. Adding 1 mm requires 13.375 mm in this model, which exceeds available runway by 1.375 mm.'),
      t('Reconsider the permitted motion region and separate data validity from the motion report. Replay a frozen packet with advancing independent reference positions. Require invalid file status and explicit recovery. Escalate physical safeguarding and fault response for qualified review.')]),
  readings:[reading("NIOSH · Prevention through design","https://www.cdc.gov/niosh/ptd/process/index.html",'Identify an opportunity to remove exposure through the design itself.'),reading("NIOSH · Hierarchy of controls","https://www.cdc.gov/niosh/hierarchy-of-controls/about/",'Compare controls by how much they rely on a person remembering a step.'),reading("NIST · Redundant systems","https://www.itl.nist.gov/div898/handbook/apr/section1/apr183.htm",'Locate the independence assumption in a redundant-system model.')]
} satisfies Week,study)
