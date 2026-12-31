import drawing from '../../figures/labs/thermo/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Where did the inlet energy go during filling?',
  question:'A rigid receiver warms as several charges of gas enter at different temperatures. The gas alone appears to lose energy to its surroundings. Can the receiver wall account for the entire discrepancy?',
  predict:'Predict how moving the control surface from just inside the wall to just outside it changes the treatment of energy transferred from the gas to the wall.',
  context:[
      t('Initially the receiver contains 1.000 kg of an ideal gas at 300 K and its wall is at 300 K. The gas has constant specific heats of 1.05 kJ/(kg·K) at constant pressure and 0.75 kJ/(kg·K) at constant volume. There is one inlet and no outlet. Neglect shaft work, bulk kinetic energy and elevation changes.'),
      t('The table gives cumulative gas mass in the receiver, a constant inlet temperature for each new charge, and uniform final gas and wall temperatures after each charge. The flowing gas carries enthalpy. The gas retained in the receiver stores internal energy.',String.raw`H_{\rm in}=\sum_i(m_i-m_{i-1})c_p T_{{\rm in},i},\qquad \Delta U_g=c_v(m_jT_j-m_0T_0)`),
      t('Take heat leaving the combined gas and wall as positive. Charges 1 through 4 are externally insulated. Infer one constant wall heat capacity C from that period. An external cooling condition may have changed during charge 5.',String.raw`Q_{\rm out}=H_{\rm in}-\Delta U_g-C(T_w-T_{w,0})`),
    ],
  record:{
    title:'Successive charges into one receiver',
    method:'Synthetic states were constructed by assigning inlet histories, wall storage and an external energy transfer, then solving for gas temperature. Gas temperature is rounded to 0.001 K. Other inputs are exact. Use the first four charges to identify wall storage and hold out charge 5.',
    columns:['Charge', 'Mass (kg)', 'Inlet (K)', 'Gas (K)', 'Wall (K)'],
    rows:[
      [1,1.2,300,313.333,304],
      [2,1.5,315,329.533,311],
      [3,1.7,330,339.235,316],
      [4,2,320,350.55,321],
      [5,2.4,305,356.903,326],
    ]
  },
  tasks:[
    num('How much enthalpy entered through the inlet over charges 1 through 4?',
      'Incoming enthalpy','kJ',332.325,0.005,
      'Find each new mass by differencing successive receiver masses. Account for the initial gas before applying the flow property.',[
      t('The first four masses admitted are 0.20, 0.30, 0.20 and 0.30 kg. The inlet temperatures are 300, 315, 330 and 320 K.'),
      t('The four enthalpy contributions are 63.000, 99.225, 69.300 and 100.800 kJ. They sum to 332.325 kJ.'),
    ],'The total added mass is 1.00 kg. Its mass-weighted inlet temperature is 316.5 K.',[
      [237.375,'That uses the constant-volume heat capacity at the inlet. Flow work accompanies the incoming mass.'],
      [332.0625,'The simple average inlet temperature assigns equal weight to unequal charges.']
    ]),
    num('Use the initial state and the end of charge 4 to infer the wall heat capacity.',
      'Wall heat capacity','kJ/K',1.5,0.001,
      'The gas mass changes. Subtract initial stored energy from final stored energy before assigning any difference to the wall.',[
      t('Gas storage rises by 0.75 times (2 times 350.55 − 1 times 300), or 300.825 kJ.'),
      t('The wall takes the remaining 31.500 kJ over a 21 K rise. Its fitted heat capacity is 1.500 kJ/K.'),
    ],'At the earlier endpoints this predicts 6.0, 16.5 and 24.0 kJ of wall storage. The gas energy deficits agree to within 0.001 kJ.',[
      [31.5,'That is the energy stored in the wall. Divide it by the wall temperature change.'],
      [0,'External insulation prevents heat from escaping the combined system. Heat can still move from the gas to the wall.']
    ]),
    num('For charge 5 alone, find the heat transferred out of the combined control volume under the calibrated model.',
      'Unaccounted outflow','kJ',3.9996,0.002,
      'Use the change in gas storage between rows 4 and 5. Count the last wall temperature rise once.',[
      t('The last 0.40 kg carries 128.100 kJ. The gas storage change is 0.75 times (2.4 times 356.903 − 2 times 350.55), or 116.6004 kJ.'),
      t('The wall stores another 7.5 kJ. Subtracting both storage changes leaves 3.9996 kJ outward.'),
    ],'Across the entire run, the gas deficit is about 43.0 kJ and the wall accounts for 39.0 kJ. The residual agrees with the last-charge calculation.',[
      [11.4996,'This is the gas-only deficit. The wall gains 5 K during the final charge.'],
      [-3.9996,'A positive result here denotes heat leaving the combined gas and wall.']
    ]),
    decide('The insulation model is retained for charge 5 only if its combined residual is at most 0.10 kJ in magnitude. Which conclusion is defensible?',[
      ['Retain insulation because the gas ends hotter than the supply.','Flow work can raise the gas above the inlet temperature even with some heat leaving.'],
      ['Recheck inlet and wall data before treating charge 5 as insulated.','The combined residual exceeds the criterion. The model attributes it to heat leaving, but other assumptions also need checking.'],
      ['Count the entire gas deficit as external heat loss.','A large portion is internally transferred to the warming wall.']
    ],1,
      'Separate evidence that the model misses the data from evidence about a specific physical cause.',[
      t('The approximately 4.0 kJ residual is forty times the exercise limit. The much smaller calibration residuals support examining what changed in the final charge.'),
      t('A discrepancy in the inlet temperature assigned to the final mass would alter the same energy balance.'),
    ],'A layer of gas at a different temperature near the wall could also make a single gas reading unrepresentative of total stored energy.'),
  ],
  report:assignment('Challenge the diagnosis with a second explanation',
    'Suppose the final inlet temperature channel read too high but the combined receiver stayed insulated. Find the corrected temperature that would close the final balance. A separate check limits inlet error to ±2 K.',
    ['Solve for the required inlet temperature.', 'Compare the implied error with the independent bound.', 'Propose a measurement to distinguish heat loss from spatial temperature variation.'],[
      t('The last charge needs 116.6004 + 7.5 = 124.1004 kJ if no external heat leaves. Divide by 0.40 times 1.05 to find about 295.477 K.'),
      t('The required reduction is about 9.523 K. The ±2 K check permits only 0.84 kJ of change, leaving roughly 3.16 kJ unexplained.'),
      t('Use distributed gas temperature samples and independent wall heat-flow observations during a repeated synthetic fill. Check mass-weighted gas temperature before interpreting the residual as external transfer.'),
    ]),
  readings:[
    reading('Engineering thermodynamics · 5.2 Mass and energy conservation equations in a control volume','https://pressbooks.bccampus.ca/thermo1/chapter/5-2-steady-flow-and-transient-flow/','Compare the energy transported with incoming mass to the energy stored inside a fixed control volume.'),
    reading('Engineering thermodynamics · 5.3 Applications of the mass and energy conservation equations in steady flow devices','https://pressbooks.bccampus.ca/thermo1/chapter/5-5-application-of-the-mass-and-energy-conservation-equations-in-steady-flow-devices/','Follow the effect of moving the system boundary around both sides of a heat transfer.'),
  ]
} satisfies Investigation
