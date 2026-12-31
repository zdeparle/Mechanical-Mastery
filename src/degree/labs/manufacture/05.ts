import drawing from '../../figures/labs/manufacture/05'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Why do thin cuts consume more energy per unit volume?',
  question:'A linear force fit at one chip width has a nonzero intercept. Is the whole intercept a sensor bias, or does some part scale with engaged edge length?',
  predict:'Compare two cuts of equal uncut area, one wide and shallow and one narrow and deep. Predict when the same removed volume per second could require different power.',
  context:[
      t('Use an ideal steady orthogonal cut with width b, uncut thickness h and constant cutting speed. Model the force reading C with a material term proportional to uncut area, an edge term proportional to cutting width and a constant sensor offset z.'),
      t('Here K has units of N per square millimeter and E has units of N per millimeter. The force model is a local empirical fit for cutting, without a claim about zero engagement.',String.raw`C=Kbh+Eb+z,\qquad u=\frac{C-z}{bh}=K+\frac{E}{h}`),
      t('Divide the numerical specific energy in N/mm² by 1,000 to report joules per cubic millimeter. A force offset belongs outside the cutting power calculation.'),
    ],
  record:{
    title:'Width and thickness sweep',
    method:'Synthetic readings combine a common material term, an edge contribution and a stationary sensor bias. Use the six readings at widths 2 and 4 mm for fitting. Hold out the last width. Treat the printed values as exact within this model.',
    columns:['Width (mm)', 'Thickness (mm)', 'Readout (N)'],
    rows:[
      [2,0.05,208],
      [2,0.1,368],
      [2,0.2,688],
      [4,0.05,408],
      [4,0.1,728],
      [4,0.2,1368],
      [3,0.15,788],
    ]
  },
  tasks:[
    num('Estimate K from the force change at fixed width of 2 mm. Check the result at 4 mm.',
      'Material coefficient','MPa',1600,0.1,
      'Take a slope with respect to chip thickness and divide by engaged width.',[
      t('At 2 mm width the force rises from 208 to 688 N for a thickness increase of 0.15 mm.'),
      t('Dividing the 480 N change by 0.30 mm² gives 1,600 N/mm², or 1,600 MPa. The wider cut gives 960 N over 0.60 mm².'),
    ],'The constant offset and the edge term both cancel when width remains fixed.',[
      [3200,'This is the force-versus-thickness slope at the first width, in N per millimeter.']
    ]),
    num('Infer z by comparing the fitted force intercepts at both widths.',
      'Sensor bias','N',8,0.05,
      'Subtract the material contribution at one common thickness, then compare how much the remaining force grows with width.',[
      t('The two intercepts are 48 N at 2 mm width and 88 N at 4 mm. Their difference of 40 N corresponds to 20 N per millimeter of edge.'),
      t('Subtracting 2 times 20 N from the first intercept leaves an 8 N bias.'),
    ],'The same 8 N remains when 4 times 20 N is subtracted from the wider-cut intercept.',[
      [48,'The 2 mm intercept still contains a width-dependent term.']
    ]),
    num('Compare the 4 mm by 0.05 mm cut with the 2 mm by 0.10 mm cut at the same 1.5 m/s speed. Find wider-cut power minus narrower-cut power.',
      'Extra cutting power','W',60,0.05,
      'Both uncut cross sections are 0.20 mm². Compare their corrected forces directly.',[
      t('The two readouts are 408 and 368 N. Subtracting the common 8 N bias gives 400 and 360 N.'),
      t('The power difference is 40 times 1.5, or 60 W, despite equal material removal rates.'),
    ],'The extra engaged edge is 2 mm. At 20 N per millimeter its contribution is exactly the 40 N difference.',[
      [40,'This is a force difference in newtons before multiplying by the cutting speed.']
    ]),
    decide('A model with only an area term and a single common zero is proposed. Which result tests that model most directly?',[
      ['The two runs at one fixed width have a positive force slope.','Both candidate models predict the same slope at a fixed width.'],
      ['Force changes by 40 N at fixed area.','Neither a common area coefficient nor a constant zero can explain a difference at equal area.'],
      ['The fitted sensor bias has a positive sign.','A common positive bias is allowed by both models.']
    ],1,
      'The proposed model predicts equal readings at equal uncut area, independent of aspect ratio.',[
      t('The equal-area comparison rejects a constant-offset area law for the supplied data.'),
      t('The edge model also predicts the withheld 3 mm reading as 1,600 times 0.45 plus 60 plus 8, or 788 N. This matches the record.'),
    ],'A width-dependent change in cutting condition could imitate the extra term. The fit alone cannot establish the detailed chip mechanics.'),
  ],
  report:assignment('Test the fitted law on the held-out cut',
    'Compare the held-out power estimate at 1.5 m/s with an independent synthetic net cutting-power reading of 1.18 kW. Allow 2 percent absolute discrepancy relative to that reading.',
    ['Calculate predicted net power and relative discrepancy.', 'Compare the inferred specific energy with that at 0.05 mm uncut thickness.', 'Propose an independent observation of the sensor zero.'],[
      t('The withheld readout is 788 N. Subtract 8 N and multiply by 1.5 m/s to obtain 1.170 kW. The 0.010 kW discrepancy is about 0.847 percent of 1.18 kW and passes.'),
      t('At 0.15 mm thickness the predicted specific energy is about 1.733 J per cubic millimeter. At 0.05 mm it is 2.000 J per cubic millimeter.'),
      t('An independently referenced no-contact force reading at matched sensor conditions checks z. Extrapolating the engaged-edge fit to zero thickness would retain a physically different edge term.'),
    ]),
  readings:[
    reading('MIT 2.008, cutting mechanics and power','https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec05_pdf/','Relate net cutting force and power to material removal rate.'),
    reading('MIT 2.008, cutting force measurements','https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec06_pdf/','Inspect which load components are measured directly during an orthogonal cutting trial.'),
  ]
} satisfies Investigation
