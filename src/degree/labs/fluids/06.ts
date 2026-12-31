import drawing from '../../figures/labs/fluids/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a flowmeter predict the force on a splash plate?',
  question:'A horizontal water jet hits a plate that turns the flow sideways. A scale reports 10.88 N while a uniform-velocity estimate gives less. How much of the discrepancy follows from the inlet velocity profile?',
  predict:'Compare two equal areas carrying the same total flow as a uniform jet. Predict how speeding up one area and slowing the other affects the incoming momentum.',
  context:[
      t('Use a stationary control volume around the jet and plate. Positive x points from nozzle to plate. Water has density 1000 kg/m³. Treat the inlet velocity as purely axial and constant within each concentric ring. Use the listed radii in meters when forming areas.'),
      t('The free jet and outward sheet are at atmospheric pressure. Assume all water leaves with zero x velocity, no mass accumulates, and gravity and other surfaces supply no x force. The water pushes the plate in the positive x direction.',String.raw`A_i=\pi(r_{o,i}^2-r_{i,i}^2),\qquad Q=\sum_i A_i v_i,\qquad F_x=\rho\sum_i A_i v_i^2`),
      t('A uniform estimate uses the same total area A and volume rate Q. Define the momentum correction factor as the resolved force divided by that uniform estimate.',String.raw`F_{\rm uniform}=\rho Q^2/A,\qquad \beta=\frac{F_x}{F_{\rm uniform}}`),
    ],
  record:{
    title:'Inlet traverse by annulus',
    method:'The synthetic traverse assigns a velocity to each annulus of a 20 mm jet. Radii are exact and velocities are rounded to 0.1 m/s. Compute the profile result from all rings. Reserve the scale reading for comparison. Ignore variation inside each ring in the nominal model.',
    columns:['Inner r (mm)', 'Outer r (mm)', 'Speed (m/s)'],
    rows:[
      [0,2,9],
      [2,4,8],
      [4,6,7],
      [6,8,6],
      [8,9,4],
      [9,10,2],
    ]
  },
  tasks:[
    num('Find the uniform velocity that transports the same volume per second as the recorded jet.',
      'Bulk speed','m/s',5.46,0.002,
      'Use outer radius squared minus inner radius squared to form each ring’s fraction of total area.',[
      t('The area fractions are 0.04, 0.12, 0.20, 0.28, 0.17 and 0.19. They add to one.'),
      t('Weighting the ring speeds by those fractions gives 5.46 m/s. The area is π times 0.010 squared in m², giving about 1.7153 L/s.'),
    ],'The slow outermost millimeter carries 19 percent of the area, more than the entire disk inside radius 4 mm.',[
      [6,'A simple average treats each ring as the same area. Their areas depend on radius as well as thickness.'],
      [9,'The center region occupies only 4 percent of the jet area.']
    ]),
    num('Compute the axial force that the water exerts on the plate using the six velocities.',
      'Force on plate','N',10.76938,0.005,
      'Each ring transports mass at a rate proportional to its speed. Multiply by speed again for its incoming momentum.',[
      t('The area-weighted mean of the squared speeds is 34.28 m²/s².'),
      t('Multiplying by the area and density gives about 10.7694 N toward the plate. The incoming momentum turns out of the x direction.'),
    ],'If all six velocities were equal, both ways of estimating force would coincide.',[
      [9.36559,'Squaring the area-weighted mean removes the speed variation that the control volume must retain.'],
      [13.08997,'This gives each squared speed an equal share of the jet area. Use the annulus fractions.'],
      [-10.76938,'That sign describes the force on the fluid. The plate receives the opposing reaction.']
    ]),
    num('What factor must multiply the uniform-flow force to recover the ring result?',
      'Momentum correction factor','',1.149888,0.0006,
      'The density and total area cancel. Compare the mean square with the square of the mean.',[
      t('The uniform estimate uses 5.46 squared, or 29.8116 m²/s². Its force is about 9.3656 N.'),
      t('Dividing 34.28 by 29.8116 gives about 1.1499. The velocity variation accounts for about 1.404 N.'),
    ],'The difference between the mean square and square of the mean is the area-weighted velocity variance, which cannot be negative.',[
      [0.86965,'The factor multiplies the smaller uniform result to recover the larger profile result.'],
      [1.07233,'That is the ratio of RMS speed to mean speed. The force ratio requires its square.']
    ]),
    decide('Accept a nominal load prediction if it agrees with the independent 10.88 N scale within 0.20 N. Which estimate passes?',[
      ['Only the uniform estimate passes because it uses the exact bulk flow.','The right volume flow does not guarantee the right momentum transport.'],
      ['Neither estimate passes because the ring prediction is below the reading.','The specified tolerance permits a miss on either side.'],
      ['Only the resolved profile estimate passes.','It misses by about 0.111 N, compared with about 1.514 N for the uniform estimate.']
    ],2,
      'Use absolute force differences, with the same independent reading for both estimates.',[
      t('The nominal resolved result meets the stated agreement test. The velocity profile explains most of the original shortfall.'),
      t('The remaining difference could arise from rounded speeds, velocity variation inside rings or a small axial outlet component.'),
    ],'Agreement with one scale reading cannot establish the full outlet direction or the velocity distribution within each ring.'),
  ],
  report:assignment('Distinguish nominal agreement from a guarantee',
    'Treat the ring model as exact apart from velocity rounding. Consider the scale reading exact for this comparison. Must every profile compatible with the rounded velocities meet the 0.20 N tolerance?',
    ['Find minimum and maximum possible plate force.', 'Compare both limits to the scale.', 'Recommend a refinement to the traverse.'],[
      t('Use a closed rounding allowance of ±0.05 m/s for each positive speed. The plate force increases with every speed, so the all-low and all-high profiles bound the force. Even a reduction of 0.049 m/s in every ring gives about 10.602 N, outside the gate without any halfway rounding.'),
      t('The resulting range is about 10.599 to 10.942 N. The low end differs from 10.88 N by about 0.281 N. Nominal agreement does not guarantee compliance over the rounding interval.'),
      t('Record velocities more precisely and split the fast-changing outer rings. Measure the axial component of the departing sheet before interpreting a residual as scale bias.'),
    ]),
  readings:[
    reading('University of Iowa, integral relations for a control volume','https://stern.lab.uiowa.edu/sites/stern.lab.uiowa.edu/files/2025-01/Chapters%203%264%20Part%201%20GDE_2024__.pdf#page=29','Identify the momentum transport integral and the step where a nonuniform velocity profile enters the force balance.'),
  ]
} satisfies Investigation
