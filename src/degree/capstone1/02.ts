import {discrete,reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case02'

export default withDrive({
  id:'02', title:'Turn a request into a verifiable requirement',
  question:'A scanner writes 24 million samples. Can it tell revision B from revision E?',
  goals:['Specify conditions, a measurable response and a decision rule.','Distinguish coverage and sampling pitch from legibility and geometry.','Link each technical limit to an owner and a way to test it.'],
  needs:['Resolution of a uniformly spaced grid.','Signed differences and absolute error.'],workshop:'12-04',
  onPaper: {
    after:"Define what a pixel represents",
    title:"A fine stroke between two cells",
    ask:"Can a 0.100 mm pitch always detect a 0.060 mm wide black stroke? Model a stationary interior stroke parallel to a cell boundary on a white chart. Use equal cells across 600 mm. Each cell averages exactly over its width. The detector needs at least 40% black in one cell. Find the coarsest pitch from 0.060 to 0.100 mm that works at every alignment, ignoring blur and noise.",
    steps:[
      {text:"At the proposed pitch, a stroke inside one cell gives 60% black there. Split it equally across a boundary and neither neighboring cell reaches the threshold.",
        math:"0.030/0.100=0.30"},
      {text:"Over the stated pitch range the stroke covers positive lengths in at most two cells. The larger share is at least 0.030 mm. Equal splitting attains this lower bound, so it determines the guarantee.",
        math:"\\frac{0.030}{p}\\ge0.40\\quad\\Rightarrow\\quad p\\le0.075\\ \\mathrm{mm}"},
      {text:"At the limiting pitch the 600 mm scan direction needs 8000 equal cells. This is a test of the ideal detector. A person still has to distinguish the actual revision marks under the viewing rule."},
    ],
    verify:"At 0.080 mm pitch a boundary split gives only 37.5% in each cell. At 0.075 mm pitch the two equal shares reach exactly 40%, so the inclusive threshold matters.",
  },
  sections:[
    s('Give each promise its own test',
      t('The charter calls for 36 accepted sheets in 54 usable minutes. The team assigns 18 s to one automatic pass, timed from valid start at rest to parking at the far end with the file verified. Both events must occur. Return belongs to the station clock. Record the 18 s as an allocation that still needs a rationale.'),
      t('Assign identifiers. R1 covers a flat 600 mm by 400 mm facsimile with nominal sample pitch no greater than 0.100 mm along either axis. R2 limits absolute registered X error to 80 µm at every specified fiducial under a frozen calibration. R3 limits object-plane travel during any exposure to 25 µm.'),
      t('R4 is the automatic pass time. R5 limits peak sheet temperature rise from its initial reading to 2 K. R6 requires the designated reader to identify all 12 revision marks unaided on the specified chart under the agreed viewing procedure. Keep first responses distinct from answers after a prompt. R7 requires 36 distinct correctly linked acceptances in the designated 54 min block including review, rework and return. A 90 s average across many blocks cannot establish that every block passes. Use 20–24 °C ambient air, flat surrogates and noncontact imaging throughout. These are fictional project limits.')),
    s('Define what a pixel represents',
      t('Take X along the 600 mm travel and Y across the 400 mm field. With equal cells and one sample at each center, N cells of pitch p cover Np. The first and last centers lie half a pitch inside the edges.',String.raw`N\ge\left\lceil\frac{L}{p_{\max}}\right\rceil,\qquad x_i=(i+\tfrac12)p,\quad 0\le i<N`),
      t('A different convention samples the two endpoints at full pitch. It requires one more sample when the length is an integer multiple of pitch. Freeze the coordinate convention before comparing counts.'),
      t('A blurred edge can fill many cells. Pitch says how often the scene was sampled. Contrast, focus, motion and the reader determine whether the missing stroke survives. Keep the reader trial separate from the file dimension check.')),
    s('Plan for an uncertain boundary',
      t('For a two-sided geometric limit L, record a signed measured error e and a bound b on the remaining measurement error. To demonstrate conformity by the project rule, the entire bounded interval must fit inside the tolerance.',String.raw`|e|+b\le L,\qquad e=x_{\mathrm{reported}}-x_{\mathrm{reference}}`),
      t('An interval wholly beyond one edge demonstrates a failure. An interval crossing the edge leaves a decision open. Keep the rule distinct from a probability statement about the next sheet.'),
      t('Each row in the verification matrix needs an owner, specimen, input range, data record and pass criterion. A new calibration fitted to the test target can conceal the very error the test should expose.')),
    {title:'The difference between an edge and a center',steps:[
      {text:'A trial export lists 6,000 sample centers along the 600 mm direction. The first is at 0.050 mm and the last at 599.950 mm. Someone divides the distance between those two positions by 6,000 and reports a pitch below 0.100 mm.'},
      {text:'Count intervals between centers. There is one fewer interval than there are samples. Divide by that count and put a half cell back at each end.',
        math:'p=\\frac{599.950-0.050}{6000-1}=0.100\\ \\mathrm{mm}'},
      {text:'The cells tile the required width exactly if their spacing is uniform. With only the two endpoints an interior line could still be duplicated and another left out. Pair this geometry check with a line index and a source identifier for every record. Apply the same test in Y.'}
    ]}
  ],
  worked:[
    ex('Specify the file grid','Select the fewest equal cells satisfying R1 over 600 × 400 mm with one center sample per cell.',[
      t('Along X, 600/0.100 = 6,000 cells. Across Y, 400/0.100 = 4,000 cells.'),
      t('The X centers run from 0.050 through 599.950 mm. The first and last Y centers are 0.050 and 399.950 mm. This requires 24 million spatial samples, regardless of the number of color channels. Their separation is 599.900 mm, while the covered cell width totals 600 mm.')],
      'Spacing and coverage require a defined edge convention.'),
    ex('Guard a negative error','A target at 320.000 mm is reported at 319.926 mm with an 8 µm measurement bound. Judge R2 at this point.',[
      t('The signed error is −0.074 mm, or −74 µm. The plausible interval runs from −82 to −66 µm.'),
      t('The lower edge extends 2 µm beyond the tolerance. The point remains unresolved.')],
      'An absolute value taken after adding a positive bound to a negative error would hide this risk.'),
    ex('Split the timing result','From a valid start, parking occurs at 16.6 s and file verification at 18.3 s. Return ends at 32 s. Ignore clock error. Does this pass satisfy R4? Which clock includes the return?',[
      t('R4 ends at the later required event, 18.3 s. It misses by 0.3 s.'),
      t('Return belongs to R7. A short station cycle cannot rescue this R4 result under the current agreement.')],
      'If the 18 s allocation is unhelpful, negotiate a documented change before retesting.')
  ],
  practice:[
    discrete(num('A 385 mm strip is divided into equal cells at most 0.100 mm wide. Take one sample at each cell center. How few samples can cover the strip?','Transverse count','',3850,0,'Cover the complete width with cells.',[
      t('Dividing 385 mm by 0.100 mm gives 3,850 cells. One reading per cell gives a minimum of 3850 samples.')],'The two boundary edges are not extra samples.',[[3851,'That count fits a convention with samples at both endpoints.']]),{count:['sample','samples','cell','cells']}),
    discrete(num('A 500 × 400 mm card is scanned once at one sample per 0.10 mm square cell. How many million samples are in the image? Use decimal millions.','Millions of samples','',20,.0001,'Multiply counts in the two directions, then scale.',[
      t('Count 500/0.10 = 5,000 cells along the long edge and 400/0.10 = 4,000 along the short edge. Their product gives 20 million samples.')],'Color channels can change file size without changing the spatial count.'),'millions'),
    reported(num('R2 allows 80 µm absolute error. A known measurement bound is 9 µm. What is the largest measured error magnitude that establishes a pass?','Guarded threshold','μm',71,0,'Reserve the measurement bound inside the tolerance.',[
      t('The central magnitude must be no greater than 80 − 9 = 71 µm.')],'Equality is allowed by the project rule.'), 'length limit'),
    decide('The full 600 × 400 mm field meets both nominal pitch limits in R1. The designated reader identifies 11 of the 12 revision labels unaided under the agreed procedure. R6 requires all twelve. What should the team record for this trial?',[
      ['R1 passes despite a failure of R6.','The two records address different claims.'],['R6 passes because coverage is complete.','One of twelve required identifications is missing.'],['R1 fails because a mark was missed.','Focus or contrast could be responsible even on a correct grid.']],0,'Check each row against its own observable.',[
      t('Eleven identifications fall short of twelve. Preserve both the image and the response.')],'Do not alter the chart after viewing an unfavorable result.')
  ],
  assignment:assignment('Issue a requirements matrix','Draft R1–R7 for the reference station. In one run a complete position map confirms 6,000 × 4,000 equally spaced cells over the full field, each linked to its own stored sample. Registered errors at two prescribed points are +67 and −77 µm with a 6 µm bound. Start the clock at the valid start from rest. The carriage parks at 16 s and file verification finishes at 17 s. Clock error is negligible. Nothing else has been recorded.',
    ['Write one measurable statement and one evidence source per row.','Classify this run by row and explain whether it covers the full environmental range.','Name three details of the test protocol the team still has to freeze.'],[
      t('R1 meets the nominal grid requirement on the stated field. R2 intervals are [+61,+73] µm and [−83,−71] µm. The first passes at that point. The second straddles −80 µm, so R2 remains unresolved for this run. Retain the chart revision, frozen calibration and signed observations.'),
      t('R4 requires both events. The later one is file verification at 17 s, within the 18 s limit. R3 needs a synchronized motion and exposure record. R5 needs local temperature histories relative to the initial sheet. R6 needs the reader’s unaided response record and R7 the timed list of distinct accepted identifiers including retries. These four rows have no evidence yet. A single run cannot cover the ambient range.'),
      t('Freeze the fiducial map, viewing conditions, event detection and any interpolation used between temperature sensors. Record where each number came from. A time allocation may be changed by review, never by relabeling an existing result.')]),
  readings:[reading("NASA · Technical requirements definition","https://www.nasa.gov/reference/4-2-technical-requirements-definition/",'Look for properties that make a requirement testable and traceable.'),reading("National Archives · Resolution and sampling","https://records-express.blogs.archives.gov/2023/08/22/when-we-say-we-want-resolution-dpi-and-ppi-explained/",'Distinguish spatial sampling from the details a viewer can resolve.')]
} satisfies Week,study)
