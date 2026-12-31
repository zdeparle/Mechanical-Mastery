import drawing from '../../figures/labs/energy/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'What does a mixing valve destroy without losing heat?',
  question:'An insulated thermal store contains six liquid parcels. One routing scheme mixes all six. A second mixes the upper and lower groups separately. Which leaves enough hot liquid for the next batch?',
  predict:'Predict whether equal stored energy guarantees equal ability to supply a process at a specified temperature. What should happen to entropy when unequal temperatures equilibrate?',
  context:[
      t('Treat the store as an insulated closed system containing one incompressible liquid with constant specific heat 4.18 kJ/(kg·K). Neglect pressure, elevation, bulk motion, tank storage and mixing work. The environment is at T₀ = 290 K. Temperatures are absolute.'),
      t('For each set of parcels allowed to mix, conservation of energy gives its final mass-weighted temperature. The entropy increase of that set equals the entropy generated because no heat crosses the boundary.',String.raw`T_f=\frac{\sum_i m_i T_i}{\sum_i m_i},\qquad S_{\rm gen}=\sum_i m_i c\ln\frac{T_f}{T_i}`),
      t('The lost work potential is T₀ times the generated entropy. As an independent check, sum the thermal exergy of every parcel before and after mixing using the same environment.',String.raw`X(m,T)=mc\left[T-T_0-T_0\ln\left(\frac{T}{T_0}\right)\right]`),
    ],
  record:{
    title:'Inventory before routing',
    method:'Synthetic parcel masses and uniform temperatures were chosen to model a stratified store. Treat values as exact. The two groups occupy separate regions. Use every row once in each alternative. The group labels have no effect when mixing all parcels.',
    columns:['Group', 'Mass (kg)', 'Temperature (K)'],
    rows:[
      [1,100,360],
      [1,50,346],
      [1,100,337],
      [2,100,323],
      [2,50,314],
      [2,100,300],
    ]
  },
  tasks:[
    num('What uniform temperature results when the divider opens and the entire store equilibrates?',
      'Final temperature after complete mixing','K',330,0.01,
      'Sum mass times temperature before dividing by total mass. The common specific heat cancels.',[
      t('The three upper parcels contribute 87000 kg·K and the three lower parcels contribute 78000 kg·K. Each group contains 250 kg.'),
      t('Dividing 165000 kg·K by 500 kg gives 330 K. The heat stored above the reference is 500 times 4.18 times 40 = 83600 kJ.'),
    ],'Keeping the groups separate would yield 348 and 312 K. Their mass-weighted mean is also 330 K.',[
      [348,'This is the final temperature of the upper group alone.'],
      [312,'This is the final temperature of the lower group alone.']
    ]),
    num('Calculate the exergy destroyed when all six parcels mix to the common temperature.',
      'Work potential destroyed by full mixing','kJ',1203.18513,0.1,
      'Use a separate logarithm for each parcel and keep the signs of the contributions. Multiply the sum by the environmental temperature.',[
      t('Sum 4.18 times each mass times the natural logarithm of 330 divided by its initial temperature. The resulting entropy increase is about 4.14891 kJ/K.'),
      t('At 290 K this destroys about 1203.19 kJ of work potential. The hotter parcels lose entropy and the cooler parcels gain more.'),
    ],'The initial exergy is about 6487.95 kJ and the fully mixed exergy is about 5284.77 kJ. Their difference checks the calculation.',[
      [4.148914,'This is the entropy generated in kJ/K. Convert it to work potential using the reference temperature.'],
      [0,'The energy ledger closes because the store is insulated. Entropy still increases as the parcels equilibrate.']
    ]),
    num('How much more exergy remains when each group mixes internally but the divider stays shut, compared with complete mixing?',
      'Work potential retained by separation','kJ',902.98031,0.1,
      'Compare the two final states. Both alternatives start from the same inventory.',[
      t('Use the two final parcels of 250 kg at 348 and 312 K. Their thermal exergies sum to about 6187.75 kJ.'),
      t('Subtract 5284.77 kJ to obtain approximately 902.98 kJ retained by separation. Internal mixing within each group still destroys about 300.20 kJ.'),
    ],'If the two final groups were then mixed, the added destruction would be the same 902.98 kJ. Splitting the process into steps leaves the total unchanged.',[
      [300.20482,'That is the exergy still destroyed within the separated groups. Compare it with the full-mixing loss.'],
      [6187.74986,'This is the total final exergy with the divider shut. Subtract the fully mixed value.']
    ]),
    decide('A batch requires 230 kg delivered at or above 345 K, without external heating or mixing during withdrawal. Which route meets the requirement?',[
      ['Either route supplies the batch because both store 83600 kJ above ambient.','The fully mixed liquid is cooler than the required delivery temperature.'],
      ['Draw from group 1 after mixing the groups separately.','The upper 250 kg equilibrate at 348 K, leaving 20 kg after the batch.'],
      ['Neither route works because only 150 kg initially exceed 345 K.','Some hotter parcels can transfer energy to the cooler parcel in the upper group while leaving the group above the target.']
    ],1,
      'Check both temperature and available mass at the outlet. Assume each mixed group can be drawn independently.',[
      t('With the divider shut the upper group has 3 K of temperature margin, whereas full mixing falls short by 15 K.'),
      t('This is a delivery-temperature requirement. The retained work potential measures energy quality. Counting it as extra heat would double count energy.'),
    ],'The model assumes that withdrawal leaves the lower liquid undisturbed. Entrainment could use up the small temperature margin.'),
  ],
  report:assignment('Bound accidental entrainment',
    'Before withdrawal, some of the 312 K liquid leaks into the already mixed 348 K upper group. The added mass remains there and equilibrates. Find the maximum entrainment compatible with the 345 K threshold and test a 25 kg leak.',
    ['Solve the upper-group energy balance at the limiting temperature.', 'Evaluate the 25 kg case.', 'Specify an observation that can distinguish unwanted mixing from external heat loss.'],[
      t('Cooling 250 kg by 3 K releases 3135 kJ. Each kilogram entering at 312 K needs a 33 K rise, or 137.94 kJ, to reach 345 K.'),
      t('The largest addition is 3135/137.94 = 250/11 kg. At 0.01 kg increments, 22.72 kg meets the limit and 22.73 kg would cool the pool below 345 K. With 25 kg the upper pool reaches (250 times 348 + 25 times 312)/275 = 344.73 K. It fails despite the extra mass.'),
      t('Compare both groups’ mass and temperature histories. Internal exchange conserves total stored energy in the ideal tank. A falling total calls for a separate search for heat loss or an unrecorded stream.'),
    ]),
  readings:[
    reading('MIT Unified Engineering · 6.5 Irreversibility, Entropy Changes, and Lost Work','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node48.html','Connect entropy generated inside an insulated system to work potential lost relative to a specified environment.'),
    reading('MIT Unified Engineering · 6.7 Examples of Lost Work in Engineering Processes','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node50.html','Check which transfers cross the system boundary before calling an exergy reduction a destruction.'),
  ]
} satisfies Investigation
