import drawing from '../../figures/labs/thermo/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Does subcooling improve the refrigerator at the wall socket?',
  question:'A proposed refrigerator exchanges heat between the high-pressure liquid line and the compressor suction line. Its supplier reports a better cycle coefficient of performance. Does the complete package meet both cooling and electrical requirements?',
  predict:'Both refrigerant lines pass through an insulated exchanger outside the refrigerated space. Trace one joule from the liquid into the suction vapor. Does it count as cooling removed from the space at that exchanger?',
  context:[
      t('Use one steady refrigerant stream at 0.030 kg/s in each alternative. Station 1 is the evaporator outlet, 2 the compressor inlet, 3 the compressor outlet, 4 the condenser outlet, 5 the throttle inlet and 6 the throttle outlet entering the evaporator.'),
      t('The baseline bypasses the internal exchanger. In the proposed cycle the liquid sheds heat from 4 to 5 and the suction vapor absorbs it from 1 to 2. Treat this exchanger as externally insulated. The compressor and valve are adiabatic, with negligible kinetic and potential energy changes throughout.',String.raw`q_L=h_1-h_6,\qquad w_c=h_3-h_2,\qquad q_H=h_3-h_4`),
      t('Use 90 percent electrical-to-shaft efficiency in both packages. Other electrical loads draw 0.020 kW in the baseline and 0.120 kW in the proposal. These losses occur outside the refrigerated space. Package COP is useful cooling rate divided by all electrical power drawn.'),
    ],
  record:{
    title:'Specific enthalpies around the circuit',
    method:'The synthetic enthalpies were constructed from steady component energy balances for an illustrative fluid. Treat them and the stated rates as exact exercise data. Use all six stations for each alternative. The values are not a property table or a verified hardware operating point.',
    columns:['Station', 'Baseline (kJ/kg)', 'Proposed (kJ/kg)'],
    rows:[
      [1,400,400],
      [2,400,425],
      [3,443,475],
      [4,250,250],
      [5,250,225],
      [6,250,225],
    ]
  },
  tasks:[
    num('Find the internal heat transfer rate in the proposal as a positive magnitude. Check both sides.',
      'Internal transfer','kW',0.75,0.001,
      'Look at 1 to 2 and 4 to 5. These are two views of one transfer.',[
      t('Vapor gains 425 − 400 = 25 kJ/kg. Liquid loses 250 − 225 = 25 kJ/kg.'),
      t('At 0.030 kg/s either side gives 0.750 kW. The two signed changes sum to zero.'),
    ],'The throttle maintains the same enthalpy between 5 and 6. It does not undo the liquid cooling.',[
      [1.5,'Adding the two magnitudes counts the same energy twice.'],
      [25,'That is the enthalpy change per kilogram. Multiply by refrigerant mass flow to obtain a rate.']
    ]),
    num('How much heat does the proposed evaporator remove per second from the refrigerated space?',
      'Proposed cooling rate','kW',5.25,0.002,
      'Choose the two refrigerant stations that actually bound the evaporator.',[
      t('The proposed evaporator takes the refrigerant from 225 to 400 kJ/kg, an increase of 175 kJ/kg.'),
      t('At the specified flow this is 5.250 kW. The baseline takes 150 kJ/kg or 4.500 kW.'),
    ],'Proposed shaft work is 50 kJ/kg, so 175 + 50 = 225 kJ/kg must leave at the condenser. The 475 to 250 kJ/kg drop confirms it.',[
      [6,'This uses compressor inlet enthalpy and counts heat absorbed from the internal exchanger as a second external load.'],
      [4.5,'That is the baseline evaporator duty. The proposed inlet liquid has been cooled before expansion.']
    ]),
    num('What is the proposed package COP after motor losses and other electrical loads?',
      'Proposed package COP','',2.9384328,0.001,
      'Divide shaft demand by the motor efficiency, then add the external loads before computing the ratio.',[
      t('The compressor requires 0.030 times 50 = 1.50 kW of shaft input. The motor draws 1.50/0.90 = 1.6667 kW.'),
      t('The package draws about 1.7867 kW, so the cooling COP is 5.25/1.7867 or about 2.9384.'),
    ],'The baseline draws 1.29/0.90 + 0.020 kW and achieves a COP of about 3.0963. The electrical ranking differs from the shaft ranking.',[
      [3.5,'This is the refrigerant cycle COP using only shaft work. Move the power boundary to the socket.'],
      [3.15,'This includes the motor loss but leaves out 0.120 kW of additional draw.']
    ]),
    decide('The design requires at least 5.00 kW of cooling and a package COP of at least 3.00 at the given flow. Which option advances unchanged?',[
      ['Advance the baseline because it has higher package COP.','Its useful cooling is only 4.50 kW at the prescribed flow.'],
      ['Advance the proposal because its cycle COP is 3.50.','Its electrical COP falls short even though it supplies enough cooling.'],
      ['Advance neither because each misses a package requirement.','The baseline misses capacity and the proposal misses package efficiency.']
    ],2,
      'Use both requirements on the same package and distinguish refrigerant cycle COP from package COP.',[
      t('The baseline cycle COP is 150/43 or about 3.488. The proposal improves it to 175/50 = 3.500 but needs more support power.'),
      t('The improvement is too small to preserve the ranking at the electrical boundary.'),
    ],'A larger refrigeration effect per kilogram need not imply a larger actual cooling rate if changing suction conditions also changes compressor mass flow.'),
  ],
  report:assignment('Set an auxiliary power budget',
    'With the stated proposed cycle and flow fixed, find how much auxiliary electrical power is compatible with a package COP of 3.00. Then ask how much would match the baseline package COP.',
    ['Compute both auxiliary ceilings.', 'Quantify the reduction from the proposed 0.120 kW.', 'Identify one compressor assumption to examine before changing the design.'],[
      t('A COP of 3.00 permits 5.25/3 = 1.75 kW total. Subtracting motor demand leaves 0.08333 kW for auxiliaries. At least 0.03667 kW must be removed.'),
      t('Use the unrounded baseline COP, 4.50/(1.29/0.90 + 0.020). Matching it leaves 5.25 divided by that COP minus 1.50/0.90, or 13/450 kW for auxiliaries. At five decimals, allow at most 0.02888 kW and cut at least 0.09112 kW.'),
      t('Check mass flow at the new suction density, compressor efficiency and the actual external loads. An energy balance by itself cannot establish that the compressor can operate at the prescribed flow.'),
    ]),
  readings:[
    reading('Purdue ME 200 · Vapor-compression refrigeration','https://engineering.purdue.edu/~wassgren/teaching/ME20000/NotesAndReading/Lec35_Reading_Wassgren.pdf','Identify where the useful cooling load enters the refrigerant and where compression work enters the cycle.'),
  ]
} satisfies Investigation
