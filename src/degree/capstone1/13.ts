import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case13'

export default withDrive({
  id:'13', title:'Plan integration and independent verification',
  question:'The scanner reproduces every target used to calibrate it. Which evidence could still reveal an error near a corner?',
  goals:['Select verification methods for each requirement.','Separate fitting, integration checks and independent evaluation.','Design a test matrix and quantify a zero-failure result under explicit assumptions.'],
  needs:['Binomial probability and logarithms.','Bounded measurement error and the R1–R7 matrix.'],workshop:'12-04',
  onPaper: {
    after:"Decide what repetition can establish",
    title:"One hundred runs split between two settings",
    ask:"Does this simulated scanner trial control the risk of an all-clear decision? The plan calls for 90 jobs at setting A and 10 at B. All jobs are independent. Each setting has its own constant failure probability. Declare success only after zero failures overall. If either setting has failure probability at least 10%, the chance of declaring success must be at most 5%. With A fixed at 90 jobs, what minimum number should be planned at B?",
    steps:[
      {text:"Multiply the two no-failure probabilities. Pooling all 100 jobs under one rate would assume equal risks without evidence.",
        math:"P_0=(1-p_A)^{90}(1-p_B)^{10}"},
      {text:"Each factor falls as its risk rises. The largest chance of missing a problem occurs with 10% risk at the less tested setting and zero at the other. The initial plan allows an all-clear probability near 35%.",
        math:"P_{0,\\max}=0.90^{10}\\approx0.3487"},
      {text:"Setting A already has enough independent jobs. Require the same bound when B alone is at the threshold. Dividing by the negative logarithm reverses the inequality.",
        math:"n_B\\ge\\frac{\\ln(0.05)}{\\ln(0.90)}\\approx28.43"},
    ],
    verify:"Plan 29 B jobs, 19 more than proposed. With B at 10% risk, 28 jobs allow about 5.23% all-clear probability and 29 allow 4.71% when A never fails. The rule applies to the joint decision only. Any failure prevents a joint pass.",
  },
  sections:[
    s('Give each question the right evidence',
      t('Turn each requirement into a claim with a method. Inspect the raw row count and field convention for nominal pitch. Compare independent fiducials with reported coordinates for actual registration. Use synchronized position and exposure histories to bound image motion.'),
      t('Start integration with pairs of functions. A position simulator can feed valid, late and missing events to the acquisition logic. A known row sequence can test the storage path. An assembled pass later tests interactions absent from the substitutes. Record the limits of each replacement.'),
      t('A verification record names the version, specimen, environmental state, independent reference, instrument check, procedure, acceptance rule and raw record. An observer should be able to reproduce the decision without asking which result the designer preferred.')),
    s('Reserve independent evidence',
      t('Choose the calibration chart and fit model first. Keep a different reference chart with known points at edges and interior locations. Freeze coefficients before revealing the evaluation residuals. A changed fit needs new independent evidence.'),
      t('For each position and condition retain a signed residual. Combine its magnitude with the bound on the reference comparison. The worst point governs a pointwise requirement. At an 80 µm limit, a guarded magnitude at most 80 µm supports acceptance. If the measured magnitude minus the bound exceeds 80 µm, even the closest admissible value lies outside. Otherwise the point remains open.',String.raw`H=\max_{i,j}\left(|x_{ij}-x^{\mathrm{ref}}_i|+b_{ij}\right)`),
      t('Plan randomized order where possible. When changing ambient temperature is slow, block runs by ambient and revisit one condition later to expose time drift. Multiple marks on a single sheet are correlated through placement and calibration.')),
    s('Decide what repetition can establish',
      t('Suppose complete jobs fail independently with the same unknown probability p. Observing zero failures among n jobs has probability (1 − p)ⁿ. Invert this at a one-sided tail probability α to form an exact upper confidence limit after zero failures.',String.raw`p_U=1-\alpha^{1/n},\qquad n\ge\frac{\ln\alpha}{\ln(1-p_*)}\quad\text{for }p_U\le p_*`),
      t('For a target probability p* between zero and one, require (1 − p*)ⁿ ≤ α. Taking logs gives n ln(1 − p*) ≤ ln α. The divisor is negative, so reverse the inequality and round the minimum count upward. This is a repeated-sampling confidence procedure under the model. A collection of identical copied files supplies no independent jobs. A successful small trial can leave a wide bound.'),
      t('Distinguish deterministic test rows from frequency claims. A known violation of a mandatory pointwise requirement cannot be averaged away by adding many easy cases. A job failure rate addresses a separate question.')),
    {title:'Averages that hide the worst corner',steps:[
      {text:'A simulated test plan compares two speeds on both sides of the sheet. On the left, signed X error changes from +20 to +70 µm as speed rises. On the right it changes from +80 to +30 µm. For this exercise ignore reading uncertainty.'},
      {text:'Averaging over side gives +50 µm at either speed. Compare the two speed effects instead. Their difference is a difference of differences.',
        math:'(70-20)-(30-80)=100\\ \\mathrm{\\mu m}'},
      {text:'A single speed correction fitted to both sides would miss this interaction. The right-hand point at low speed has no room for a positive error bound. Reserve repeat runs in each combination before estimating repeatability. These four values alone cannot distinguish a stable interaction from a setup error.'}
    ]}
  ],
  worked:[
    ex('Count complete runs','Use three ambient blocks, two motion settings, two chart placements and three repeats of each full combination. Record nine fiducials per pass.',[
      t('The plan has 3 × 2 × 2 × 3 = 36 passes. It yields 36 × 9 = 324 reported coordinates.'),
      t('Coordinates on one pass share its alignment. They do not provide 324 independent placement trials.')],
      'Specify whether the tray is reseated between repeated passes.'),
    ex('Screen an edge point','An independent reference gives residuals of +42, −65 and +76 µm at three locations. Each comparison has a 7 µm bound. Judge the 80 µm criterion.',[
      t('The guarded magnitudes are 49, 72 and 83 µm. The worst lies above 80.'),
      t('The last interval spans 69 to 83 µm, so the result is open. The first two points meet the rule.')],
      'A signed mean could hide the corner.'),
    ex('Interpret a perfect pilot','Twenty independent identical-probability jobs show zero file errors. Find a one-sided 95% upper confidence limit for the error probability.',[
      t('Set (1 − pU)²⁰ = 0.05. Then pU = 1 − 0.05^(1/20) ≈ 0.1391.'),
      t('An upper limit around 13.9% leaves substantial uncertainty despite the perfect observed record.')],
      'Check the assumed job population and independence before quoting the number.')
  ],
  practice:[
    discrete(num('Cross three ambient levels with two payloads and two travel settings. Run four full replicates per combination. Count complete passes.','Pass count','',48,0,'Multiply factor levels and replicate count.',[
      t('There are 3 × 2 × 2 = 12 combinations. Four complete replicates of each require 12 × 4 = 48 passes.')],'This count assumes no missed or invalid runs.'),{count:['pass','passes','run','runs']}),
    discrete(num('Require a one-sided 95% upper confidence limit at most 0.05 after zero failures in independent equal-probability jobs. Find the smallest integer n.','Independent jobs','',59,0,'Solve 0.95 to the power n ≤ 0.05.',[
      t('ln(0.05)/ln(0.95) ≈ 58.40, so use 59 jobs.')],'At 58 jobs, 0.95⁵⁸ ≈ 0.0510. At 59 jobs it falls to about 0.0485, just below 0.05.',[[58,'An integer minimum must be rounded upward here.']]),{count:['job','jobs','trial','trials']}),
    decide('A corner on the reserved chart fails. The team adds a polynomial term using that corner and the residual vanishes. What is its new role?',[
      ['Independent confirmation of the added term.','The point directly influenced the change.'],['Development evidence requiring a fresh evaluation set.','The reserved point has entered the fit.'],['Proof that all corners satisfy the limit.','No other corner was observed.']],1,'Trace how the model was selected.',[
      t('Save the original failure, version the changed fit and reserve new points before looking at them.')],'A second calculation on the same point cannot restore independence.'),
    num('Thirty independent equal-probability jobs have zero observed failures. Report the exact one-sided 95% upper confidence limit on failure probability as a percent.','Upper limit','%',9.5033852855,.002,'Use α = 0.05 and n = 30.',[
      t('At the upper endpoint p, the chance of zero failures is (1 − p)³⁰ = 0.05. Solve for p = 1 − 0.05^(1/30) ≈ 0.095034, or 9.503%.')],'A zero observed rate does not imply a zero population rate.')
  ],
  assignment:assignment('Freeze a verification protocol','Plan a simulated review of R2 and R4 at 20, 22 and 24 °C, two speeds and two chart placements. Use three independent reseatings per combination and nine held-out fiducials per pass. The comparison bounds are 6 µm for position and 0.04 s for duration. File identity errors are recorded per job.',
    ['Calculate the run count and the two guarded thresholds.','Define test order, missing-data rules, calibration separation and the saved record.','If every job passes, assess whether this alone establishes an error probability below 5% at one-sided 95% confidence.'],[
      t('Plan 36 passes and 324 coordinate comparisons. Require measured absolute error no greater than 74 µm at every point and measured duration no greater than 17.96 s.'),
      t('Block by ambient and randomize speed and placement within blocks. Count the 36 complete passes separately from any extra drift checks. Preserve invalid attempts and reasons. If a fiducial is missing, leave the row open and investigate before repeating. A genuine lost file remains a failed job. Freeze one calibration on different points. Save start, park and verification times plus the exact image association.'),
      t('Even under independent equal-probability sampling, 36 perfect jobs give an upper limit near 7.98%. The planned conditions may have different failure probabilities. Define the target mix and a separate reliability study if that claim is needed.')]),
  readings:[reading("NASA · Product verification","https://www.nasa.gov/reference/5-3-product-verification/",'Choose a verification method for each technical requirement.'),reading("NIST · Confidence intervals for a proportion","https://itl.nist.gov/div898/handbook/prc/section2/prc241.htm",'Check the tail convention when inverting a binomial probability.'),reading("MIT · Systems engineering verification and validation","https://ocw.mit.edu/courses/16-842-fundamentals-of-systems-engineering-fall-2015/5a7dcfe333cbeab4df8d8a34c38b57cc_MIT16_842F15_Ses9_Ver.pdf",'Contrast an interface test with a check of the intended service.')]
} satisfies Week,study)
