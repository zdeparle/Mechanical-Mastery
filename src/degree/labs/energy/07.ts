import drawing from '../../figures/labs/energy/07'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a mixed stack temperature hide a poor evaporator split?',
  question:'Two gas paths recover the same total thermal power at every test setting. A single stack sensor barely changes. Which allocation gives the largest local temperature margin before the streams reunite?',
  predict:'Predict how shifting boiling duty from one path to the other affects each gas outlet temperature and the mixed temperature if total recovery stays fixed.',
  context:[
      t('The exhaust from a topping cycle enters two parallel evaporator banks at 400 °C. Each bank boils a separate stream of the same working fluid at 200 °C. Both streams enter as saturated liquid and leave as saturated vapor. Use an assigned enthalpy gain of 2000 kJ/kg for this simplified fluid.'),
      t('The gas paths have constant but unknown heat capacity rates Cₐ and Cᵦ. Neglect losses, pressure drops and changes in gas properties. The gases mix downstream of the outlet probes. The working fluid flow rates sum to 2.20 kg/s.',String.raw`C_i(400-T_i)=\dot m_i\Delta h,\qquad T_{\rm mix}=\frac{C_A T_A+C_B T_B}{C_A+C_B}`),
      t('The gas temperature falls monotonically in each bank, so the smallest local approach is its outlet temperature minus 200 °C. For this allocation study assume effective transfer area can be adjusted to deliver the tabulated duties. Check area requirements separately before treating an allocation as achievable.'),
    ],
  record:{
    title:'Evaporator allocation sweep',
    method:'Synthetic gas temperatures were computed from separate bank balances and an insulated mixing junction. Treat fluid flow rates as exact and temperatures as rounded to 0.001 °C. Identify the two capacities from runs 1 and 5. Check intermediate settings and reserve run 6 for a constrained allocation.',
    columns:['Run', 'A (kg/s)', 'B (kg/s)', 'Gas A (°C)', 'Gas B (°C)', 'Stack (°C)'],
    rows:[
      [1,1.06,1.14,294,210,262.5],
      [2,1.1,1.1,290,216.667,262.5],
      [3,1.2,1,280,233.333,262.5],
      [4,1.3,0.9,270,250,262.5],
      [5,1.45,0.75,255,275,262.5],
      [6,1.35,0.85,265,258.333,262.5],
    ]
  },
  tasks:[
    num('Use differences between runs 1 and 5 to infer the gas heat capacity rate in B. Identify the other rate as a check.',
      'Gas capacity rate in bank B','kW/K',12,0.002,
      'The gas inlet stays fixed. A decrease in boiling duty makes the gas outlet warmer.',[
      t('Bank B flow falls by 0.39 kg/s. The corresponding duty decreases by 780 kW while its gas outlet warms by 65 K.'),
      t('Dividing 780 kW by 65 K gives 12 kW/K. Bank A absorbs the same duty increase with a gas outlet change of 39 K, giving 20 kW/K.'),
    ],'Together the streams recover 4400 kW. Cooling 32 kW/K of gas by 137.5 K gives precisely that duty.',[
      [20,'This is the response of the other gas bank. Use the change in B flow and B outlet temperature.'],
      [32,'The mixed temperature identifies the combined gas capacity rate. Separate the two paths.']
    ]),
    num('When the two working-fluid flows are equal, what minimum approach does either bank experience?',
      'Smallest approach at equal allocation','ΔK',16.667,0.005,
      'Check both outlet temperatures before mixing. The boiling temperature is common to both paths.',[
      t('In run 2 bank A leaves a 90 K gap while bank B leaves only 216.667 − 200 = 16.667 K.'),
      t('Bank B sets the minimum. A 20 K requirement would be missed even with a 262.5 °C stack reading.'),
    ],'The mixed gas loses all information about how the total recovered duty was divided between the two paths.',[
      [62.5,'This subtracts the boiling temperature from the mixed reading. The streams have already left their respective exchangers.'],
      [90,'This is the larger approach in bank A. The smaller-capacity gas path cools farther.']
    ]),
    num('Ignoring valve limits, how much of the 2.20 kg/s should go to A to maximize the smaller of the two approaches?',
      'Unrestricted optimum A flow','kg/s',1.375,0.0005,
      'As A flow rises, its approach falls while the B approach rises. Locate the crossing.',[
      t('Equal outlet temperatures require the same boiling duty per unit gas capacity rate. The flow ratio must therefore be 20 to 12.'),
      t('Bank A should receive 2.20 times 20/32 = 1.375 kg/s. The remaining 0.825 kg/s goes to B.'),
    ],'Both gas outlets would then equal 262.5 °C. The smaller temperature cannot exceed the weighted average, so this allocation achieves the unrestricted upper bound.',[
      [1.1,'Equal working-fluid flow is optimal only if both gas paths cool equally per unit duty.'],
      [0.825,'This is the optimal B flow. A has the larger gas capacity rate.']
    ]),
    decide('A proposed production valve restricts A to 1.05 through 1.35 kg/s. Which allocation maximizes the smaller approach while keeping each gap at least 20 K?',[
      ['Set A to 1.35 kg/s and B to 0.85 kg/s.','The unrestricted crossing lies just above the limit. The smaller gap grows up to this endpoint.'],
      ['Set A to 1.375 kg/s and B to 0.825 kg/s.','This would equalize the approaches but exceeds the proposed valve range.'],
      ['Split the combined 2.20 kg/s equally between A and B.','The equal split misses the local limit in B.']
    ],0,
      'Determine which bank limits the approach all the way to the feasible upper endpoint. Check the reserved run.',[
      t('At the largest allowed A flow, the gas outlets in run 6 are 265 and 258.333 °C. The smaller gap is 58.333 K.'),
      t('The capacity-based forecast matches these temperatures. All lower allowed A flows impose more duty on B and therefore reduce the minimum.'),
    ],'A valve setting that maximizes the minimum thermal approach need not maximize the plant’s net electricity.'),
  ],
  report:assignment('Change the objective to net electrical output',
    'Compare runs 4 and 6 only. Both meet the 20 K rule. The topping cycle takes 12000 kW of external fuel energy and generates 4500 kW net before recovery. The bottoming system delivers 24 percent of recovered heat as electric power before extra auxiliaries of 28 kW in run 4 or 42 kW in run 6.',
    ['Check the two minimum approaches.', 'Find the total net output and fuel-based efficiency in each run.', 'Recommend a setting for a net-power objective and identify one missing design check.'],[
      t('Run 4 has a minimum approach of 50 K compared with about 58.33 K for run 6. Both recover 4400 kW, giving 1056 kW of gross bottoming power.'),
      t('The two net outputs are 5528 and 5514 kW. Divide each by the external fuel input only to get about 46.07 and 45.95 percent. The recovery heat is an internal transfer.'),
      t('Run 4 produces 14 kW more net electricity under these assumptions. Verify required exchanger areas and pressure losses before relying on the auxiliary power estimates.'),
    ]),
  readings:[
    reading('MIT Unified Engineering · 8.7 Combined Cycles for Power Production','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node67.html','Distinguish the recovered thermal stream from energy that enters the combined plant from outside.'),
    reading('MIT Unified Engineering · 18.5 Heat Exchangers','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html','Locate a minimum temperature approach within an individual heat transfer path.'),
  ]
} satisfies Investigation
