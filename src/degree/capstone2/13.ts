import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case27'

export default withDrive({
  id:'13', title:'Prepare the technical and service record',
  question:'A replacement sensor arrives a year later. How will the next engineer know whether the station can return to service?',
  goals:['Construct an evidence index linking revisions to decisions.','Estimate data and downtime burdens under a stated service policy.','Define the evidence needed after a maintenance change.'],
  needs:['Configuration records and change assessment.','Rates, occupancy and elapsed intervals.'],workshop:'12-02',
  sections:[
    s('Write for the person who inherits the machine',
      t('Build a service case around a replacement of the simulated B3 camera. A future engineer needs the intended configuration, the actual configuration of the last successful job and a way to identify the difference. Include the limitations of that successful job.'),
      t('Index the requirements, revision history, approved parts list, interface definitions, calibration data, raw records, analysis version, unresolved discrepancies and review decisions. Give each conclusion an evidence identifier. A summary graph without its units and source cannot be independently reviewed.'),
      t('Write an operator page focused on visible job status. Explain how an incomplete file is distinguished from an accepted file and where the attempted work is recorded. Keep maintenance decisions and unresolved physical safety questions with qualified personnel. This exercise uses only the paper system.')),
    s('Budget the archive behind the archive',
      t('Estimate storage from the retention policy. Let n denote attempts, B the raw payload per attempt, m additional bytes per record and c the number of complete copies. Add fixed records such as the calibration packet separately. Count their actual retained copies in the fixed total too. The multiplier c in this expression acts only on the records repeated per attempt.',String.raw`S=c\,n(B+m)+S_{\mathrm{fixed}}`),
      t('Count rejected attempts if the policy retains them. Count derived previews and logs on their own terms. A compression ratio measured on one sparse drawing may say little about the next high-detail chart. Use consistent decimal or binary units.'),
      t('A successful file copy is only part of recovery. Restore a selected synthetic job in a separate analysis context, reproduce the decision from its original settings and check that a later correction did not overwrite the earlier result.')),
    s('Estimate service interruption',
      t('For an observation window of duration H, clip each outage to the observed window. Merge overlapping intervals and sum the durations of the resulting disjoint pieces. If repair and calibration overlap, do not double count the shared period. State whether scheduled work belongs in the agreed definition.',String.raw`A_{\mathrm{observed}}=\frac{H-\left|\bigcup_j I_j\right|}{H}`),
      t('An observed fraction from one shift is descriptive. It does not estimate long-run reliability without a model and representative data. Also distinguish available time from useful output. A station can be running while producing invalid files.'),
      t('Map a replacement to the affected controls. A new camera can change pitch, response latency, brightness, heat and file encoding. Define a reference check, retest scope, authority and explicit return condition before considering the revised configuration supported.')),
    {title:'How long until the queue is current again?',steps:[
      {text:'A simulated archive generates 50 MB of records per minute at a uniform rate. A copy service is unavailable for 12 min, then resumes at 80 MB/min including new arrivals. Its queue was empty when the outage began. Use decimal units.'},
      {text:'At restart 600 MB await copying. Only the difference between service and arrival rates is available to work down that backlog.',
        math:'t_{\\mathrm{clear}}=\\frac{12(50)}{80-50}=20\\ \\mathrm{min}'},
      {text:'The archive catches up 32 min after the outage started. Check by comparing 32 minutes of generation with 20 minutes of copying. If the restored rate merely equaled the arrival rate, the backlog would persist. A service record should distinguish the time a process restarts from the time its copies are current.'}
    ]}
  ],
  worked:[
    ex('Count retained work','A separate block has 36 accepted attempts and three rejections, each 48 MB raw plus 2 MB of associated records. Retain two complete copies and a single 100 MB calibration archive. Find decimal storage.',[
      t('Per attempt the retained data total 50 MB before copying. The two copies take 2 × 39 × 50 = 3,900 MB.'),
      t('The additional fixed archive brings the total to 4,000 MB, or 4 GB.')],
      'Using the 36 accepted jobs would omit the three rejected records.'),
    ex('Merge two outages','During a 300 min observation the service is unavailable from minute 30 to 55 and from minute 50 to 70. Count both types of interruption.',[
      t('The union runs from 30 through 70 for 40 min. The shared five minutes count once.'),
      t('Availability is 260/300 = 86.67%.') ],
      'Timeline endpoints prevent double counting.'),
    ex('Test the replacement argument','The replacement camera has the same sample count but adds 0.18 ms to the exposure midpoint delay at 50 mm/s. Estimate the position change before correction.',[
      t('The extra delay shifts the effective read location by 50 × 0.18 = 9 µm in the direction of travel. If software retains the earlier trigger-based position, reported minus actual X is −9 µm on a forward pass.'),
      t('Update the delay model and independently check position and motion. Retain the old setting for reproducing prior files.')],
      'The matching resolution specification alone cannot establish interchangeability.')
  ],
  practice:[
    discrete(num('Store two full copies of 36 images at 48 MB each, without additional overhead. How many decimal GB are required?','Storage','GB',3.456,.0001,'Use 1,000 MB per decimal GB.',[
      t('36 × 48 × 2 = 3,456 MB = 3.456 GB.')],'Add rejected attempts if the retention policy requires them.'),'bytes'),
    num('One observed 480 min window includes two nonoverlapping periods of unavailability lasting 18 and 12 min. Find observed availability as a percent.','Availability','%',93.75,.001,'Subtract the unavailable minutes before dividing.',[
      t('450/480 = 0.9375, or 93.75%.')],'This describes that observation window.'),
    decide('A replacement has the same connector and pixel count but a new exposure timing mode. What should the service record require?',[
      ['Carry over signoff on the basis of connector fit.','A compatible connector cannot establish event timing.'],['Repeat timing and calibration for the logged change.','The changed interface affects evidence for several requirements.'],['Update exposure settings and discard prior records.','That would destroy reproducibility.']],1,'Trace the exposure midpoint into the registered coordinate.',[
      t('Review latency, position, exposure movement and the downstream effects of changed output.')],'Record the disposition of each affected claim.'),
    num('A 48 MB raw file transfers at a steady payload rate of 6 MB/s. Ignoring all setup and verification delays, how long does transfer take?','Transfer time','s',8,.001,'Divide payload by payload rate.',[
      t('48 MB divided by 6 MB/s gives 8 s.')],'Actual recovery can include several additional steps.')
  ],
  assignment:assignment('Hand the project to a successor','A fictional shift lasts 420 min. Maintenance occupies minutes 120–155 and calibration occupies 145–170. The policy counts both as unavailable. Store two copies of all 40 attempt records of 48 MB plus 1 MB metadata each. A replacement changes line encoding while preserving nominal geometry.',
    ['Compute availability and storage using decimal units.','Write the index for one reproducible released or withheld decision.','Identify affected tests and a recovery rehearsal that can be completed with supplied records.'],[
      t('The union of interruptions is 50 min. Observed availability is 370/420 = 88.095%. Two copies take 2 × 40 × 49 = 3,920 MB or 3.92 GB.'),
      t('Link one attempt to configuration, raw data, reference chart, event definitions, calibration, software revision, decision and unresolved items. Include a human-readable description of units and axes.'),
      t('Replay a known pattern that includes a blank line, alternating extremes and the largest representable value. Predict the decoded sample sequence first. A reversal or packing change can preserve byte count while changing every interpreted value. Check decoding, payload rate, storage, file identity and reader performance. Restore an earlier synthetic case with its original analysis and reproduce its decision without applying the new settings.')]),
  readings:[reading("NASA · Technical management processes","https://www.nasa.gov/reference/6-0-crosscutting-technical-management/",'Identify the technical data needed across a product transition.'),reading("NASA · Configuration management","https://www.nasa.gov/reference/6-5-configuration-management/",'Compare a replacement record with the approved configuration.'),reading("NIST · Assessing product reliability","https://itl.nist.gov/div898/handbook/toolaids/pff/apr.pdf",'Distinguish observed downtime from a prediction about future service.')]
} satisfies Week,study)
