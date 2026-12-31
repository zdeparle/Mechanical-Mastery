import drawings from '../../figures/cases/thermo/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'Can those two outlet readings coexist?',
  weeks:['08','10','11','14'],
  setup:'A cold stream leaves a recuperator hotter than the hot stream leaves it. What determines whether that record is possible?',
  main:{
    brief:'A proposed steady recuperator has two separate, single-phase streams. Hot fluid enters at 440 K with heat-capacity rate 1.37 kW/K. Cold fluid enters at 285 K with heat-capacity rate 0.820 kW/K. The service target is a cold outlet of 389 K. Model each heat-capacity rate as constant mass flow times constant specific heat. Neglect pressure losses, external heat leaks, shaft work, kinetic and potential energy changes. There is no storage or phase change. Flow may be ideal parallel flow or ideal counterflow, with no axial conduction. Local heat passes from hotter to cooler fluid. The minimum required local hot-minus-cold temperature difference is 12 K. Test thermodynamic feasibility only, with no surface area specified.',
    tasks:[
      num('What hot outlet temperature would supply exactly the requested service?','Hot outlet','K',377.75182481751824,.025,
        'Calculate the cold stream energy rise per second, then apply the opposite rate to the hot stream.',
        [t('Delivering the requested rise requires 0.820 × (389 − 285) = 85.28 kW. The hot stream must supply this duty.',String.raw`T_{h,o}=440-\frac{85.28}{1.37}=377.752\ \mathrm K`)],
        'The larger heat-capacity rate belongs to the hot stream. Its temperature change should be smaller than 104 K.',
        [[336,'Equal changes in temperature would require equal heat-capacity rates. Match heat rates instead.']]),
      num('What total entropy generation rate follows from the proposed terminal states? Report W/K.','Entropy generation','W/K',46.117839774076266,.08,
        'Integrate each stream’s constant heat capacity divided by absolute temperature. Add both signed rates for the entire insulated unit.',
        [t('The cold stream gains about 255.094 W/K and the hot stream loses 208.976 W/K. With no heat through the outer boundary, their sum is the generated entropy.',String.raw`\dot S_{\rm gen}=1000\left[0.820\ln\frac{389}{285}+1.37\ln\frac{377.751825}{440}\right]=46.118\ \mathrm{W/K}`)],
        'This rate is positive. The energy transfer between streams cancels in the outer balance while entropy is generated inside.',
        [[255.0939339468,'The cold stream entropy rise includes entropy transferred from the hot side. Include the signed hot-stream change.'],[-46.1178397741,'For the whole adiabatic unit take outgoing entropy flow minus incoming entropy flow.']]),
      decide('Which layout can meet the temperature-difference requirement in this model?',[
        ['Either layout because the total entropy generation is positive.','A global entropy inequality cannot establish the local direction of heat transfer at each end.'],
        ['Only counterflow maintains the specified end differences.','Pair the hot inlet with the cold outlet and the hot outlet with the cold inlet. Both differences clear the bound.'],
        ['Neither layout because the reported outlet temperatures cross.','Those outlets are at opposite physical ends in counterflow. Compare temperatures that actually meet across the wall.']
      ],1,'Locate the four temperatures physically along the exchanger. For constant capacity rates the difference is linear in cumulative heat transferred.',
        [t('Parallel flow would leave a final difference of 377.75 − 389 = −11.25 K. Counterflow gives end differences of 51 K and 92.75 K. The smaller is still above 12 K.')],
        'With both streams flowing together, infinite exchange area would only bring both toward a common temperature near 381.96 K.')
    ],
    defend:'How can a positive total entropy production coexist with an impossible proposed parallel-flow layout? Show why checking two ends suffices for the counterflow model here.',
    review:[
      t('The first law fixes the remaining terminal state irrespective of layout. The entropy changes calculated from those four states contain no information about their physical pairing.'),
      t('A parallel-flow crossover would require a local reversal of the temperature difference while the proposed duty still demands heat in the original direction. A passive exchange surface cannot sustain that profile.'),
      t('Along the hot flow let q be cumulative heat transferred since its inlet. Both local temperatures vary linearly with q under the constant-capacity assumption. Their difference therefore takes its minimum at an end.',String.raw`T_h=440-q/1.37,\qquad T_c=389-q/0.820`)
    ]
  },
  transfer:{
    brief:'A valve now bypasses part of the incoming cold stream around the counterflow core. The bypass stays at 285 K and mixes adiabatically with the heated branch after the core. The total cold flow, supply temperatures, hot capacity rate, mixed target of 389 K and 12 K minimum core approach all stay fixed. Let b be the fraction of total cold mass bypassed. Assume an ideal split and equal branch specific heats.',
    tasks:[
      num('Find the greatest bypass percentage allowed by the local temperature requirement.','Bypass ceiling','%',27.27272727272727,.03,
        'The useful heat duty is fixed. Only the fraction 1 − b receives this heat in the core. Bound that branch’s outlet temperature at the hot inlet end.',
        [t('The heated stream must leave at 285 + 104/(1 − b) K. The highest permitted outlet is 440 − 12 = 428 K. The other end still has 92.75 K available. The maximum bypass is about 27.27% of total cold flow.',String.raw`b\le1-\frac{104}{428-285}=0.272727`)],
        'At the bound, mixing a 428 K stream with the bypass in the calculated proportions returns 389 K.',
        [[100*(1-104/155),'This permits the branch outlet to reach the hot inlet temperature. Retain the required 12 K approach.']]),
      decide('Operations requests 30% bypass. Would increasing hot flow alone make the same service feasible?',[
        ['Yes, because it will raise the hot outlet temperature.','That improves the opposite end. The hot inlet temperature is unchanged.'],
        ['Yes, because the heat duty increases with bypass.','The target applies to the full mixed stream. Its inlet and outlet conditions fix the total duty.'],
        ['No, the heated branch would approach the hot inlet too closely.','Changing hot capacity rate cannot lift the fixed inlet or reduce the branch temperature needed for mixing.']
      ],2,'Work at the end where hot fluid enters. Which of those two local temperatures would a hot-flow increase actually change?',
        [t('At b = 0.30 the heated outlet must reach 433.57 K. This leaves just 6.43 K at the hot inlet, regardless of hot flow.')],
        'Even in the limit of infinite hot capacity rate, the hot stream never exceeds its 440 K supply temperature.')
    ],
    defend:'If the bypass is within its limit, would the entropy generated by the entire installation increase just because mixing now occurs? State the boundary and the conditions you use.',
    review:[
      t('Enclose the core, valve and mixer together. Fixed external inlet and outlet states, unchanged flow rates and an adiabatic boundary fix total entropy generation at about 46.12 W/K.'),
      t('The mixer now generates some of that entropy. The core contributes less. Adding a mixing penalty to the earlier total while keeping every terminal state fixed would count part of the generation twice.')
    ]
  },
  rubric:[
    'Did I compare temperatures across the same end of the exchanger in each layout?',
    'Did I distinguish whole-unit entropy generation from the local minimum temperature difference?',
    'Did I apply the fixed duty to the heated fraction and check the mixed outlet independently?'
  ]
} satisfies StudyCase
