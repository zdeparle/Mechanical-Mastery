import drawing from '../../figures/labs/thermo/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Do two property channels describe the same boiling state?',
  question:'A simulator logs specific volume and specific enthalpy during evaporation and condensation. Both channels put every row inside the saturation dome, yet their quality estimates disagree. Can a sample delay explain the record?',
  predict:'At fixed saturation pressure, take the gap as enthalpy inferred from the current volume minus logged enthalpy. If the enthalpy channel lags by one sample, what sign do you expect as vapor fraction rises, then falls? How would a constant offset behave?',
  context:[
      t('Use a synthetic pure fluid at one fixed saturation pressure. Treat each recorded state as an equilibrium liquid-vapor mixture. The saturated specific volumes are 0.001 and 0.081 m³/kg. The corresponding enthalpies are 200 and 400 kJ/kg. These exercise endpoints are exact.'),
      t('At one pressure, every mixture property listed here must give the same vapor mass fraction x when the channels refer to the same material at the same instant. Convert each channel independently.',String.raw`x_v=\frac{v-v_f}{v_g-v_f},\qquad x_h=\frac{h-h_f}{h_g-h_f}`),
      t('Use the volume timestamp as the reference. Test two candidate explanations for the enthalpy record. One adds a constant offset to the current enthalpy. The other stores the enthalpy of the preceding sample with no bias.'),
    ],
  record:{
    title:'Alternating evaporation and condensation',
    method:'Synthetic mixtures were constructed from a rising and falling quality history. One channel was deliberately displaced in time. Volume is rounded to 0.0001 m³/kg and enthalpy to 0.1 kJ/kg. Use 0 through 8 s for diagnosis and 10 through 16 s for confirmation.',
    columns:['Time (s)', 'v (m³/kg)', 'h (kJ/kg)'],
    rows:[
      [0,0.013,230],
      [2,0.0194,230],
      [4,0.0306,246],
      [6,0.0474,274],
      [8,0.0626,316],
      [10,0.0706,354],
      [12,0.0602,374],
      [14,0.0418,348],
      [16,0.0258,302],
    ]
  },
  tasks:[
    num('What change in vapor mass fraction does the volume channel imply from 0 to 8 s?',
      'Change in vapor fraction','',0.62,0.001,
      'The liquid endpoint cancels in a difference, but the denominator is still the gap between the two saturation values.',[
      t('Initially the volume channel gives (0.013 − 0.001)/0.080 = 0.15.'),
      t('At 8 s the same calculation gives (0.0626 − 0.001)/0.080 = 0.77. The increase is 0.62.'),
    ],'Both fractions lie between zero and one. This checks the phase region without establishing time alignment.',[
      [0.77,'That is the final vapor fraction. Subtract the initial vapor fraction.'],
      [0.612346,'Using only the saturated-vapor volume in the denominator neglects the liquid endpoint.']
    ]),
    num('From 0 through 8 s, what is the largest value of volume-predicted enthalpy minus the enthalpy recorded on the same row?',
      'Largest simultaneous shortfall','kJ/kg',42,0.1,
      'Translate each inferred vapor fraction back to enthalpy using the same liquid reference and the 200 kJ/kg difference.',[
      t('The volume-based enthalpy predictions are 230, 246, 274, 316 and 354 kJ/kg.'),
      t('Subtract the simultaneous log to obtain gaps of 0, 16, 28, 42 and 38 kJ/kg. The largest occurs at 6 s.'),
    ],'Starting at 2 s, each reported enthalpy matches the previous volume prediction. A constant offset would give nearly equal gaps throughout the record.',[
      [0.21,'That is the largest gap in quality. Multiply it by the enthalpy difference between the two phases.'],
      [38,'That is the shortfall at 8 s. The largest change in quality occurs one row earlier.']
    ]),
    num('For the four held-out enthalpies, use volume from exactly 2 s earlier. Using the displayed numbers, report the maximum absolute prediction error to the nearest 0.1 kJ/kg.',
      'Largest delayed-model miss','kJ/kg',0,0,
      'Pair the enthalpy at 10 s with the volume at 8 s. Continue through the final enthalpy row.',[
      t('The preceding volume fractions for the last four enthalpies are 0.77, 0.87, 0.74 and 0.51.'),
      t('They predict 354, 374, 348 and 302 kJ/kg. All four residuals are zero at the displayed precision.'),
    ],'The held-out section includes a reversal. During condensation the simultaneous logged enthalpy can be too high instead of too low.',[
      [20,'This is the simultaneous discrepancy at 10 s. Use the preceding volume even at the boundary between the two sets.'],
      [46,'A large change during condensation creates a simultaneous discrepancy. Test the time shift first.']
    ]),
    decide('A candidate explanation must predict all confirmation enthalpies within 1 kJ/kg. Which conclusion follows from the displayed table?',[
      ['A single constant correction to current enthalpy is enough.','At 10 and 12 s the simultaneous gaps are +20 and −26 kJ/kg. A single constant cannot cover both within tolerance.'],
      ['A one-sample delay passes this check.','It recovers the rising and falling portions without changing saturation properties.'],
      ['A simultaneous reading outside the quality relation proves the fluid is superheated.','Both properties individually remain between their saturation endpoints. The correspondence between them is in question.']
    ],1,
      'Compare the direction of simultaneous discrepancies on both sides of the reversal.',[
      t('The delayed candidate has no displayed residual. The offset candidate would need materially different corrections on consecutive rows.'),
      t('The data support a timing check. A sign-changing channel calibration error or a different upstream history could mimic a delay.'),
    ],'The first row has no recorded predecessor, so its alignment cannot be checked by this method.'),
  ],
  report:assignment('Set a defensible comparison tolerance',
    'Derive a rounding-only bound for the delayed enthalpy comparison. Then explain how a long equilibrium hold followed by a second sampling interval could distinguish a time delay from a one-row indexing error.',
    ['Propagate both rounding limits.', 'Compare the result with the 1 kJ/kg criterion.', 'Predict the outcome when sampling every second.'],[
      t('The maximum volume rounding error is 0.00005 m³/kg. Dividing by 0.080 m³/kg and multiplying by 200 kJ/kg gives 0.125 kJ/kg.'),
      t('Add 0.05 kJ/kg for enthalpy rounding. The combined bound of 0.175 kJ/kg is below the chosen criterion.'),
      t('A steady hold removes a pure delay discrepancy. During a new ramp sampled every second, a fixed 2 s delay moves the record two rows, while a one-row indexing error still moves it one row.'),
    ]),
  readings:[
    reading('Engineering thermodynamics · 2.3 Phase diagrams','https://pressbooks.bccampus.ca/thermo1/chapter/phase-diagrams/','Check which properties can change while an equilibrium mixture stays at one saturation pressure.'),
    reading('Engineering thermodynamics · 2.4 Thermodynamic tables','https://pressbooks.bccampus.ca/thermo1/chapter/thermodynamic-tables/','Locate the saturated endpoints and their difference before converting a mixture property to quality.'),
  ]
} satisfies Investigation
