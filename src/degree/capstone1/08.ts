import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case08'

export default withDrive({
  id:'08', title:'Size the structure and close the error budget',
  question:'If the bridge sags vertically by 40 µm, how much of the 80 µm horizontal position allowance has it used?',
  goals:['Map structural deflection into the measured coordinate.','Derive a bending stiffness requirement from an error allocation.','Quantify angular error at an offset from the scale.'],
  needs:['Small-deflection bending of a simply supported beam.','Small rotations and sensitivity coefficients.'],workshop:'06-03',
  sections:[
    s('Draw the metrology loop before the beam',
      t('Follow the path from a mark on the tray through the frame and guide to the position scale. Then travel from the scale through the sensor mount to the ray that sees the mark. A displacement common to both ends can disappear from their relative coordinate.'),
      t('Use X for travel and Z for height. Write the local X mapping residual as the sum of a direct translation, a small rotation at a signed offset h and the optical response k to a change in height. Choose the rotation sign that moves the read point toward positive X.',String.raw`\Delta x_{\mathrm{image}}\simeq\Delta x+h\theta+k\Delta z,\qquad k=\frac{\partial x_{\mathrm{image}}}{\partial z}`),
      t('Sag can change focus even with zero X coupling. Measure k by changing height in a model or calibration study while holding X fixed. Never charge vertical motion directly against an X limit without the transfer relation.')),
    s('Derive a stiffness target',
      t('Model a transverse bridge as prismatic with simple end supports and a single centered downward force P. Under symmetric loading each vertical reaction is P/2. Take Z upward, so the height change is −w for downward deflection w. With downward displacement positive, the left half satisfies EI times the second derivative of displacement equal to −Py/2, where y measures distance along the beam.'),
      t('Integrating once gives EI w′ = −Py²/4 + C. Midspan symmetry sets w′(L/2) = 0, so C = PL²/16. Integrate again with w(0) = 0. Use this expression on the left half and substitute L − y for y on the right. The midspan deflection is largest in this load case. Divide it by P to obtain the compliance L³/(48EI).',String.raw`w(y)=\frac{P}{EI}\left(\frac{L^2y}{16}-\frac{y^3}{12}\right),\qquad w(L/2)=\frac{PL^3}{48EI}`),
      t('To limit the mapped X contribution to b, require EI ≥ |k|PL³/(48b) if this is the only contribution assigned to b. Check self-weight, support compliance, eccentric loads and torsion separately.')),
    s('Make a signed calculation and a bound',
      t('At h = +100 mm, a +60 µrad rotation contributes +6 µm. A −40 µm height change with k = +0.15 contributes −6 µm. The net contribution here is zero, but if only magnitudes are known the pair can require 12 µm. Use the signed sum for a prediction. Use magnitude bounds for unknown combinations that could align.',String.raw`b_{\mathrm{structure}}\le b_x+|h|b_\theta+|k|b_z`),
      t('Treat the right side as a conservative allowance required by the model. The reference budget assigned 20 µm to structure. Shortening the distance between scale and optical point reduces sensitivity without changing beam section.'),
      t('Check at the field edges as well as the center. Both k and the angular error can vary with position. Identify what the alignment calibration already removed before carrying residual errors into the full system budget.')),
    {title:'Read a translation through two offsets',steps:[
      {text:'Two simulated probes sit 100 mm on either side of a carriage centerline. Their X readings relative to the frame are +27 µm and −9 µm. In this small-rotation model, positive yaw adds displacement to the first probe. The carriage between the probes is rigid.'},
      {text:'Take the mean to remove yaw. Take the difference to remove translation. With h measured from the centerline to either probe, the distance between them is twice h.',
        math:'u=\\frac{x_++x_-}{2}=9\\ \\mathrm{\\mu m},\\qquad \\theta=\\frac{x_+-x_-}{2h}=180\\ \\mathrm{\\mu rad}'},
      {text:'A lens 50 mm toward the first probe moves +18 µm in X. You can check this by interpolating three quarters of the way from the second probe to the first. A separate lens mount that flexes would defeat both estimates. Add a direct check at the lens before using the inferred motion as a bound.'}
    ]}
  ],
  worked:[
    ex('Convert sag into a position contribution','A height change of −40 µm occurs where k = −0.15. Hold other terms at zero. What is the signed X error?',[
      t('The product of the two negative factors is positive, so the X coordinate shifts by +6 µm.'),
      t('This consumes 6 µm of a conservative structural allowance. Focus remains a separate check.')],
      'Without a value or bound for k the opening question has no unique numerical answer.'),
    ex('Choose a stiffness','A simply supported beam of uniform flexural rigidity carries a single central load P = 18 N over a span of 0.50 m. With |k| = 0.20, what minimum EI keeps the mapped sag contribution within 5 µm? Use linear bending theory.',[
      t('Allowable vertical deflection is 5/0.20 = 25 µm.'),
      t('Required EI is at least 18 × 0.50³/(48 × 25 × 10⁻⁶) = 1,875 N·m².')],
      'A second load case can govern even when this condition passes.'),
    ex('Reposition the scale','Pitch variation is bounded by 80 µrad. Compare offsets of 150 and 40 mm.',[
      t('The first produces up to 0.150 × 80 × 10⁻⁶ m = 12 µm. The second gives 3.2 µm.'),
      t('Moving the scale closer recovers 8.8 µm in the angular term if the pitch field remains unchanged.')],
      'The change may alter mounting stiffness, so verify that assumption.')
  ],
  practice:[
    num('A simply supported 0.50 m bridge has EI = 2,500 N·m² and one central load of 12 N. Find the midspan deflection magnitude.','Sag','μm',12.5,.001,'Use the centered point-load solution and convert metres.',[
      t('12 × 0.50³/(48 × 2,500) = 0.0000125 m = 12.5 µm.')],'An otherwise identical span twice as long would sag eight times as much.'),
    num('An optical point is 120 mm from a scale. A small angular error of 60 µrad acts in the sensitive plane. Estimate the magnitude of the offset error.','Offset error','μm',7.2,.001,'Use the angle in radians.',[
      t('120 mm × 60 × 10⁻⁶ = 0.0072 mm, or 7.2 µm.')],'A coincident scale would eliminate this first-order term.'),
    decide('A structural report supplies only the maximum displacement magnitude. What is still needed to assess recorded X error?',[
      ['Material yield strength and the peak bending stress.','Elastic stress capacity does not map motion to a coordinate.'],['Total supported mass and its distribution on the frame.','Mass cannot resolve local relative displacement.'],['Relative motion and rotation mapped to the read point.','Use lever arms and optical sensitivity to map translation and rotation to the observed X coordinate.']],2,'Identify the two ends of the coordinate loop.',[
      t('Common translation and perpendicular motion can have very different effects on the image.')],'Check whether the reported maximum is even at the optical point.'),
    {
      ...num('The structural allowance is 20 µm. Bounds for direct X, angular and mapped height errors are 9, 6 and 2 µm. Find the remaining worst-case allowance.','Unused allowance','μm',3,0,'Allow the three errors to align.',[
        t('The combined bound is 17 µm and the remaining allowance is 3 µm.')],'Use the same coordinate for all terms.'),
      context:'length limit',limitFeedback:{
        below:'The three known bounds and this allowance still leave part of the budget unused.',
        above:'The three error bounds plus this amount exceed 20 µm when all effects align.',
      },
    }
  ],
  assignment:assignment('Review a proposed bridge section','Use a simple span of 0.60 m, central load 20 N and EI = 3,000 N·m². Across the field |k| ≤ 0.20. A 100 mm offset sees a 90 µrad rotation bound. Direct X error is bounded by 7 µm. Keep all three effects within 20 µm.',
    ['Derive the governing sum and test the proposed section.','Find the maximum offset that works without a stiffness change.','Compare it with the stiffness needed at the original offset. Specify a measurement that distinguishes these mechanisms.'],[
      t('Sag is 20 × 0.60³/(48 × 3,000) = 30 µm. Mapped sag is at most 6 µm. Rotation contributes 9 µm. The sum is 22 µm, so the stated bounds do not establish compliance.'),
      t('At most 7 µm remains for rotation. The limiting offset is 7/90 m, about 77.778 mm. If the drawing takes hundredths of a millimetre, cap the actual offset at 77.77 mm before any further machining allowance. At 100 mm the sag allowance is only 4 µm mapped, hence 20 µm vertically and EI at least 4,500 N·m².'),
      t('For a rigid mount, subtract the X displacements at two known heights and divide by the signed height difference to infer rotation. A third height can expose local mount bending. Independently vary target height in the optical model. Follow with a separate assembled-system check rather than treating the model as measurement.')]),
  readings:[reading("MIT · Errors in precision machines","https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/6587342c5f6ffe66f4da3e4e634891a2_topic4errorsinprecisionmachines.pdf",'Locate the lever arm between the reference scale and functional point.'),reading("MIT · Fundamental design principles","https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/78ed54010cbeebb5a27af05d734a26ad_topic3fundamentalprinciples.pdf",'Identify a geometric change that makes a design less sensitive to angular motion.')]
} satisfies Week,study)
