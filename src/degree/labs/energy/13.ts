import drawing from '../../figures/labs/energy/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can total flow alone set pump pressure?',
  question:'Two branches draw the same combined flow in two operating periods, yet a different terminal limits pressure reduction in each. Would a controller based only on total flow leave avoidable pump work?',
  predict:'Sketch how shifting flow from a short branch to a more restrictive branch could change the pressure needed at a fixed total flow. Predict which terminal reading controls a reduction.',
  context:[
      t('A closed water loop serves two parallel terminals. Each row is a steady demand state with a baseline pump differential of 200 kPa. The recorded pressure differences are available across each terminal assembly, including its regulating valve. Each needs at least 40 kPa.'),
      t('Assume the valves adjust to keep the listed branch flows fixed while enough differential remains. Pipe losses then stay constant within a row, and every kilopascal removed at the pump reduces both available terminal differentials by one kilopascal. Each terminal reading may overstate the actual differential by up to 5 kPa. The pump setting itself is exact.'),
      t('Choose the lowest adequate setting on a 5 kPa grid, rounding upward after allowing for reading error. Pump electrical efficiency is 0.72 at every setting for the first analysis. With flow in L/s and differential in kPa their product gives watts of hydraulic power.',String.raw`p_{\rm needed}=200+40+5-\min(p_A,p_B),\qquad P_{\rm electric}=\frac{(Q_A+Q_B)p_{\rm set}}{\eta}`),
    ],
  record:{
    title:'Branch demands and baseline terminal differentials',
    method:'Synthetic readings were calculated from common-pipe and branch-specific quadratic losses. Displayed readings define the centers of the stated error intervals. Demands and hours are exact. Compare the equal-total-flow rows first, then use all six periods for energy accounting.',
    columns:['Hours', 'A (L/s)', 'B (L/s)', 'Δp A (kPa)', 'Δp B (kPa)'],
    rows:[
      [200,8,4,72.8,88.8],
      [400,7,5,90.8,54.6],
      [300,8,2,88.2,149.8],
      [500,4,5,152.45,76.65],
      [1000,3,3,176.6,153.2],
      [700,2,4,182.6,126.6],
    ]
  },
  tasks:[
    num('Find the two protective grid settings for the first two rows. By how much does the second exceed the first?',
      'Difference in required settings','kPa',20,0.01,
      'Identify the lower terminal pressure separately in each row. Then round each resulting pump requirement up to an allowed value.',[
      t('In the first period terminal A controls. The pump must provide at least 245 − 72.8 = 172.2 kPa, requiring a 175 kPa setting.'),
      t('In the second, terminal B controls at 54.6 kPa. The requirement is 190.4 kPa, so set 195 kPa. The difference is 20 kPa.'),
    ],'A controller seeing only 12 L/s would need the higher setting to serve both periods. It would leave unnecessary margin during the first.',[
      [18.2,'This is the difference before selecting grid settings. Apply the controller’s resolution separately in each period.'],
      [0,'The total flow is 12 L/s both times, but the two branch allocations impose different requirements.']
    ]),
    num('Apply the protective rule to all six rows. What electrical energy does the pump use over the listed hours?',
      'Electricity with branch-aware settings','kW·h',5104.16667,0.05,
      'Multiply each total flow by its own updated setting and duration. Divide by efficiency and convert watt-hours to kilowatt-hours.',[
      t('The six settings are 175, 195, 160, 170, 95 and 120 kPa. The associated total flows are 12, 12, 10, 9, 6 and 6 L/s.'),
      t('Summing the six products of flow, setting and hours gives 3675000 W·h of hydraulic work. The electrical total is about 5104.17 kW·h.'),
    ],'In the second row the worst-case limiting differential is 54.6 − 5 − 5 = 44.6 kPa. Reducing one more grid step would leave 39.6 kPa.',[
      [3675,'This is hydraulic energy. Include the electrical losses by dividing by 0.72.'],
      [4931.25,'This uses the grid without the 5 kPa allowance for a terminal reading that is too high.']
    ]),
    num('What percentage of baseline pumping electricity does the branch-aware policy save over this demand history?',
      'Electrical saving','%',26.204819,0.01,
      'Calculate baseline energy with the same flows, durations and efficiency at a constant 200 kPa.',[
      t('The sum of total flow times hours is 24900 L/s times hours. At 200 kPa the baseline uses 4980 kW·h of hydraulic energy, or about 6916.67 kW·h of electricity.'),
      t('The reduction is 1812.50 kW·h. Divide by baseline electricity and multiply by 100 for about 26.20 percent.'),
    ],'Because both efficiencies are identical here, the same percentage follows from the hydraulic energy ratio.',[
      [73.79518,'That is the fraction of baseline electricity still consumed, expressed as a percentage.'],
      [28.70482,'This larger saving omits the specified terminal measurement allowance.']
    ]),
    decide('A flow-only lookup must assign one protective setting per distinct total flow. Which weakness appears in these data?',[
      ['A single 175 kPa setting works whenever the total is 12 L/s.','In the second period this would leave only 24.6 kPa at terminal B under adverse reading error.'],
      ['No flow-only setting can protect the required terminal.','It can meet the requirement by choosing the higher setting for each repeated flow.'],
      ['Both terminals can be protected at the cost of extra pump work.','It needs 195 kPa at 12 L/s and 120 kPa at 6 L/s to cover both allocations.']
    ],2,
      'Check both repeated totals and use the more demanding setting whenever the controller cannot distinguish two rows.',[
      t('At 12 L/s the first period loses 20 kPa of potential reduction for 200 h. At 6 L/s the fifth loses 25 kPa for 1000 h.'),
      t('The extra electrical energy is (12 times 20 times 200 + 6 times 25 times 1000) divided by 720, or 275 kW·h.'),
    ],'The benefit of branch information depends on how often each allocation occurs. These six periods cannot determine behavior at untested flows.'),
  ],
  report:assignment('Check the efficiency assumption',
    'Suppose reduced-speed operation gives the branch-aware policy a constant electrical efficiency of only 0.66. Baseline efficiency remains 0.72. The customer requires a saving of at least 20 percent.',
    ['Recompute electricity and percentage saving.', 'Find the minimum reduced-speed efficiency for the stated saving.', 'Name a measurement needed to replace the constant efficiency model.'],[
      t('At 0.66 the revised electrical total is 3675/0.66 = 5568.18 kW·h. The saving falls to about 19.50 percent, just below the criterion.'),
      t('The allowed electrical input is 0.80 times 6916.67 kW·h. The revised efficiency must be at least 3675 divided by that allowance, about 0.6642.'),
      t('Measure pressure rise, flow and electrical input together at each operating point. Verify that control valves can maintain both demands before assigning a saving to pressure reduction.'),
    ]),
  readings:[
    reading('US Department of Energy · Improving pumping system performance','https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf','Review the difference between pump performance and system performance, including the effect of throttling.'),
    reading('MIT Unified Engineering · 2.5 Control volume form of the conservation laws','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node19.html','Check the control-volume boundary used to turn pressure rise and volumetric flow into hydraulic power.'),
  ]
} satisfies Investigation
