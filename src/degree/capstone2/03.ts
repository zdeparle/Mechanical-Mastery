import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case17'

export default withDrive({
  id:'03', title:'Check interfaces before integration',
  question:'A file has exactly 6,000 rows. How could four exposures be missing?',
  goals:['Write invariants for a trigger, exposure and storage chain.','Use timestamps and queue balance to locate lost events.','Design interface challenges that distinguish a component fault from a logging fault.'],
  needs:['Counts, rates and elapsed time.','A specified coordinate convention.'],workshop:'01-03',
  onPaper: {
    after:"Check the queue by conservation",
    title:"A writer waiting for row one",
    ask:"How many waiting slots keep this simulated scan in order? An eight-row replay delivers completed row IDs 0, 4, 2, 3, 1, 7, 6, 5. The writer must commit IDs from 0 through 7 in sequence. The next expected row can go straight to the file. Other arrivals wait. After every arrival commit the longest available consecutive prefix before the next arrival. Compare a second design that stores every arrival in a slot before it can commit.",
    steps:[
      {text:"Start empty. Row 0 goes through. Rows 4, 2 and 3 have to wait because row 1 is missing. Row 1 then unlocks all four rows in order."},
      {text:"Track the number waiting after each complete service step. With direct passage the incoming expected row never occupies a slot.",
        math:"\\begin{array}{c|rrrrrrrr}\\text{arrival}&0&4&2&3&1&7&6&5\\\\\\text{waiting}&0&1&2&3&0&1&2&0\\end{array}"},
      {text:"Three waiting slots suffice with direct passage. Storing first requires a fourth slot when row 1 arrives. The final queue is empty in both successful replays."},
    ],
    verify:"After four arrivals only row 0 is committed. Four minus one confirms the three waiting entries. A three-slot writer that stores first would block row 1, the very row needed to free those slots.",
  },
  sections:[
    s('Assign an identity to each event',
      t('On corrected configuration B2 the position table requests 6,000 exposures, one per 0.100 mm cell. For each request keep a job identifier, target index and position. The simulated sensor returns its accepted request identifier and the completion time. Store a mapping from those events to output rows.'),
      t('A successful job requires a one-to-one correspondence between expected positions, completed exposures and stored rows. The index sets and counts must match. If asynchronous storage reorders packets, reconstruct the required order before the geometry check.'),
      t('A set detects missing identities and a list preserves duplicates. For valid identifiers, the number of repeated entries beyond the first is the list length minus the distinct count.',String.raw`n_{\mathrm{extra}}=n_{\mathrm{rows}}-|\{\mathrm{id}_i\}|`)),
    s('Check the queue by conservation',
      t('Take one interval and count offered arrivals A, completed departures D and discarded entries L in consistent units. Let Q refer to occupied entries at interval boundaries. Account for a reset as an explicit loss if it discards work.',String.raw`Q_{k+1}=Q_k+A_k-D_k-L_k`),
      t('A negative inferred loss contradicts this balance. Look for mismatched boundaries, incompatible units, counter resets or duplicate departure records. A positive residual can indicate lost records or unlogged storage elsewhere. Trace one identifier before assigning the fault to a component.'),
      t('Counts over a whole pass can hide overflow halfway through it. Inspect the maximum occupied queue over time. State whether an event arriving exactly as a departure occurs can use the freed slot.')),
    s('Put timestamps on a common basis',
      t('Compare two clocks using shared events near the start and end. An affine relationship can describe a stable rate difference and offset. Use a third event to challenge linearity.',String.raw`t_B=\alpha t_A+\beta,\qquad \alpha=\frac{t_{B2}-t_{B1}}{t_{A2}-t_{A1}}`),
      t('If B holds the exposure stamp and A holds position, first recover β = tB₁ − αtA₁. Then map with tA = (tB − β)/α before interpolating position. Use the clock units in which the fit was made. Bound synchronization residuals in seconds and convert them to position at the highest local speed.'),
      t('Start with a known event list. Deliberately remove one identity, repeat another and delay a packet in separate simulated trials. Demand a different, traceable observation for each defect. Passing the substitute test does not settle the timing of a real sensor.')),
    {title:'When a clock runs through zero',steps:[
      {text:'A simulated counter advances once per millisecond and returns to zero after 1,024 counts. A request carries tick 1,018 and its reply tick 7. Both use this one uninterrupted counter. An independent trace limits elapsed time to less than 200 ms. Treat events as aligned to ticks.'},
      {text:'Walk six ticks to zero and seven more to the reply. The same interval is the smallest nonnegative remainder of the difference.',
        math:'(7-1018)\\bmod 1024=13'},
      {text:'Discard the trace and 1,037 ms is also consistent with the two tick labels. A reset would add yet another explanation. Preserve the clock range, reset markers and evidence of the elapsed-time limit with the decoded interval.'}
    ]}
  ],
  worked:[
    ex('Separate size and identity','A row list reads 0, 1, 2, 2, 4, 5. Expected indices are 0 through 5. Find the defect.',[
      t('Six rows contain only five distinct indices. Index 2 appears twice and 3 is missing.'),
      t('Check the sensor completion list. If it contains 3 once and 2 once, the defect lies downstream of that recorded boundary or in the recording itself.')],
      'A file-length check alone would report success.'),
    ex('Recover a queue loss','An interval begins with 24 entries and ends with 30. There are 90 offered arrivals and 80 departures.',[
      t('Without losses the queue would end at 34. Rearranging conservation gives L = 24 + 90 − 80 − 30 = 4.'),
      t('Search the event list for discarded identities and confirm both counts refer to the same interval.')],
      'An uncounted in-flight buffer could explain the residual.'),
    ex('Estimate clock drift','Two synchronization pulses register at 0 and 10 s on clock A and at 0.200 and 10.202 s on clock B. Treat these readings as exact. Do the markers alone determine the B reading at A = 6 s? State a timing assumption that permits an estimate and use it.',[
      t('The markers leave the drift between them undetermined. Assume clock B advances at a constant rate relative to A. The rate is then 10.002/10 = 1.0002 and the offset is 0.200 s.'),
      t('The mapped B time is 6.2012 s. Correcting only the offset leaves a 1.2 ms discrepancy at this event.')],
      'At 50 mm/s that discrepancy corresponds to 60 µm of travel.')
  ],
  practice:[
    discrete(num('A stored file has 6,000 rows, each with one valid index from a required set of 6,000. There are 5,996 distinct indices. How many required indices are absent?','Missing indices','',4,0,'Compare the expected set and observed distinct count.',[
      t('Only distinct index values count toward coverage. The difference is 6000 − 5996 = 4 missing indices.')],'There are also four extra copies beyond the first occurrences.'),{count:['index','indices','missing indices']}),
    num('A receiver accumulates data at a net 2 MB/s between t = 0.20 and 0.80 s. Find the increase in decimal MB over that interval.','Backlog growth','MB',1.2,.0001,'Integrate the net rate over the interval.',[
      t('The interval lasts 0.60 s, giving 1.2 MB of growth.')],'The initial backlog must be added for total occupancy.'),
    decide('The sensor log contains every accepted identity once. The file repeats index 20 and omits 21. Which follow-up best localizes the discrepancy?',[
      ['Trace the accepted IDs through writer input and file indices.','This brackets the first inconsistent boundary.'],['Increase exposure and compare the signal levels for both rows.','Signal level alone cannot explain identity mapping.'],['Compare the camera trigger count with the final row count.','The row count concealed the failure.']],0,'Follow index 21 through each recorded boundary.',[
      t('Keep the same test input and compare independent observations at adjacent interfaces.')],'Check that the logger itself did not drop or relabel a record.'),
    num('Position triggers are 0.100 mm apart at 50 mm/s. Find the available time between successive requests.','Request interval','ms',2,.0001,'Divide spacing by speed.',[
      t('0.100/50 = 0.002 s = 2 ms.')],'A downstream stage may have longer latency if its throughput and buffering support overlap.')
  ],
  assignment:assignment('Prove that the logger can catch a loss','On one B2 replay, 6,000 valid requests produce 6,000 unique camera completions. The writer starts empty, receives 6,000 entries, records 5,998 departures and ends empty. Every one of the 6,000 stored rows has a valid identity. There are 5,998 distinct identities. Assume a single queue with no hidden stages for the calculation.',
    ['Close the event balance and distinguish what the counts prove from what they suggest.','Design three injected traces with predicted outcomes.','Specify how the station should treat the job and what evidence survives recovery.'],[
      t('Two arrivals have no recorded departure. If the departure counter covers every exit and the arrival count is reliable, two entries were lost. A logger that missed two departures could produce the same counts. The file itself has two copies beyond first occurrences and lacks two expected identities. If every departure creates exactly one row, 5,998 departures cannot yield 6,000 rows. Trace the two extra writes, verify the departure counter and compare row identities with those accepted. Until the event records agree, the totals cannot tell us where the two identities went missing.'),
      t('First omit request 21. Expect 5,999 distinct entries and a missing-index flag. Next delay 21 until just after 22 but within the allowed arrival window. Expect all 6,000 identities and an order correction. Finally substitute 20 for 21. Expect 6,000 entries, 5,999 identities and simultaneous duplicate and missing-index flags. Reject the first and last cases. A permitted reordering should be corrected and verified against the complete position map.'),
      t('Keep the job unaccepted and preserve the original trace, row map, analysis version and fault indication. A replacement scan receives a new attempt identifier linked to the same sheet.')]),
  readings:[reading("NASA · Product verification","https://www.nasa.gov/reference/5-3-product-verification/",'Look for methods that test an interface before the whole system is available.'),reading("NASA · Technical planning","https://www.nasa.gov/reference/6-1-technical-planning/",'Identify the records and special test resources a replay needs.')]
} satisfies Week,study)
