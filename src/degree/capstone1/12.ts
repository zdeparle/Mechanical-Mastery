import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case12'

export default withDrive({
  id:'12', title:'Specify parts, tolerances and fabrication evidence',
  question:'A supplier can hold every listed dimension. Why might the assembled scale still tilt relative to the drawing?',
  goals:['Connect assembly function to datums and inspection direction.','Compute an interchangeability stack using signed limits.','Separate measured conformance from a process capability claim.'],
  needs:['Tolerance intervals and small rotations.','Worst-case addition with signed coefficients.'],workshop:'12-02',
  sections:[
    s('Dimension from the working interfaces',
      t('The bridge scale sits on two supports. Imagine using the drawing tray as a primary reference, the travel direction as the second reference and a cross stop to locate X. Sketch which surfaces establish height, direction and origin during assembly.'),
      t('A pair of support heights measured from unrelated rough faces can both be within size tolerance while their installed height difference is unknown. State the common seating condition, location of each measurement, load state and units in the inspection record.'),
      t('Prepare a functional drawing for discussion with a fabricator. Identify the controlled surfaces and inspection method. Formal drawing standards and manufacturing approval require a separate review. A hand sketch with an unexplained plus-or-minus sign does not define flatness or orientation.')),
    s('Follow the loop in assembly order',
      t('For a clearance g between an opening A and a stack B + C, write the signed loop before choosing the adverse values. With independently permissible endpoints, the smallest opening meets the largest stack at minimum clearance.',String.raw`g_{\min}=A_{\min}-B_{\max}-C_{\max},\quad g_{\max}=A_{\max}-B_{\min}-C_{\min}`),
      t('For support separation L and measured height difference Δz, the small tilt is approximately Δz/L. At a sensitive offset h, the resulting error magnitude is approximately h|Δz|/L. Use a common datum so the difference has a physical meaning.'),
      t('If installing one support changes the height of the other, record a coupled model or measure after assembly. An arbitrary pairing of single-part extremes can overstate or miss an installed effect.')),
    s('Tell the supplier how to demonstrate the limit',
      t('A two-sided specification from l to u and an instrument error bound b leave an inner acceptance interval. If a measured value lies inside it, every possible true value under the bound lies within the original specification.',String.raw`l+b\le x_{\mathrm{meas}}\le u-b`),
      t('At either acceptance edge, one end of the possible true-value interval just touches a specification limit. If 2b = u − l, only the midpoint can be accepted by this rule. If 2b exceeds the width, improve the measurement method or review the specification. A better display resolution alone does not establish a smaller bound. Preserve the raw reading, serial, method, inspection condition and any calibration correction.'),
      t('A few accepted parts say little about future production. Before estimating capability investigate process stability, sampling across lots, centering and distribution. If parts are selectively matched, identify the pair and explain replacement restrictions.')),
    {title:'Interchangeability and matched sets',steps:[
      {text:'Two interchangeable pads must differ in installed height by at most 12 µm. A shop proposes 10.000 ± 0.010 mm on each pad. It also promises that both pads on any one pair will be ground together.'},
      {text:'The most extreme pair permitted by the individual drawings differs by 20 µm. If symmetric component tolerances alone must protect the assembly, allow a half-width t no greater than 6 µm.',
        math:'(10+t)-(10-t)\\le0.012\\ \\mathrm{mm}'},
      {text:'A matched pair could meet the difference requirement with wider individual limits. That option needs a relative measurement, a pairing record and a replacement policy that keeps the pair together. A spare chosen from the general bin would break the argument. Check absolute installed height separately.'}
    ]}
  ],
  worked:[
    ex('Compute a gap interval','A 20.00 ± 0.04 mm opening receives a 12.00 ± 0.02 mm block and a 7.90 ± 0.03 mm spacer. Find all possible clearances in the independent limit model.',[
      t('The smallest gap is 19.96 − 12.02 − 7.93 = 0.01 mm.'),
      t('The largest gap is 20.04 − 11.98 − 7.87 = 0.19 mm.')],
      'Nominal 0.10 mm sits midway between these symmetric limits.'),
    ex('Allocate a relative height','A 75 mm offset can contribute at most 6 µm of X error. Supports are 150 mm apart. Translate this into an installed height difference.',[
      t('The small tilt limit is 6 µm/75 mm = 80 µrad.'),
      t('The height difference can reach 150 mm × 80 × 10⁻⁶ = 12 µm. Two independently bounded equal nominal heights could each vary by ±6 µm.')],
      'The same additive height bias cancels in the difference. Separate ±3 µm reading errors can add to 6 µm in the difference even on a common datum.'),
    ex('Read an inspection sheet','An allowed height difference is ±12 µm. The measured difference is +10 µm, with a 3 µm bound on that difference.',[
      t('Possible values span +7 to +13 µm. Automatic acceptance requires a magnitude no greater than 9 µm.'),
      t('Hold for a better measurement or an authorized disposition.')],
      'The report is inconclusive even though the central reading lies inside the specification.')
  ],
  practice:[
    num('An opening is 12.00 ± 0.02 mm. Its tongue is 11.94 ± 0.01 mm. Find minimum clearance, assuming any pair can occur.','Minimum gap','mm',.03,.00001,'Use the smallest opening and largest tongue.',[
      t('11.98 − 11.95 = 0.03 mm.')],'The nominal clearance is twice this value.',[[.06,'That is the nominal difference.']]),
    num('Two supports 150 mm apart differ in height by 0.015 mm. At a 200 mm offset find the magnitude of the first-order position error in the sensitive plane.','Offset error','μm',20,.001,'Multiply the small slope by the offset.',[
      t('Slope is 0.015/150 = 0.0001. The resulting shift is 0.020 mm, or 20 µm.')],'A greater separation would reduce tilt for the same height difference.'),
    num('A bilateral specification spans 60 µm in total. The error bound on each reported value is 8 µm. Find the width of the guarded acceptance interval.','Acceptance width','μm',44,.001,'Move each specification edge inward by the bound.',[
      t('60 − 2 × 8 = 44 µm.')],'The product drawing still has a 60 µm tolerance width.'),
    decide('Ten consecutive parts from one setup lie inside the guarded acceptance interval. Which conclusion follows directly?',[
      ['The next production lot will be interchangeable.','Future variation and companion parts remain unknown.'],['The inspected feature passes on these ten parts.','The conclusion is limited to the observed feature and parts.'],['The setup exhibits no time-dependent drift.','A short run can hide time-dependent changes.']],1,'Distinguish the sampled parts from the process population.',[
      t('Keep inspection decisions separate from predictions of yield across future setups.')],'A process study needs a sampling plan.')
  ],
  assignment:assignment('Issue a supplier review package','Two independently interchangeable support pads each have nominal installed height 16 mm. Their separation is 180 mm. An offset of 90 mm must contribute at most 8 µm due to tilt. A proposed inspection has a 2 µm error bound on each individual height and uses a common reference plane.',
    ['Derive the largest equal symmetric height tolerance that establishes the tilt limit.','Give guarded measurement limits on each pad.','Specify the installed check, traceability fields and disposition of a pad reading 16.007 mm.'],[
      t('The relative height can differ by at most 8 × 180/90 = 16 µm. Opposed individual limits give ±8 µm per pad about 16 mm.'),
      t('Allow measured heights from 15.994 through 16.006 mm for automatic acceptance. A 16.007 mm reading permits 16.005–16.009 mm. It could meet or exceed the 16.008 mm upper limit, so hold it for another measurement. If measuring the installed pair with those same individual error bounds, allow up to 4 µm of error on the difference and accept measured differences through 12 µm in magnitude.'),
      t('Identify each pad, datum simulator, seating state, instrument, correction and version. Check the installed difference at the actual support positions. If selecting pairs instead, record the pair and revisit the replacement policy.')]),
  readings:[reading("MIT · Mechanical assembly and product development","https://live.ocw.mit.edu/courses/2-875-mechanical-assembly-and-its-role-in-product-development-fall-2004/pages/syllabus/",'Relate variation in individual parts to an assembled functional measure.'),reading("NIST · Control of artifact calibration","https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc35.htm",'Identify records needed to keep a measurement reference under control.')]
} satisfies Week,study)
