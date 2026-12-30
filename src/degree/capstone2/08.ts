import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case22'

export default withDrive({
  id:'08', title:'Test accuracy and repeatability across the field',
  question:'Three repeated scans agree to a few micrometres. What if all three put the same corner in the wrong place?',
  goals:['Separate signed bias, repeatability and maximum error.','Compare fixed and reseated trials across a field.','Make a guarded decision at every required point.'],
  needs:['Sample mean, variance and range.','Object-coordinate residuals under a fixed calibration.'],workshop:'12-04',
  sections:[
    s('Keep the location attached to the residual',
      t('A new rehearsal recovers every required record. Shared markers restore clock alignment and the team reserves a fresh chart. The simulated campaign can proceed. A frozen correction maps each B2 image into tray coordinates. Compare the stored X position with an independent chart at each prescribed fiducial. Do not translate each image after seeing the residuals. A fitted shift would remove a real registration error from the test.'),
      t('Let eij be the signed residual at location i in run j. Compute the average and sample standard deviation separately at each location. A persistent mean shift is evidence of bias relative to that reference.',String.raw`\bar e_i=\frac1n\sum_j e_{ij},\qquad s_i^2=\frac{\sum_j(e_{ij}-\bar e_i)^2}{n-1}`),
      t('The spread estimates repeatability under the stated procedure. A small spread can coexist with a large coordinate error. Include the reference uncertainty when interpreting an apparent bias.')),
    s('Separate a mount shift from a shape change',
      t('In a simple model a run has a common displacement aj, a stable field pattern bi and local variation. Two positions recorded on the same run share the displacement.',String.raw`e_{ij}=a_j+b_i+\epsilon_{ij},\qquad e_{Rj}-e_{Lj}=b_R-b_L+\epsilon_{Rj}-\epsilon_{Lj}`),
      t('A paired edge difference removes the common displacement. It helps diagnose scale or distortion while leaving the original absolute requirement in force. Adding a constant to every run shift and subtracting it from every field term leaves all predictions unchanged. Choose a convention such as zero mean run shift to separate the fitted terms. Keep the original residuals for the acceptance decision.'),
      t('Repeat several scans without reseating to observe short-term scatter. Then remove and replace the simulated sheet between blocks. The second protocol includes placement variation. Use independent placements as the replication unit for a placement claim.')),
    s('Apply the actual requirement',
      t('The pointwise limit is 80 µm on absolute X error. Find the largest guarded magnitude across all required locations and passes. A low root-mean-square error cannot compensate for one excessive edge.',String.raw`M=80\,\mathrm{\mu m}-\max_{i,j}\left(|e_{ij}|+u_{ij}\right)`),
      t('A negative guarded margin means a pass is unproven. To establish a specific failure under the bound, show that even the smallest possible magnitude at a point exceeds the limit. Keep missing locations visible.'),
      t('Separate interpolation claims from observations. A nine-point chart checks nine locations. A bound on the whole field between marks requires a justified spatial model or additional sampling.')),
    {title:'Recover the shape after a shift and a tilt',steps:[
      {text:'At three equally spaced X positions a repeat run reports signed errors of −18, +14 and +22 µm. Another run gives −3, +24 and +27 µm. A change of seating may add a uniform shift and a term proportional to position.'},
      {text:'Compare the middle reading with the average of the outer pair. Both a constant and a straight slope cancel from this contrast.',
        math:'q=e_M-\\tfrac12(e_L+e_R)'},
      {text:'The first run gives 14 − 2 = 12 µm. The second gives 24 − 12 = 12 µm. The same bow survives the seating change. Other positions could still behave differently. Retain the original signed values when checking the registration limit, since a real translation matters to the archive.'}
    ]}
  ],
  worked:[
    ex('Find a precise error','At a right edge the three residuals are +87, +89 and +88 µm. The comparison bound is 4 µm per reading.',[
      t('Mean residual is +88 µm. The deviations −1, +1 and 0 µm have squared sum 2 µm². Dividing by n − 1 = 2 gives variance 1 µm², so the sample standard deviation is 1 µm.'),
      t('Even the lowest reading has lower magnitude 87 − 4 = 83 µm. Each trial establishes a violation.')],
      'Precision does not correct a displaced datum.'),
    ex('Use a within-run contrast','Left and right residuals in three runs are (−30, 30), (−18, 42) and (−41, 19) µm. What stays constant?',[
      t('All three right-minus-left differences are +60 µm. Their pair means are 0, 12 and −11 µm.'),
      t('The data are compatible with a fixed edge difference and a varying common displacement.')],
      'Other field shapes can agree at just two locations.'),
    ex('Guard two readings differently','One reading is +73 µm with 6 µm bound. Another is −70 µm with 12 µm bound. Which controls the guarded result?',[
      t('The guarded magnitudes are 79 and 82 µm respectively. The smaller central magnitude has the larger guarded value.'),
      t('The second interval spans −82 to −58 µm, so the result is open.')],
      'Use the bound paired with each reading.')
  ],
  practice:[
    num('Three residuals at the same fiducial are −20, 0 and +20 µm. Find the signed mean.','Signed mean','μm',0,.001,'Retain the signs.',[
      t('Keep the signs when adding the residuals. Their mean is (−20 + 0 + 20)/3 = 0 µm.')],'Individual errors remain present.'),
    num('For independent residuals −20, 0 and +20 µm, compute the sample standard deviation using n − 1.','Sample deviation','μm',20,.001,'Square deviations about their zero mean.',[
      t('The mean is zero. Squaring the deviations gives 400 + 0 + 400 = 800 µm². The sample variance is 800/(3 − 1) = 400 µm², so the sample standard deviation is 20 µm.')],'This is a scatter estimate rather than the standard error of the mean.'),
    num('At one location e = −71 µm and the total comparison bound is 6 µm. Find the signed remaining margin below 80 µm after guarding.','Margin','μm',3,.001,'Take the absolute value before adding the bound.',[
      t('80 − (71 + 6) = 3 µm.')],'The complete interval fits inside tolerance.'),
    decide('All points meet the criterion only after subtracting the mean residual of each evaluation sheet. That adjustment is absent from the service procedure. What should be reported?',[
      ['Keep the original grade, using the adjusted data for diagnosis.','A service step cannot be invented from evaluation answers.'],['Grade the adjusted values to remove the shared displacement.','A real common shift would disappear.'],['Classify the chart itself as the cause of the failed points.','The difference between two analyses cannot establish that.']],0,'Ask which coordinate the archive receives.',[
      t('A future service alignment method would require its own definition and independent verification.')],'Preserve the unadjusted record.')
  ],
  assignment:assignment('Map the first qualification block','Three independent reseatings give left, center and right residuals in µm of (−25, 21, 76), (−21, 25, 80) and (−14, 32, 87). All comparisons have a 5 µm bound. The chart is independent. The R2 ceiling is 80 µm.',
    ['Compute location means, within-run right-minus-left differences and the worst guarded margin.','Classify each right-edge result, distinguishing unresolved from failed.','Suggest two separable hypotheses and one test of each.'],[
      t('The means are −20, +26 and +81 µm. Right minus left is +101 µm in every run. Subtracting the location means gives the same changes at every station, −5 µm for run one, −1 µm for run two and +6 µm for run three. This common pattern is useful for diagnosis. Worst guarded magnitude is 92 µm, leaving −12 µm margin.'),
      t('The first two edge intervals are 71–81 and 75–85 µm, both unresolved. The last spans 82–92 µm and establishes a violation. The block cannot pass.'),
      t('The fixed edge difference suggests a stable mapping pattern. Rotate the chart with a known coordinate transform and track mark identities. An artifact-specific defect follows its mark. A scanner-specific distortion stays at the same tray coordinate. Use an independent chart to challenge any apparent symmetry. For the common run shift, compare repeated fixed placements with independent reseatings. Keep the original failure attached to B2.')]),
  readings:[reading("NIST · Analysis of bias","https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc45.htm",'Distinguish a persistent location error from random repeat variation.'),reading("NIST · Measurement process characterization","https://www.itl.nist.gov/div898/handbook/toolaids/pff/mpc.pdf",'Plan an experiment separating repeatability from variation between setups.')]
} satisfies Week,study)
