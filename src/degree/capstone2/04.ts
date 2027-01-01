import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case18'

export default withDrive({
  id:'04', title:'Calibrate the measurement chain',
  question:'The fitted scale is accurate at both ends of a rail. Why does a target halfway along still miss its reference?',
  goals:['Fit a linear indication model and invert it in the correct direction.','Use independent standards to detect curvature and drift.','Report the uncertainty ingredients of a corrected coordinate.'],
  needs:['Least squares and residuals.','A distinction between calibration and evaluation observations.'],workshop:'12-04',
  onPaper: {
    after:"Carry the correction into the bound",
    title:"Calibration lines through one fixed point",
    ask:"Does the independent scanner mark at 350.000 mm clear an 80 μm absolute error limit? Every admissible calibration y = a + bx passes exactly through (300.000, 300.030) mm. The dimensionless slope lies between 0.9998 and 1.0002. Indication y for this mark lies from 350.091 to 350.099 mm. Treat all slope and indication combinations as possible. Use the entire corrected interval.",
    steps:[
      {text:"Moving the slope also moves the intercept. Write the corrected estimate relative to the common point, keeping all lengths in mm.",
        math:"a=300.030-300b,\\qquad \\hat x=300+\\frac{y-300.030}{b}"},
      {text:"The numerator is positive, so the smallest position uses the lowest indication and highest slope. Convert the signed residual to μm after subtracting the exact reference.",
        math:"\\begin{aligned}e_{\\min}&=1000\\left(\\frac{50.061}{1.0002}-50\\right)\\\\e_{\\max}&=1000\\left(\\frac{50.069}{0.9998}-50\\right)\\end{aligned}"},
      {text:"Rounding the endpoints outward gives +50.98 to +79.02 μm. The full interval clears the limit at this mark."},
    ],
    verify:"Pairing the smallest intercept, −0.030 mm, with the smallest slope predicts about +199 μm error at the high indication. That line would indicate 299.910 mm at the fixed point, so it was never admissible.",
  },
  sections:[
    s('Choose the direction of the fit',
      t('For the B2 reference system a chart supplies object position x in millimetres. An image estimator reports y on its internal scale. Treat reference uncertainty as small compared with variation in y for this introductory fit. Model indication as y = a + bx + ε.'),
      t('Minimize the sum of squared vertical residuals. Write each vertical residual as yᵢ − a − bxᵢ. Setting the intercept derivative of the squared sum to zero makes their sum vanish, so a = ȳ − b x̄. The slope derivative makes the sum of xᵢ times residual vanish. Substitute into the slope equation to obtain the centered regression.',String.raw`\hat b=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad \hat a=\bar y-\hat b\bar x`),
      t('A future measurement gives an indication, so recover the physical coordinate by inversion. Swapping the regression axes generally gives a different estimate when there is scatter. If both scales have appreciable uncertainty, justify an errors-in-variables treatment.')),
    s('Inspect the shape left behind',
      t('Use the same frozen coefficients for every evaluation point. Compute the reported coordinate and keep the signed residual in object units.',String.raw`\hat x=\frac{y-\hat a}{\hat b},\qquad e=\hat x-x_{\mathrm{ref}}`),
      t('A linear trend can suggest a scale mismatch. A bowed residual can suggest distortion or flexure. A step with order may reflect a reset. None of these patterns alone proves its cause. Plot residual against position, time and approach direction.'),
      t('One reading at each of two distinct standards determines a line exactly and leaves no residual degrees of freedom. Repeated observations at the same two positions can estimate repeatability, but an interior standard is needed to challenge curvature between them. Reserve other positions and duplicate readings. A target with unknown placement cannot serve as its own independent truth.')),
    s('Carry the correction into the bound',
      t('For small perturbations differentiate the inverse relationship. Both offset and slope uncertainty matter. The slope term increases with distance from the chosen origin.',String.raw`d\hat x=\frac{dy-d\hat a-\hat x\,d\hat b}{\hat b}`),
      t('With known bounds use the sum of absolute contributions as a first-order screen. For a standard uncertainty calculation include covariance, especially between estimated slope and intercept. Near a zero slope the inverse is unstable.'),
      t('Record when the scale was checked, which version of the correction was loaded and which check standard remained separate. If a check indicates drift, identify the last supported interval and quarantine the affected comparison records.')),
    {title:'Check the end of the scale without linearizing',steps:[
      {text:'An independent mark is at 500.000 mm. The calibration relation is y = a + bx. Indication y lies between 500.090 and 500.100 mm, offset a between 0.010 and 0.020 mm and positive slope b between 1.0001 and 1.0002. Use the full rectangular range of these inputs.'},
      {text:'Increasing y raises the inverse estimate. Increasing either a or b lowers it here because y − a is positive. Evaluate the two extreme corners.',
        math:'\\frac{500.090-0.020}{1.0002}\\le x\\le\\frac{500.100-0.010}{1.0001}'},
      {text:'Relative to the mark, the possible error lies inside −30 to +40 µm after outward rounding. This mark clears an 80 µm limit under the stated bounds. A rectangular enclosure can be conservative when the fitted offset and slope are coupled. Keep the original fit and calibration range available.'}
    ]}
  ],
  worked:[
    ex('Invert a two-point scale','Reference positions 0 and 500 mm indicate 0.020 and 500.120 mm. Assume an affine response between those positions. Correct an indication of 300.080 mm.',[
      t('The offset is 0.020 mm. Slope is (500.120 − 0.020)/500 = 1.0002.'),
      t('Corrected position is (300.080 − 0.020)/1.0002 = 300.000 mm.')],
      'Forward substitution returns the original indication.'),
    ex('Detect a hidden bow','An endpoint calibration gives zero residual at X = 0 and 600 mm. Reserved positions at 150, 300 and 450 mm have residuals +55, +86 and +54 µm. Comparison bound is 4 µm.',[
      t('At the midpoint even the smallest possible residual is 82 µm. The 80 µm criterion is violated there.'),
      t('The roughly symmetric pattern motivates a curvature investigation. Repeat in reverse order to distinguish position dependence from time drift.')],
      'Refitting the failed midpoint requires another independent evaluation set.'),
    ex('Compare error terms','At x ≈ 400 mm and b ≈ 1, indication and intercept perturbations are bounded by 3 and 4 µm. Slope variation is bounded by 15 parts per million. Estimate a first-order position bound.',[
      t('Slope contributes about 400 × 15 × 10⁻⁶ mm = 6 µm.'),
      t('The magnitude sum is about 3 + 4 + 6 = 13 µm before any separate reference contribution.')],
      'Report the linearization and avoid counting the same reference error twice.')
  ],
  practice:[
    num('On an ideal calibration y = 0.030 mm + 1.0005x with x in mm, a new indication is 100.080 mm. Find the corrected position.','Position','mm',100,.00001,'Subtract the offset then divide by the slope.',[
      t('(100.080 − 0.030)/1.0005 = 100.000 mm.')],'The forward indication exceeds the corrected coordinate.'),
    num('A reserved mark at 250.000 mm reports 250.040 mm after correction. Give the signed residual, reported minus reference.','Residual','μm',40,.001,'Subtract in millimetres and convert.',[
      t('The residual is +0.040 mm = +40 µm.')],'A positive residual places the reported point farther along X.'),
    decide('Two distinct standards define a line exactly. Which observation most directly challenges its adequacy across the travel?',[
      ['Recalculate the two fitted residuals at full precision.','They are fixed by the fit.'],['Retest fresh standards across the field in varied order.','New positions can reveal curvature and repeated checks can expose drift.'],['Retain extra slope digits when converting position.','Numerical display cannot expose model discrepancy.']],1,'Look for data absent from the parameter fit.',[
      t('Keep the coefficients fixed while observing additional references.')],'Retain the original order and timestamps.'),
    reported(num('Two distinct bounded comparison contributions are 5 and 8 µm. Under worst-case addition, what is the largest measured error magnitude that can be accepted against an 80 µm limit?','Measured limit','μm',67,0,'Subtract both contributions from the outer limit.',[
      t('The combined bound is 13 µm. The central magnitude may reach 67 µm.')],'Both contributions must be distinct and in the same object coordinate.'), 'length limit')
  ],
  assignment:assignment('Freeze a calibration and challenge it','B2 indications at 0, 300 and 600 mm reference positions are 0.030, 300.120 and 600.210 mm. A separate 450.000 mm check mark gives 450.245 mm. Use an affine model, a 6 µm total comparison bound after inversion and the 80 µm absolute criterion.',
    ['Fit indication versus reference and invert the reserved reading.','Classify the check and state whether the fit residuals can overrule it.','Design a follow-up that separates a local distortion from drift.'],[
      t('The three calibration points are collinear with intercept 0.030 mm and slope 1.0003. At 450 mm the predicted indication is 450.165 mm.'),
      t('The excess indication is 0.080 mm. After division by 1.0003 the object error is about 79.976 µm. Its interval extends from about 73.976 to 85.976 µm. The result is unresolved. With a 6 µm bound the acceptance threshold for a measured magnitude is 74 µm. A measured magnitude would have to exceed 86 µm to put every possible value outside the 80 µm limit. Exact agreement at the fitted positions cannot change this independent comparison.'),
      t('Repeat independent marks on both sides of the suspect position in different orders, interleaving a fixed reference. Preserve the fit and check data. If the model changes, use fresh marks to evaluate the revision.')]),
  readings:[reading("NIST · Issues in calibration","https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc31.htm",'Identify the assumptions associated with inverse use of a calibration curve.'),reading("NIST · Control of artifact calibration","https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc35.htm",'Plan a check standard and a response to a failed control reading.')]
} satisfies Week,study)
