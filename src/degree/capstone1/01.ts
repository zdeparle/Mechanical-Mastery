import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case01'

export default withDrive({
  id:'01', title:'Define the need and the people affected',
  question:'An archive asks for a faster scanner. Why might doubling the carriage speed save only six minutes in a morning?',
  goals:['Draw a system boundary around the service a client needs.','Convert a queue and a staffing limit into a time budget.','Keep observations, assumptions and proposed design choices distinguishable.'],
  needs:['Elapsed time and rates.','The difference between a measured quantity and a model input.'],workshop:'01-01',
  sections:[
    s('Begin with the drawing',
      t('A fictional archive has a backlog of engineering drawings. On one of them the difference between revisions B and E is a short pencil stroke. A fast image that loses that stroke sends the reader to the wrong machine. The clerk needs a searchable identifier and the technician needs a legible revision. Both can reject a scan.'),
      t('Your two-term project is to develop and review a system for this job. Follow the reference case or carry a competing design alongside it. Keep a dated design notebook with one decision, its evidence and an open question after each assignment. Preserve rejected options. You will need one in the second term.'),
      t('Use the supplied fictional records and calculations. All drawings in the exercises are expendable flat facsimiles. No access to originals, purchases or powered equipment is needed. A paper design can support a prediction. Only representative evaluation could establish how real people and materials respond.')),
    s('Follow one sheet all the way through',
      t('Start when a sheet reaches the station. End with the sheet returned and a correctly linked image accepted. Outline the actions between those events. Ask who waits when a filename collides, a corner lifts or a faint mark requires another pass. Include review time in the same clock as loading.'),
      t('For a single serial station with available time H and required accepted count N, the average occupied time per accepted sheet has a ceiling. Include time spent on rejected attempts in the numerator.',String.raw`\bar t_{\mathrm{allowed}}=\frac{H}{N},\qquad \bar t_{\mathrm{observed}}=\frac{T_{\mathrm{occupied}}}{N_{\mathrm{accepted}}}`),
      t('The quotient is a resource budget. It cannot say that every job takes that long or that a queue will clear every morning. Record the mix of drawings and the treatment of setup, breaks and rework.')),
    s('Separate the interview from the inference',
      t('The operator says the carriage feels slow. Translate that statement into competing explanations. Perhaps the return takes too long. Perhaps review cannot begin until file conversion ends. A timestamp at each handoff can distinguish those explanations.'),
      t('For a serial process with moving time M and remaining time B, a speed multiplier r on the moving part gives an upper estimate of improvement if acceleration and rework stay unchanged.',String.raw`t_{\mathrm{new}}=B+M/r,\qquad \Delta t=M(1-1/r)`),
      t('Ask the custodian which contact is permitted, the reader which marks matter and the operator how a failed attempt is recovered. Record unresolved questions under the name of the role that can answer them. An imagined reply is a hypothesis.')),
    {title:'When a faster head leaves a longer queue',steps:[
      {text:'In a scheduling exercise, the first file arrives after 40 s. Another arrives every 40 s after that. A separate reader takes 70 s to check each one, in order. There is room to wait and the two jobs never compete for the same person.'},
      {text:'The second file arrives at 80 s while the reader is busy until 110 s. Its check ends at 180 s. Call the arrival and finish of file i by the names Aᵢ and Fᵢ. Start with the reader free at time zero.',
        math:'F_i=\\max(A_i,F_{i-1})+70,\\qquad F_0=0'},
      {text:'The last of 36 checks ends at 2,560 s. Halve the acquisition interval, including the wait for the first file, and the last check ends at 2,540 s. The reader gains only 20 s on the block. At the instant the last file arrives, the number still waiting has grown. Count that queue before proposing a smaller storage area.'}
    ]}
  ],
  worked:[
    ex('Put a ceiling on the benefit','A batch of 36 sheets currently needs 20 s of constant-speed scanning and 100 s of other serial work per sheet. What can a twofold speed increase save?',[
      t('Scanning falls to 10 s. Total time per sheet becomes 110 s.'),
      t('The batch saves 36 × 10 = 360 s, or 6 min. Even instantaneous scanning would leave 60 min of other work.')],
      'A 54 min target also requires a change outside the scan.'),
    ex('Count what the archive receives','A single station is occupied continuously for 30 min over 20 attempts on different sheets. Two are rejected and one other image is linked to the wrong sheet. The three exceptions are distinct. Find occupied time per accepted sheet.',[
      t('Accepted count is 20 − 2 − 1 = 17. The wrongly linked image cannot serve the reader.'),
      t('Divide 1,800 s by 17 to get 105.9 s per accepted sheet.')],
      'The tempting 90 s describes time per attempt.'),
    ex('Ask whether two clocks overlap','A file needs 14 s to convert. Returning the carriage takes 12 s. Both begin at the end of acquisition and both must finish before the next step. Assume independent resources. How long does this joint step take, and how would the result change if conversion had to finish first?',[
      t('The next step waits for the slower activity, so the joint interval is 14 s.'),
      t('If one interlock forced conversion to finish before return, the interval would grow to 26 s.')],
      'A timeline exposes which timing assumption the estimate needs.')
  ],
  practice:[
    {
      ...num('The archive gives one station 54 min of usable time and requires 36 accepted sheets. Find the largest allowable average time per accepted sheet.','Time budget','s',90,0,'Convert the window to seconds first.',[
        t('The station has 54 × 60 = 3240 s. Sharing this time among 36 accepted sheets leaves an average budget of 3240/36 = 90 s.')],'At this mean the whole window is occupied.',[[1.5,'That is the time in minutes.']]),
      context:'specified limit',limitFeedback:{
        below:'This mean leaves some of the 54 minutes unused. Find the mean that uses the whole block.',
        above:'At this mean, 36 accepted sheets take longer than the available 54 minutes.',
      },
    },
    discrete(num('A pilot run covers 40 different sheets, each attempted once. Exactly 80% yield a correctly linked image meeting every check. How many distinct accepted sheets enter the productivity calculation?','Accepted sheets','',32,0,'Use only the attempts meeting all checks.',[
      t('The record contains 40 × 0.80 = 32 accepted sheets.')],'The other eight attempts used station time too.'),{count:['sheet','sheets','accepted sheets']}),
    decide('An operator suggests buying a faster motor because a job feels slow. Which record most directly tests the proposed explanation?',[
      ['The highest motor speed available for this carriage.','A catalog misses other parts of the job.'],['Per-job times from carriage travel through file review.','Matched events show how much of the occupied interval the motor could change.'],['A daily count of jobs still waiting at noon.','A queue alone cannot identify its cause.']],1,'Find the fraction of time exposed to the proposed change.',[
      t('Observe the handoffs before attributing the delay to a component.')],'Keep unusually slow jobs in the record.'),
    num('At a second station the operator reduces the mean time per accepted sheet from 108 s to 72 s. All jobs run in sequence. How many minutes does the operator save on a batch of 30 accepted sheets?','Batch reduction','min',18,.001,'Sum the time saved on all sheets.',[
      t('Each sheet saves 108 − 72 = 36 s. The batch saves 30 × 36 = 1,080 s = 18 min.')],'The batch time drops from 54 min to 36 min.')
  ],
  assignment:assignment('Write the project charter','The custodian allows only expendable flat facsimiles in development. The operator has 54 usable minutes for 36 accepted images. The reader must distinguish 12 marked revision details on a 600 × 400 mm test drawing. Today a typical uninterrupted job takes 24 s to load, 20 s to acquire, 16 s to return and 60 s to review and file, all serial. Rework has yet to be observed.',
    ['Draw a one-sheet timeline and a boundary around the proposed service.','Write one outcome for each role and two questions the figures cannot settle.','Estimate the best possible gain from faster acquisition alone. Start a list of assumptions to revisit.'],[
      t('A charter could require the custodian’s flat expendable facsimiles, a record of 36 distinct linked acceptances in the operator’s 54 min block and correct identification of all 12 marks by the designated reader. The serial baseline reaches the end of loading at 24 s, acquisition at 44 s, return at 60 s and filing at 120 s. Even eliminating acquisition entirely saves only 36(20) = 720 s per batch. The remaining 100 s per sheet requires 60 min, six minutes more than the available block before rework.'),
      t('Propose a trial that timestamps review and filing separately and records which marks are missed. Check whether return can overlap processing without imposing a second job on the operator.'),
      t('Keep preservation of original documents outside the claim. Ask which reader judges a mark and how to handle a correctly imaged sheet linked to an incorrect identifier. Carry the decisions forward with the dated charter.')]),
  readings:[reading("NASA Systems Engineering Handbook · Fundamentals","https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/",'Locate the distinction between stakeholder expectations and technical work.'),reading("MIT 2.009 · Product engineering process","https://www.ocw.mit.edu/courses/2-009-product-engineering-process-fall-2021/",'Compare the sequence of decisions with the milestones in a product engineering course.')]
} satisfies Week,study)
