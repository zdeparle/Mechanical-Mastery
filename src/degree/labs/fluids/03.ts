import drawing from '../../figures/labs/fluids/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Why did the floating platform become easier to tilt?',
  question:'A floating sensor platform keeps the same draft after a payload change. A simulated inclining test shows a different response. Does raising the payload account for all the change in initial stability?',
  predict:'Predict how raising a mass can change heel under the same transverse test moment while leaving the displaced volume unchanged.',
  context:[
      t('The platform has total mass M = 150 kg, including a movable 3.0 kg test weight. Moving the weight transversely by signed distance d creates a heeling moment. Positive d makes the plumb reading y more positive. A scale lies 1.000 m below the pivot. Its unknown zero y₀ is constant within each series.'),
      t('Use the initial small-angle model for the settled floating body, with effective metacentric height GM. The plumb displacement relative to its zero divided by scale drop L gives the tangent of heel. Keep both lengths in the same units.',String.raw`\frac{y-y_0}{L}=\tan\theta\approx\frac{m d}{M\,GM}`),
      t('Between conditions 1 and 2 a separate 30 kg payload rises by 0.150 m on the centerline. The hull and waterplane are unchanged. An internal liquid that was previously restrained at its level center of mass can now move freely. First predict the payload effect alone.'),
    ],
  record:{
    title:'Plumb readings for opposite shifts',
    method:'Synthetic plumb displacements were calculated from two constant small-angle responses with different scale zeros. Weight positions and masses are exact. Readings are rounded to 0.1 mm. Fit the outer pair in each condition and check the inner pair and centered reading.',
    columns:['Condition', 'Shift (m)', 'Reading (mm)'],
    rows:[
      [1,-0.4,-29],
      [1,-0.2,-13],
      [1,0,3],
      [1,0.2,19],
      [1,0.4,35],
      [2,-0.4,-42],
      [2,-0.2,-22],
      [2,0,-2],
      [2,0.2,18],
      [2,0.4,38],
    ]
  },
  tasks:[
    num('Estimate the initial metacentric height from the outer pair in condition 1.',
      'Initial GM','m',0.25,0.0005,
      'Use the difference of readings divided by the difference of shifts. The fixed zero cancels.',[
      t('The plumb reading changes by 35 − (−29) = 64 mm between the two outer positions. Dividing by 1000 mm gives a tangent change of 0.064.'),
      t('With a 0.80 m shift the inferred GM is 3 times 0.80 divided by 150 times 0.064, or 0.250 m.'),
    ],'The midpoint is +3 mm. Relative to that zero the inner positions give ±16 mm, just half the outer deflections.',[
      [0.125,'Both sides contribute to the shift span. The outer positions are 0.80 m apart.'],
      [0.08,'That is the slope of the tangent response per meter of shift. Invert the response using the test mass fraction.']
    ]),
    num('Repeat the identification on condition 2 without carrying over the first zero.',
      'Changed effective GM','m',0.2,0.0005,
      'A larger deflection under the same test moment means less restoring stiffness.',[
      t('The outer readings in condition 2 differ by 80 mm for the same 0.80 m shift. Their midpoint is −2 mm.'),
      t('The tangent change is 0.080, so the effective metacentric height is 3 times 0.80 divided by 150 times 0.080 = 0.200 m.'),
    ],'The inner-pair change is 40 mm over 0.40 m, confirming the same slope.',[
      [0.3125,'The inferred height varies inversely with the measured slope.'],
      [0.22,'That is what raising the payload alone would predict. Infer the new response directly from the measurements.']
    ]),
    num('What positive reduction in GM remains unexplained after allowing for the vertical payload movement?',
      'Unexplained reduction','mm',20,0.05,
      'A vertical motion of one mass raises the whole center of gravity by that mass fraction times its vertical travel.',[
      t('Raising 30 kg by 0.150 m raises the center of gravity of the 150 kg platform by 0.030 m. With the same metacenter, predicted GM is 0.220 m.'),
      t('The new effective value is 0.200 m, leaving a further loss of 0.020 m or 20 mm.'),
    ],'A change of 20 mm is too large to attribute to the two different zero readings, since each slope used paired differences.',[
      [50,'That is the entire measured reduction. Subtract the part caused by the payload.'],
      [30,'This is the payload contribution to the change in center of gravity.']
    ]),
    decide('The simulation accepts a payload-only explanation if predicted and inferred GM differ by at most 5 mm. What can the reviewer conclude?',[
      ['Accept the explanation because draft is unchanged.','Draft reflects displaced volume. Transverse restoring response also depends on mass distribution.'],
      ['Reject that model because restoring response differs too much.','The remaining loss is four times the tolerance. The data identify an effective stiffness change.'],
      ['Report an additional 20 mm physical rise of the payload.','The inferred reduction in effective GM is neither a direct mass measurement nor a measured payload displacement.']
    ],1,
      'Distinguish a measurement of restoring response from a measurement of the center of gravity itself.',[
      t('The unchanged mass explains the unchanged displaced volume. The altered heel response is independent evidence of a change in restoring behavior.'),
      t('A moving internal liquid can reduce the effective restoring moment without moving the solid payload any higher.'),
    ],'Only small static heel angles are represented. The test cannot determine large-angle stability or response to waves.'),
  ],
  report:assignment('Test a free-surface explanation',
    'In a separate model the released liquid has density 1000 kg/m³ and a rectangular free surface 0.5625 m long and 0.400 m wide. For small transverse heel use a GM reduction of density times free-surface second moment divided by total mass. Assume the corners stay wetted and no liquid spills.',
    ['Compute the second moment about the longitudinal centerline.', 'Check the corrected prediction against the 5 mm criterion.', 'Predict the effect of an ideal longitudinal partition that forms two equal isolated compartments.'],[
      t('The transverse width is cubed. The free-surface second moment is 0.5625 times 0.400 cubed divided by 12, giving 0.003 m⁴.'),
      t('The predicted reduction is 1000 times 0.003 divided by 150 = 0.020 m. Corrected GM is 0.200 m, consistent with the observed slope.'),
      t('Two half-width compartments contribute twice one eighth of the original effect. The penalty falls to 5 mm and the predicted effective GM rises to 0.215 m, assuming unchanged total mass and upright center of gravity.'),
    ]),
  readings:[
    reading('Naval Ships’ Technical Manual, chapter 096, weights and stability','https://legacy.maritime.org/doc/nstm/ch096.pdf#page=21','Locate the inclining test with a shifted weight and pendulum, then check the treatment of partly filled tanks.'),
  ]
} satisfies Investigation
