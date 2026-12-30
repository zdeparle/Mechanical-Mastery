import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case16'

export default withDrive({
  id:'02', title:'Inspect parts and resolve nonconformances',
  question:'Two pads pass individual inspection. Can the team install them as a pair without checking the angle they create?',
  goals:['Compare individual and assembly requirements.','Guard a measured difference against bounded errors.','Choose a traceable disposition for discrepant hardware records.'],
  needs:['A common datum plane.','Small-angle geometry and signed residuals.'],workshop:'12-01',
  sections:[
    s('Preserve the observation',
      t('The fictional receiving report lists two nominally equal pads supporting the optical mount. Record the drawing revision, serials, environmental state, seating procedure, reference surface and raw readings. Keep the discrepancy record independent of any later correction.'),
      t('A nonconformance report should say which requirement is at issue and what was observed. It need not speculate about the cause. An incomplete measurement can justify a hold without establishing a defective part.'),
      t('Separate individual feature tolerances from the installed matching rule. If the drawing requires both, a good match cannot waive an incorrect feature. The design authority would need to approve any departure with evidence of its implications.')),
    s('Form the quantity that matters',
      t('Write measured deviations from nominal as a and b with individual residual error bounds uA and uB. If unknown errors can align adversely in subtraction, the magnitude of the true difference lies between two nonnegative values.',String.raw`d_{\min}=\max(0,|a-b|-u_A-u_B),\quad d_{\max}=|a-b|+u_A+u_B`),
      t('For independent bounded errors, first form the signed difference a − b with allowance ±(uA + uB). If that interval crosses zero, equal true heights are possible. This explains the zero floor in the magnitude formula. A shared additive offset cancels in a difference taken on the same basis. Remove it from the difference budget only with evidence of the common measurement state. A setup drift between readings might mimic a real mismatch.'),
      t('For supports separated by L, a sensitive offset h sees approximately |h| times the slope. The installed allowance may be much smaller than either pad height tolerance.',String.raw`|e|\simeq \frac{|h|}{L}d`)),
    s('Give each item a disposition',
      t('For a maximum permitted difference D, accept automatically when dmax ≤ D. When dmin > D the result establishes a violation under the model. A straddling interval calls for more information. Use a more informative measurement or seek a controlled disposition.'),
      t('A proposed rework returns the design to a defined requirement and needs reinspection. A concession accepts a specific departure under explicit authority and scope. Replacing a component requires checking what changes in the assembly and in the service record.'),
      t('Matching pairs can reduce variation in an assembled feature. Record pair identifiers and forbid an unexamined swap in the case record. Count this as a change to the service concept if staff had expected interchangeable spares.')),
    {title:'A common zero error can cancel in one decision',steps:[
      {text:'Two received pads read +7 and −3 µm from nominal. Their gauge has one fixed zero error of at most 4 µm over both readings. Residual errors can be as large as 1 µm on each reading, with either sign. In this separate exercise the mismatch limit is 12 µm and each absolute deviation must stay within 10 µm.'},
      {text:'Subtract the two measurement equations. The same zero error appears with opposite signs. The possible difference ranges from 8 to 12 µm.',
        math:'(7-z-r_A)-(-3-z-r_B)=10-r_A+r_B'},
      {text:'The pair meets the mismatch rule on this model. The first pad alone could be 12 µm above nominal, so its individual result remains open. A second gauge setting between readings would also reopen the mismatch decision. Check for a zero reset in the history.'}
    ]}
  ],
  worked:[
    ex('Separate three outcomes','The permitted pad mismatch is 16 µm. Each reading has a 2 µm residual bound. Compare measured differences of 11, 15 and 22 µm.',[
      t('The possible differences are 7–15, 11–19 and 18–26 µm respectively.'),
      t('The first passes, the second stays open and the third exceeds the limit throughout its interval.')],
      'A hold and a demonstrated violation require different follow-up.'),
    ex('Use the common reference','Each pad measurement includes exactly the same 5 µm zero shift and a separate unknown error bounded by 1 µm. The recorded difference is 13 µm.',[
      t('Write each reading as true height plus common zero plus residual. Subtract to cancel the common term.'),
      t('The difference can be as large as 13 + 1 + 1 = 15 µm. Individual heights still need the zero correction.')],
      'Rezeroing between parts can break the common-offset argument.'),
    ex('Test a substitute','The installed mismatch bound is 14 µm across 175 mm. The original 80 mm lever arm changes to 120 mm. The assigned contribution is 8 µm.',[
      t('Original contribution is 80 × 14/175 = 6.4 µm. The new value is 120 × 14/175 = 9.6 µm.'),
      t('At the 120 mm offset the largest allowable mismatch falls to 8 × 175/120 ≈ 11.67 µm. The existing 14 µm bound is insufficient to clear the substitute.')],
      'This change affects the measurement loop even if the pads fit mechanically.')
  ],
  practice:[
    num('The two relative heights are reported as +12 and −3 µm. Separate measurement errors can each reach 2 µm. Find the largest possible absolute difference.','Upper difference','μm',19,.001,'Subtract the signed readings and add both residual bounds.',[
      t('The largest separation puts the high point at +14 µm and the low one at −5 µm. The difference is 14 − (−5) = 19 µm.')],'The two readings lie on opposite sides of nominal.',[[15,'This omits uncertainty in the difference.']]),
    reported(num('Individual height deviation is allowed up to 8 µm in magnitude. Bound the measurement error by 2 µm. What is the largest measured magnitude for automatic acceptance?','Acceptance threshold','μm',6,0,'Keep the entire possible interval inside the specification.',[
      t('8 − 2 = 6 µm.')],'Values above this may require additional evidence.'), 'length limit'),
    num('Measured mismatch is exactly 18 µm across 180 mm supports. Estimate the position effect at a sensitive offset of 90 mm.','Tilt contribution','μm',9,.001,'Scale mismatch by the offset-to-span ratio.',[
      t('The ratio is 0.5, giving 9 µm at the optical point.')],'This estimate uses the small-angle model.'),
    decide('A matched pair meets its alignment rule, but one pad violates a mandatory individual size tolerance. What action is justified?',[
      ['Use the assembly check to clear the size result.','Both requirements remain in force.'],['Accept any later replacement of the same nominal size.','The observed pairing does not justify a future swap.'],['Hold the pad for a documented resolution.','The feature requirement still applies. Record any rework, replacement or authorized concession separately from the alignment result.']],2,'Identify which requirement the assembly check actually tested.',[
      t('Preserve the match result as evidence for the review. It cannot amend a drawing.')],'Any departure needs a bounded scope.')
  ],
  assignment:assignment('Write the receiving report','Pad deviations are A +5, B −5 and C +9 µm with independent residual bounds of 1 µm each. Individual magnitude must be at most 8 µm and installed mismatch at most 12 µm. Supports are 180 mm apart, optical offset 90 mm. Consider pairings A–B and A–C.',
    ['Classify the three individual measurements and both matching results.','Compute each conservative tilt contribution.','Write an action for each proposed pair and a service restriction if matching replaces interchangeability.'],[
      t('A and B reach at most 6 µm individually. C spans +8 to +10 µm, leaving its status open because equality is allowed.'),
      t('A–B has upper mismatch 12 µm and A–C has 6 µm, giving at most 6 and 3 µm of mapped error. The better matched pair includes the unresolved pad.'),
      t('A–B can proceed on these checks. Hold C pending a new measurement with a tighter bound. A measured deviation that stays at +9 µm cannot establish acceptance even with a smaller bound. With a 0.5 µm bound it would confirm a violation. If the design later accepts matched sets only, preserve pad identities and require a new alignment decision after substitution.')]),
  readings:[reading("NASA · Product realization","https://www.nasa.gov/reference/5-0-product-realization/",'Trace a nonconforming observation into verification or rework.'),reading("NIST · Measurement process characterization","https://www.itl.nist.gov/div898/handbook/toolaids/pff/mpc.pdf",'Review how a common measurement reference can affect a difference.')]
} satisfies Week,study)
