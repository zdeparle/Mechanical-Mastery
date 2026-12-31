import drawings from '../../figures/cases/circuits/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'Does the logger mark a clean power loss?',
  weeks:['02','03','04','06'],
  setup:'A power monitor watches one capacitor while two supplies feed the same node. What must you know about the disconnected source before you can predict when a threshold will be crossed?',
  main:{
    brief:'A simulated event logger watches node X with an ideal, unloaded comparator. One branch connects X through 2.40 kΩ to a 9.60 V source. A second connects X through 8.20 kΩ to an independent 5.00 V source. A 3.30 kΩ resistor and a 47.0 µF capacitor each connect X directly to ground. Both ideal sources share ground. Each voltage is measured relative to ground. After a long steady interval the entire 9.60 V branch opens at t = 0. Its resistor then carries no current. All other connections remain intact. The logger marks the first downward crossing of 2.00 V. The desired delay is 200 to 235 ms inclusive. Treat components and switching as ideal and ignore comparator propagation time.',
    tasks:[
      num('What node voltage is present immediately after the branch opens?','Initial voltage','V',5.477058177826565,.003,
        'At steady state the capacitor current is zero. Use the intact resistive network for the initial voltage, then ask whether any impulse of current is available.',
        [t('Sum the three currents leaving X before the switch opens. Expressing resistances in kΩ gives currents in mA. The finite branch currents cannot jump the capacitor voltage.',String.raw`\frac{V_0-9.60}{2.40}+\frac{V_0-5.00}{8.20}+\frac{V_0}{3.30}=0,\qquad V(0^+)=V_0=5.47706\ \mathrm V`)],
        'This voltage is above 5.00 V, so before the event the independent 5 V branch actually receives a small current.',
        [[9.6*3.3/5.7,'This uses the original high-voltage divider alone. The second supply also has a current path before the event.'],[5*3.3/11.5,'That is the final divider voltage. The capacitor must first discharge.']]),
      num('At what elapsed time should the logger mark the event?','Crossing delay','ms',217.57551733053216,.08,
        'Find the new divider voltage. To determine the resistance seen by the capacitor, suppress the surviving voltage source and leave the opened branch open.',
        [t('The new equilibrium is 5 × 3.30/11.50 = 1.43478 V. The effective resistance is 8.20 kΩ in parallel with 3.30 kΩ, giving τ = 110.593 ms.',String.raw`t=\tau\ln\frac{V_0-V_\infty}{2.00-V_\infty}=217.576\ \mathrm{ms}`)],
        'The threshold lies between the starting and final voltages. After two time constants the node is just below 2 V.',
        [[156.25098894,'This assumes only the ground resistor discharges the capacitor. The remaining source sets a nonzero final voltage.'],[73.451863046,'Shorting a source through its resistor leaves a path to ground. The branch was opened in this test.']]),
      decide('A colleague proposes replacing the remaining resistive network with a single resistor to ground equal to its Thévenin resistance. Would that preserve the timestamp?',[
        ['Yes, the resistance and capacitor fix the whole decay.','They fix the time constant. The particular threshold also depends on the equilibrium voltage.'],
        ['No, the replacement would predict an earlier crossing.','The replacement pulls the capacitor toward zero with the same time constant and the same initial voltage.'],
        ['No, the replacement would keep the voltage above threshold forever.','An unpowered finite resistor to ground ultimately brings a charged capacitor to zero.']
      ],1,'Compare the two curves at one common positive time. Both have the same exponential factor.',
        [t('With a zero final voltage the crossing becomes τ ln(V₀/2.00), about 111.4 ms. The real 5 V branch delays the crossing by supporting X.')],
        'As the remaining source voltage tends to zero, the two models approach the same response.')
    ],
    defend:'How would a current measurement in the 5 V branch help distinguish the two proposed models? Give the direction just before switching and again at the threshold.',
    review:[
      t('Choose current positive from X toward the 5 V source. Initially the difference is +0.477 V, giving about +58.2 µA.'),
      t('At the threshold X is below the source by 3.00 V. That branch carries about 366 µA into X. The original timestamp meets the requested window.'),
      t('A resistor to ground alone cannot reverse its current while X stays positive. A valid equivalent at the capacitor port needs both a source and a resistance.')
    ]
  },
  transfer:{
    brief:'The source module is revised. Before the event the circuit is unchanged. At t = 0 the 9.60 V terminal now switches to an ideal 0 V clamp, leaving the 2.40 kΩ resistor connected. Retain the same delay window, threshold and backup supply. A common capacitor value must work with both module versions.',
    tasks:[
      num('How large must the capacitance be, at minimum, for the clamped version to delay the mark by 200 ms?','Minimum capacitance','µF',127.97497041210238,.06,
        'Install each candidate C before the long steady interval. Which voltage is then independent of C? Use all three resistors to find the clamped port resistance and compute the new final voltage.',
        [t('The three resistors in parallel give 1.188145 kΩ. The 5 V branch supplies a Norton current of 5/8.20 mA, giving a final voltage of 0.72448 V.',String.raw`C_{\min}=\frac{0.200}{1188.145\ln[(5.47706-0.72448)/(2-0.72448)]}=127.975\ \mathrm{\mu F}`)],
        'For the original 47 µF capacitor this topology would cross in only 73.45 ms. The required capacitance is more than double.',
        [[43.20339032,'This lower bound belongs to the open branch. The clamped branch adds a discharge path.']]),
      decide('Can one ideal capacitor meet the delay window in both versions?',[
        ['Yes, choose the minimum needed with the clamp.','That capacitor would keep the open version above threshold much longer than 235 ms.'],
        ['Yes, any value between the two separate minimum capacitances works.','Both lower bounds must be met, and each version imposes an upper bound too.'],
        ['No, the permitted capacitance intervals are disjoint.','The open version can tolerate only about 50.76 µF before its mark becomes late.']
      ],2,'At fixed threshold the delay is proportional to capacitance in each topology. Check the upper timing limit for the slower one.',
        [t('The open version allows at most about 50.764 µF. The clamp requires at least about 127.975 µF. These bounds alone rule out a common capacitor. For a setting rounded to hundredths, the open range is 43.21 to 50.76 µF and the clamped range is 127.98 to 150.37 µF.')],
        'Averaging the independent capacitor choices changes both delays but leaves their ratio fixed.')
    ],
    defend:'What information would you add to the module interface description so a future designer could reproduce the timing calculation?',
    review:[
      t('Specify the source impedance and terminal behaviour in both powered and disabled states. Identify which components remain connected and whether the backup can exchange current in either direction.'),
      t('Include the initial dwell and comparator threshold. Matching the active voltage alone does not specify the decay after the event.')
    ]
  },
  rubric:[
    'Did I use the intact network for initial charge and the switched topology for subsequent motion?',
    'Did I distinguish the equivalent source voltage from the resistance that sets the time scale?',
    'Did I compare complete capacitance intervals for both disabled states before recommending a component?'
  ]
} satisfies StudyCase
