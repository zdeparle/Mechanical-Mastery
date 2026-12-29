import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case26'

export default withDrive({
  id:'12', title:'Validate the workflow with representative users',
  question:'The scanner meets its drawing requirements. Why might a technician still choose the wrong revision?',
  goals:['Distinguish verification of a technical feature from validation of a service.','Design a counterbalanced comparison with realistic difficult cases.','Measure successful service and report the limits of a fictional study.'],
  needs:['Paired differences and sampling units.','The R6 reader criterion and R7 batch definition.'],workshop:'12-04',
  onPaper: {
    after: 'Respect differences between people',
    title: 'Two reviewers switch workflows',
    ask: 'How much of the apparent saving comes from practice? Two reviewers perform matched, successful tasks. Reviewer 1 takes 80 s with the old workflow and then 60 s with the new one. Reviewer 2 takes 74 s with the new workflow and then 78 s with the old one. Assume common additive effects of workflow and practice. Ignore random variation and any method-specific carryover.',
    steps: [
      {
        text: 'Use old time minus new time for both reviewers. The observed savings are 20 s and 4 s. The second run favors the new method for reviewer 1 and the old method for reviewer 2.',
      },
      {
        text: 'Let d be the saving from the workflow and p the saving from practice. Reversing order changes the sign of the practice term in the comparison.',
        math: 'd+p=20\\ \\mathrm s,\\qquad d-p=4\\ \\mathrm s',
      },
      {
        text: 'Average the two differences to obtain d = 12 s. Half their difference gives p = 8 s. Running the old method first for everyone would have credited the new method with both effects.',
      },
    ],
    verify:
      'Remove the 8 s speedup from each second run by adding it back. The adjusted comparisons are 80 − 68 and 86 − 74 s. Two reviewers cannot establish that this common effect holds across other roles or failed tasks.',
  },
  sections:[
    s('Give the reader a real task',
      t('At the final review the technician must find the revision mark associated with a particular sheet. The archive clerk must retrieve the correct file. A sharp image with the wrong link can defeat both tasks. The engineering record therefore needs evidence about the image, its identity and its use.'),
      t('In this teaching case the participants and readings are fictional. Design a protocol for representative roles on facsimiles. Disclose simulated evidence in the report. A genuine user study would require actual representative participants, appropriate consent, access arrangements and review.'),
      t('Define success before the exercise. For the chart, use a reference key withheld from the reader and score all twelve marks. For a service block, count distinct correctly associated sheets that pass review within the available wall-clock interval.')),
    s('Make misleading success visible',
      t('Separate the first response from the response after a hint or a second acquisition. An assisted correction can reveal a useful recovery path. It does not demonstrate unaided recognition on the first attempt.'),
      t('Record the number of first-pass successes, accepted jobs after recovery, rejected attempts and unresolved identities. Two ratios with different denominators answer different questions.',String.raw`Y_1=\frac{N_{\mathrm{first\ pass}}}{N_{\mathrm{jobs\ started}}},\qquad Y_a=\frac{N_{\mathrm{accepted}}}{N_{\mathrm{attempts}}}`),
      t('Use an opaque job ID that the independent scorer can reconcile against the manifest. A filename that repeats the correct revision could turn a reading test into a lookup. Vary the order of prompts as well. Include similar revision letters, faint strokes, duplicate base numbers and interrupted jobs. Keep the designated key independent of the people scoring the interface.')),
    s('Respect differences between people',
      t('For a comparison of two workflows, use matched batches and counterbalance which method appears first. Within a reviewer compute the time saved on comparable successful outcomes. Keep a separate count of one-sided failures and unfinished tasks. Dropping these cases silently could make a fast but error-prone workflow appear better. A time saved by skipping a required check is a protocol failure.'),
      t('If each reviewer contributes one paired difference, the reviewer-level mean gives each person equal weight. Weighting every mark equally answers a different question when people complete different numbers of marks.',String.raw`\bar d=\frac1r\sum_{j=1}^{r}(T_{j,\mathrm{old}}-T_{j,\mathrm{new}})`),
      t('Report the spread, order and task mix. One reviewer reading hundreds of marks does not sample hundreds of independent reviewers. State the roles and conditions left unrepresented.')),
    {title:'A correct file can still reach the wrong drawing',steps:[
      {text:'A rehearsal shows 36 different sheets and 36 different accepted filenames. Two links are transposed. A reviewer repairs only the link from sheet A to file A. Sheet B still points to file A. No new exposure was needed.'},
      {text:'Count direct matches to the reference list. Before the repair 34 associations were correct. After it 35 are correct. The duplicate reference to file A leaves file B unclaimed.'},
      {text:'The repaired list is still short of 36 correct associations. Complete the second link, repeat the uniqueness and content checks, then verify the time of the last valid acceptance. A correction after the designated block belongs in the recovery record. It cannot add a success to that block.'}
    ]}
  ],
  worked:[
    ex('Compare two yields','A station starts 36 jobs. Thirty-three pass immediately. Three each need one repeat and then pass. Find first-pass yield and accepted jobs per attempt.',[
      t('First-pass yield is 33/36 = 91.67%. Total attempts are 39.'),
      t('Accepted jobs per attempt are 36/39 = 92.31%. The completed job count is 36.')],
      'Neither percentage establishes completion inside the time window.'),
    ex('Evaluate a missed revision','A reader gets eleven marks unaided and the twelfth after the examiner identifies the relevant corner. The agreed trial requires twelve unaided identifications.',[
      t('Record the first result as 11/12 and the assisted recovery separately.'),
      t('The designated trial misses R6. The added cue suggests a possible interface change requiring a fresh comparison.')],
      'Do not count a hint learned on this chart as evidence on a new chart.'),
    ex('Find a divergent experience','Three fictional reviewers save 12, 10 and −7 seconds per matched task with the proposed interface. Compute the mean.',[
      t('The sum is 15 s, giving a mean saving of 5 s.'),
      t('The third reviewer became 7 s slower. Investigate task mix, order, accessibility and incorrect selections before recommending a universal change.')],
      'The mean can hide a burden shifted to one role.')
  ],
  practice:[
    num('Forty distinct jobs begin. Thirty-six are accepted on their first attempt. Find first-pass yield as a percentage.','First-pass yield','%',90,.001,'Use jobs started as the denominator.',[
      t('36/40 = 0.90, or 90%.')],'A successful retry does not change the first result.'),
    num('A completed block uses 3,180 s including review and rework. It produces 36 unique accepted sheets. Find elapsed time per accepted sheet.','Service time','s',88.33333333,.001,'Divide the wall-clock interval by the accepted count.',[
      t('3,180/36 = 88.333 s approximately.')],'The block fits within 54 min.'),
    decide('One engineer reads the same chart ten times in the same order. What conclusion is least supported?',[
      ['The result extends to new operators and drawings.','People and drawings were both held fixed.'],['The record describes the observed attempts on this chart.','That is the population directly observed.'],['Order and familiarity might affect later attempts.','Repeated exposure makes this a reasonable concern.']],0,'Identify the independent people and materials represented.',[
      t('Use different matched charts and representative roles to study transfer.')],'Repeated trials on one case can still help study within-person consistency.'),
    num('Four reviewers save 12, −8, 6 and −2 seconds on matched tasks using the new workflow. Find the equally weighted mean saving.','Mean saving','s',2,.001,'A negative saving is a slowdown.',[
      t('(12 − 8 + 6 − 2)/4 = 2 s.')],'Two of four reviewers were slower.')
  ],
  assignment:assignment('Judge a validation rehearsal','The B3 simulated block ends at 53 min 20 s with 36 images labeled accepted after 39 attempts. An audit finds one wrong sheet association and no replacement. The other 35 have distinct verified identities and satisfy all remaining checks. The time includes all station work and return. On a separate designated chart, the reader identifies 11 of 12 marks unaided and all 12 after a cue. The requirements specify correct identity and unaided reading.',
    ['Recompute the accepted count and service time per accepted sheet for the observed block.','Classify R6 and whether this record demonstrates R7.','Propose a revised trial that could reveal identity and legibility problems independently.'],[
      t('The observed block lasted 3,200 s. Only 35 correctly associated images count, giving 3,200/35 ≈ 91.43 s per accepted sheet. The audited yield per attempt is 35/39 ≈ 89.74%. The first-pass yield is unknown because the summary does not identify which attempts were retries. The record has no thirty-sixth accepted image.'),
      t('R6 fails the unaided condition. The block does not demonstrate R7. Forty seconds remained in the window, so do not infer an impossible recovery from this truncated record alone.'),
      t('For the identity check, compare source and stored IDs with an independent manifest even when all marks are legible. For the reading check, use images whose associations were verified separately, matched unseen charts with randomized IDs and a withheld reference key. Counterbalance workflow order across representative roles. Log correction time and preserve first answers separately from recoveries.')]),
  readings:[reading("NASA · Product validation","https://www.nasa.gov/reference/5-4-product-validation/",'Identify the audience and operational setting for a validation claim.'),reading("National Archives · Digitization quality management","https://records-express.blogs.archives.gov/2023/05/30/digitizing-records-quality-management/",'Decide what quality checks extend beyond the physical capture step.')]
} satisfies Week,study)
