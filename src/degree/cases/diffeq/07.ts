import drawings from '../../figures/cases/diffeq/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'How long can the stamp keep printing?',
  weeks:['02','03','06','07'],
  setup:'A heated stamp prints, rests and repeats. What state carries between prints, and when would you check a temperature ceiling?',
  main:{
    brief:'Model the stamp as one uniform body with heat capacity 60 J/K. A heater delivers 24 W to it for 24 s, then switches off for 36 s. Repeat indefinitely from an initial stamp temperature of 21 °C. The surrounding air stays at 21 °C throughout, with a conductance of 1.5 W/K in both intervals. Outward heat loss equals conductance times stamp temperature above air. Neglect heat exchange with the printed sheet and every other path. Switching takes no time and adds no impulse of heat. To protect the simulated print quality, the stamp must stay within 8.80 K above 21 °C at all times. Use seconds, positive temperature rise and unrounded intermediate values.',
    tasks:[
      num('What temperature rise does the stamp reach at the end of the first heating interval?','First peak','ΔK',7.219013822495576,.003,
        'Find the constant temperature excess that would remove all 24 W. Track how fast the gap to that level closes.',
        [t('Write θ for temperature above 21 °C. During a print, 60θ′ = 24 − 1.5θ. The equilibrium rise is 16 K and the time constant is 40 s.',String.raw`\theta(24)=16(1-e^{-24/40})=7.2190\ \mathrm{K}`)],
        'A perfectly insulated stamp would gain 24 × 24/60 = 9.60 K. A body losing heat must gain less.',
        [[9.6,'This stores all the heater energy. The stamp already loses heat during the first print.'],[16,'This is the asymptotic rise if the heater never switches off.']]),
      num('Find the limiting peak temperature rise after many complete cycles.','Repeating peak','ΔK',9.29243671484898,.004,
        'Start at a peak, propagate through the rest and the next print, then require the two peaks to match.',
        [t('Between peaks a previous rise decays for 60 s. The fresh contribution comes only from the last 24 s. Set the next peak equal to the current one.',String.raw`p_{j+1}=e^{-60/40}p_j+16(1-e^{-24/40}),\qquad p_\infty=\frac{16(1-e^{-0.6})}{1-e^{-1.5}}=9.2924\ \mathrm{K}`)],
        'The peak must exceed that of an isolated print but remain below the continuous-heating equilibrium.',
        [[6.4,'Averaging the power gives the cycle mean at steady repetition. A ceiling applies to the entire waveform.']]),
      decide('When does this sequence first violate the quality ceiling?',[
        ['During the first print','That would be possible for a sufficiently well insulated stamp. Include the concurrent loss here.'],
        ['During the second print','The first rest leaves a small positive excess. Its surviving part carries the next peak just over the ceiling.'],
        ['After the second print, on some later cycle','Evaluate the first two peaks before using the limiting value to infer timing.'],
        ['The ceiling holds indefinitely','A low mean does not bound the largest instantaneous temperature.']
      ],1,'During each print the temperature rises toward the powered equilibrium. Check the second endpoint using the actual residual.',
        [t('The second peak is 7.2190 × (1 + exp(−1.5)) = 8.8298 K. Temperature is continuous, so it crosses the ceiling before switch-off.')],
        'Successive contributions shrink, so the second peak stays below the limiting one.')
    ],
    defend:'Explain why the end of a heating interval controls this limit. Which part of your argument would fail if the printed sheet released stored heat during the rest?',
    review:[
      t('Separate the state from its slope. Energy conservation keeps temperature continuous across a finite power step. The slope changes immediately by 24/60 = 0.40 K/s in magnitude.'),
      t('The same equation applies on both sides with a different constant input. A positive rise decays toward zero during the rest. During heating every reachable rise is below 16 K, so it increases.'),
      t('Contributions from earlier prints form a geometric sequence with ratio exp(−1.5). This proves convergence and identifies the second print as the first miss. If the sheet supplies heat later, a rest interval could contain a larger peak and would need its own balance.')
    ]
  },
  transfer:{
    brief:'A fan runs only during each 36 s rest. It replaces the room air with air from a 23 °C cabinet. During the rest the entire conductance of 3.0 W/K connects the stamp to this cabinet air. At the start of each print the original 21 °C air and 1.5 W/K conductance return. Keep the original heater program, starting condition and ceiling. Measure every rise from the original 21 °C reference.',
    tasks:[
      num('What limiting peak rise follows with the cabinet fan running on every rest?','Fan-assisted peak','ΔK',8.946840221397366,.004,
        'During the rest, decay toward a rise of 2 K. During the print, use the original equilibrium and time constant.',
        [t('Let a = exp(−24/40) and b = exp(−36/20). A peak p falls to 2 + (p − 2)b before printing resumes.',String.raw`p=16(1-a)+a[2+(p-2)b]\quad\Longrightarrow\quad p=\frac{16(1-a)+2a(1-b)}{1-ab}=8.9468\ \mathrm{K}`)],
        'The new recurrence multiplies changes by ab ≈ 0.091. Initial conditions fade faster than in the original program.',
        [[7.9392459673,'This gives the stronger cooling path air at 21 °C. The cabinet shifts the resting equilibrium.']]),
      decide('The rest timer accepts whole seconds. Which shortest option satisfies the ceiling for repeated operation with this fan?',[
        ['36 s','This is enough only under a colder inlet assumption.'],
        ['40 s','Start this rest at the ceiling. The next print ends above it, and the fixed peak of the repeating cycle is also too high.'],
        ['41 s','A rest of this length maps an 8.80 K peak to a slightly lower one.'],
        ['No finite rest suffices','A very long rest brings the stamp close to 23 °C. Start a print there to check feasibility.']
      ],2,'Propagate a peak exactly at the ceiling through one candidate rest and print. A smaller next peak bounds every later cycle.',
        [t('At a peak of 8.80 K the next peak is at most 8.80 K when the following inequality holds. Equality occurs at about 40.8782 s. The next peak decreases as rest length increases, so the shortest whole setting is 41 s.',String.raw`16(1-a)+a(2+6.8e^{-r/20})\le8.80`)],
        'At infinite rest the limiting peak approaches 16 − 14a ≈ 8.32 K. The finite threshold is plausible.')
    ],
    defend:'How would fitting one faster decay to the entire cycle distort the fan decision? Explain how you verified that the longer rest also protects the early prints.',
    review:[
      t('The fan changes both the slope coefficient and the temperature toward which the stamp relaxes. Its 20 s time constant belongs only to the rest. During a print the earlier 40 s time constant still governs.'),
      t('With a 41 s rest the cycle map is increasing and sends the ceiling below itself. The first peak starts below the ceiling, and a rest toward 23 °C cannot produce a higher temperature than that peak. This bounds every print, including startup.')
    ]
  },
  rubric:[
    'Did I use continuity of stored energy to justify carrying a nonzero state across both switches?',
    'Did I identify the first failed print with actual peak values and explain why the cycle mean would miss it?',
    'Did I account for the warmer fan air and show that the selected integer rest time bounds all later peaks?'
  ]
} satisfies StudyCase
