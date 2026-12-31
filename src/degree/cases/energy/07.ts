import drawings from '../../figures/cases/energy/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Which end sets the steam flow?',
  weeks:['01','06','07'],
  setup:'Draw both streams against cumulative heat exchanged. Mark every location where a temperature difference could control the answer.',
  main:{
    brief:'A fictional unfired recovery unit receives exhaust at 500 °C with constant heat capacity rate 400 kW/K. The gas first boils water at 230 °C, then preheats incoming liquid from 80 to 230 °C in counterflow. Use prescribed illustrative liquid inlet, saturated liquid and saturated vapor enthalpies of 340, 1,000 and 2,800 kJ/kg. Temperatures vary linearly with duty in the preheater. Require gas at least 20 K hotter than water everywhere and stack discharge at least 150 °C. Neglect losses and pressure drops. Treat these as feasibility limits with adjustable area. The topping unit supplies 75 MW net from 250 MW of external fuel. The bottoming cycle adds 560 kJ net electric work per kilogram before an additional 2.0 MW recovery-unit auxiliary load.',
    tasks:[
      num('What is the greatest steady flow of saturated vapor compatible with every stated constraint?','Steam flow','kg/s',55.5555555556,.001,'Apply the temperature approach at the exit of the boiling section as well as at the stack.',[
        t('Gas at the section boundary must reach no lower than 250 °C. Maximum boiling duty is 400(500 − 250) = 100,000 kW.'),
        t('Boiling requires 1,800 kJ/kg, giving 55.556 kg/s. The overall stack balance would permit 140,000/2,460 = 56.911 kg/s.')],
        'The tighter section condition controls.',[[56.9105691,'This uses the entire heat balance without checking the internal approach.']]),
      num('Find the stack temperature at that greatest permitted flow.','Stack discharge','°C',158.3333333,.001,'Use the full enthalpy gain per kilogram, including preheating.',[
        t('The gas gives up 55.5556 × 2,460 ≈ 136,667 kW. Dividing by 400 kW/K gives 341.667 K of cooling.'),
        t('The stack therefore reaches about 158.333 °C.')],
        'The cold-end approach is more than 78 K.',[[250,'This is the gas temperature before liquid preheating.']]),
      num('Find the net electric efficiency of the combined plant at that operating point, expressed as a percentage of external fuel input.','Net efficiency','%',41.64444444,.001,'Recovered exhaust heat crosses an internal boundary. Check the additional electrical load.',[
        t('Bottoming output before recovery auxiliaries is 55.5556 × 560/1,000 ≈ 31.111 MW.'),
        t('Net power is about 75 + 31.111 − 2 = 104.111 MW. Dividing by 250 MW of external fuel input gives about 41.644% efficiency.')],
        'The recovered heat is internal to the combined plant.',[[42.4444444,'The extra recovery-unit electrical demand has not yet been deducted.']]),
      decide('A proposal derives flow solely from cooling the gas to 150 °C. Why can the result violate the recovery specification?',[
        ['Meeting the exhaust target leaves too little temperature difference at the boiling exit.','The latent duty must be delivered at sufficiently high temperature.'],['No water can evaporate below the exhaust inlet temperature.','The hotter gas can supply boiling heat.'],['The cold-end difference establishes adequate approach throughout.','Stream slopes change at the phase boundary.']],0,'Check the temperature at each change of heat capacity behavior.',[
          t('At 56.91 kg/s, boiling alone cools the gas to about 243.9 °C, below the required 250 °C.')],
        'Conservation alone cannot guarantee a required local temperature difference.')
    ],
    defend:'Explain which temperature differences suffice to screen this model. Show why increasing area alone cannot justify exceeding your flow result under the specified approach rule.',
    review:[
      t('The gas cools monotonically across the isothermal boiler. Its smallest temperature difference there is at the boiling exit. In the preheater, the difference of two linear temperature profiles is linear in exchanged duty. Its minimum is at an endpoint.'),
      t('The required stack temperature is at least max(150, 80 + 20) °C. The steam rate is bounded by two available duties.',String.raw`\dot m\le\min\left(\frac{400(500-250)}{1800},\frac{400(500-150)}{2460}\right)`),
      t('At the controlling flow the boiling-exit difference is exactly 20 K. Area can affect conductance, but the prescribed duty fixes the gas temperature there. A higher flow needs a changed boundary or requirement.')
    ]},
  transfer:{
    brief:'At another condition the gas still enters at 500 °C. Its heat capacity rate falls to 340 kW/K and the required stack floor rises to 210 °C. All water states and the 20 K minimum approach stay fixed.',
    tasks:[
      num('Find the new maximum feasible steam flow.','New steam flow','kg/s',40.081300813,.001,'Recompute both limits. The controlling location can change.',[
        t('The boiler permits 340 × 250/1,800 ≈ 47.222 kg/s. The stack permits 340 × 290/2,460 ≈ 40.081 kg/s.')],
        'The total-duty constraint now controls.',[[47.2222222,'This assumes the original limiting location still governs.']]),
      num('Find the gas temperature immediately after the boiling section at this new limit.','Section boundary','°C',287.804878,.001,'Apply only the latent duty up to this point.',[
        t('The gas temperature is 500 − 40.0813 × 1,800/340 ≈ 287.805 °C.')],
        'The approach at this boundary now exceeds 57 K.'),
      decide('If the minimum approach alone is relaxed from 20 K to 15 K in the revised case, what changes in the modeled maximum?',[
        ['It rises in proportion to the extra approach.','The limiting stack floor does not change.'],['It stays fixed because the stack floor still binds.','The stack restriction still caps total heat recovery.'],['It falls because the gas capacity rate is smaller.','That rate was already used in the revised case.']],1,'Determine which inequality is active at the revised point.',[
          t('Both approach checks are slack. Lowering their threshold cannot increase the stack-limited duty.')],
        'Review the governing inequality after each change.')
    ],
    defend:'Identify one limitation that could reduce the actual attainable flow even when both idealized inequalities pass.',
    review:[
      t('An installed exchanger may have insufficient area or be affected by fouling. The assumed adjustable-area screen cannot determine heat-transfer rate at fixed conductance.'),
      t('For design follow-up, request section conductances, pressure losses and operating characteristics at the revised gas rate before assigning a physical capacity.')
    ]},
  rubric:['Did I track both the phase boundary and the cold end?','Did I avoid counting recovered heat as an additional external fuel?','Did I recompute the controlling constraint after the stack limit changed?']
} satisfies StudyCase
