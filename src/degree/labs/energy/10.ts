import drawing from '../../figures/labs/energy/10'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Is the heat pump borrowing from the buffer tank?',
  question:'A building receives its required heat for a full hour. The plant log includes two defrost intervals and the buffer tank ends cooler. Can the same hour repeat indefinitely at the reported electrical input?',
  predict:'Predict whether a negative temperature rise during defrost belongs in the heat pump’s hourly output. What would a lower ending storage state imply about a performance ratio based on delivered heat?',
  context:[
      t('A fixed water flow has a heat capacity rate of 1.00 kW/K through the heat pump. The table gives temperatures immediately before and after that unit. During the simulated defrost periods heat is drawn from the loop, producing a negative contribution. A separate downstream resistance heater transfers all of its electrical input to the water.'),
      t('Each row applies from the previous end time through the listed end, starting at zero minutes. The listed main power includes compressor, fans and circulation. The measured water temperature difference already captures the net thermal delivery of that part of the plant. Use hours for the time increments.',String.raw`Q_{\rm plant}=\sum_i [C(T_{o,i}-T_{i,i})+P_{{\rm aux},i}]\Delta t_i`),
      t('A lossless buffer supplies or stores the difference between plant production and the building’s constant 10.0 kW demand. A positive storage change means the buffer gains energy. Take its available energy at the start as 1.00 kW·h above the empty limit, with no upper limit in this exercise.'),
    ],
  record:{
    title:'Unequal heating and defrost intervals',
    method:'Synthetic interval averages were prescribed to represent heating, two reverse heat-flow intervals and recovery. Use the displayed values as exact constants over each interval. Use all rows, first for the plant ledger and then for a separate storage check.',
    columns:['End (min)', 'Outlet (°C)', 'Inlet (°C)', 'Main (kW)', 'Aux (kW)'],
    rows:[
      [12,41,29,3,0],
      [18,29,34,2.5,6],
      [29,41,31,2.8,0],
      [44,41,30,3,0],
      [47,27,34,2.6,6],
      [60,44,31,3.4,0],
    ]
  },
  tasks:[
    num('How much net heat did the main unit alone add to the water over the hour?',
      'Signed heat pump output','kW·h',8.95,0.002,
      'Subtract inlet from outlet, multiply by the duration of that row and retain the sign.',[
      t('The six intervals last 12, 6, 11, 15, 3 and 13 minutes. The corresponding main heat rates are 12, −5, 10, 11, −7 and 13 kW.'),
      t('The positive intervals total 588 kW·min and the two defrost events remove 51 kW·min. Dividing the signed sum by 60 gives 8.95 kW·h.'),
    ],'The auxiliary heater contributes 6 kW for a total of nine minutes, or 0.90 kW·h. It belongs in the plant ledger separately.',[
      [9.8,'This discards the heat withdrawn during defrost. The water loop loses energy over both events.'],
      [10.65,'Taking absolute values turns defrost withdrawals into additional heating.']
    ]),
    num('Compute the ratio of net plant heat added to the loop, including backup, to total electricity consumed.',
      'Plant COP','',2.53866,0.001,
      'Integrate the two electrical power columns and the two thermal contributions separately. Form a single ratio of energies.',[
      t('The main unit uses 2.98 kW·h and resistance backup uses 0.90 kW·h. Total electrical input is 3.88 kW·h.'),
      t('The plant delivers 8.95 + 0.90 = 9.85 kW·h. The ratio is about 2.539.'),
    ],'The 10.0 kW·h building delivery exceeds the energy added to the loop by 0.15 kW·h. The buffer must supply the difference.',[
      [2.57732,'Using 10 kW·h of building heat draws on stored energy. The numerator here is heat added by the plant.'],
      [3.003356,'That is the main unit alone. Include backup electricity and heat at the same boundary.']
    ]),
    num('Track the buffer from its stated initial energy. How much remains at its lowest point during the hour?',
      'Minimum available storage','kW·h',0.2,0.002,
      'Update storage using plant power minus 10 kW in each row. The lowest value can occur before the end.',[
      t('After the first three intervals the buffer holds 1.40, 0.50 and 0.50 kW·h.'),
      t('The final three values are 0.75, 0.20 and 0.85 kW·h. The minimum occurs at 47 minutes.'),
    ],'Within each row the net power is constant, so the energy varies linearly. Checking interval ends and the initial state captures the minimum.',[
      [0.85,'This is the final amount after recovery. Look immediately after the second defrost event.'],
      [0.8,'That is the largest draw below the starting level. Subtract it from the starting energy.']
    ]),
    decide('The operator wants a repeatable one-hour schedule with no unmet load and the same buffer energy at both ends. Does the recorded schedule qualify?',[
      ['Yes, every interval has nonnegative available storage.','That proves the first hour can finish, but the next starts with less available energy.'],
      ['No, because the main unit temporarily removes heat during defrost.','Backup and storage can cover a temporary deficit. The relevant question is the integrated storage balance.'],
      ['No, because stored heat drops by 0.15 kW·h each hour.','It completes once with positive reserve but cannot repeat indefinitely on the same initial charge.']
    ],2,
      'Passing a minimum-energy test during one hour is different from returning to the starting state.',[
      t('The second hour would start at 0.85 kW·h and reach a minimum of 0.05 kW·h. The third would need more than its starting reserve provides.'),
      t('A repeatable performance comparison must include the cost of restoring the buffer or select an interval with no net storage change.'),
    ],'This synthetic hour represents one operating condition. It cannot replace a seasonal estimate across weather and load histories.'),
  ],
  report:assignment('Price the missing recovery',
    'A controller may add resistance heating after minute 47 without changing the rest of the log. Total electrical demand must remain at or below 9 kW. Find the constant additional power needed over the last 13 minutes and the resulting storage-neutral COP.',
    ['Restore the initial buffer energy.', 'Check peak electrical demand across all intervals.', 'Recalculate COP over the closed storage cycle.'],[
      t('Restoring 0.15 kW·h in 13 minutes needs 0.15 times 60 divided by 13 = 0.6923 kW of additional resistance heat.'),
      t('The final electrical level becomes about 4.0923 kW. The maximum still occurs during the second defrost at 2.6 + 6 = 8.6 kW, within the stated limit.'),
      t('Electricity rises to 4.03 kW·h for 10.00 kW·h of delivered heat. The repeatable COP is about 2.4814. Additional tank losses would require more recovery.'),
    ]),
  readings:[
    reading('MIT Unified Engineering · 3.4 Refrigerators and Heat Pumps','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node25.html','Compare heat delivered on the heating side with total work input and identify the relevant control boundary.'),
    reading('ENERGY STAR · Air-source heat pumps','https://www.energystar.gov/products/air_source_heat_pumps','Check what an air-source heat pump transfers between the outdoor environment and the building.'),
  ]
} satisfies Investigation
