import drawings from '../figures/term/06'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 6,
  title: 'How fast can the embossing line run?',
  lead: 'A heated roller presses a raised pattern into a moving sheet. Each pitch excites the spring-loaded head. Choose the fastest setting that keeps the head engaged and leaves each patch at the right temperature.',
  subjects: [
    {course:'heat', week:'05', method:'Use a finite contact time in a lumped heating model.'},
    {course:'vibrations', week:'04', method:'Predict forced motion near a measured resonance.'},
    {course:'controls', week:'13', method:'Apply the measured disturbance sensitivity at each forcing frequency.'},
    {course:'machine', week:'04', method:'Compare minimum and maximum spring compression with the travel limits.'},
  ],
  givens: [
    'The simulated line offers 4, 6 or 8 pitches per second. One sinusoidal disturbance acts per pitch at frequency f in Hz. Consider steady running with negligible higher harmonics and a stable unsaturated controller.',
    'With the roller engaged, use one linear mode with natural frequency 6.00 Hz, damping ratio 0.100 and stiffness k. In the equation below, x is the change in compression from the mean. The force amplitude F₀ would cause 0.500 mm of static deflection without feedback.',
    'The closed-loop disturbance amplitude divided by the open-loop amplitude is 0.80 at 4 Hz, 0.50 at 6 Hz and 0.90 at 8 Hz. The measured ratios apply to the spring travel. The mean compression is set mechanically.',
    'Spring compression must stay within 0.100–3.000 mm inclusive. If the linear calculation predicts zero or negative compression, flag loss of contact. The linear model then cannot predict the actual separated motion.',
    'A patch enters at 20.0 °C. While engaged, it sees a 100.0 °C roller for half a pitch period. Use a verified lumped time constant of 0.0500 s throughout the allowed compression band. The exit temperature must lie in 82.0–95.0 °C inclusive.',
  ],
  model: String.raw`m\ddot x+c\dot x+kx=F_0\cos(2\pi f t)\quad\text{with feedback disconnected}`,
  first: {
    brief: 'The spring seat gives 1.000 mm mean compression. Compare the offered speeds.',
    tasks: [
      {...num('At 8 Hz, what exit temperature would a patch reach if contact were maintained?',
        'Exit temperature','°C',77.07961625118479,.02,
        'Track the temperature difference still left between patch and roller. A patch spends only half a period under the roller.',[
          t('At 8 Hz the contact duration is 0.0625 s. The temperature gap falls exponentially from 80 K.',String.raw`t_c=\frac{1}{2f},\qquad T_r-T_e=(T_r-T_i)e^{-t_c/\tau}`),
          t('Subtract the remaining gap from the roller temperature.',String.raw`T_e=100-80e^{-0.0625/0.0500}=77.08\,^\circ\mathrm C`),
        ],'The patch remains cooler than the roller. A higher pitch rate shortens the heating interval.',[
          [93.4332001100881,'This gives a full period to heating. The patch spends only half that period under the roller.'],
          [42.92038374881521,'The exponential is the fraction of the temperature gap still left. Subtract the remaining gap from the roller temperature.'],
        ]), unitWords:'v1'},
      num('What is the controlled spring travel amplitude at 4 Hz? Report the one-sided swing about the mean.',
        'Controlled amplitude','mm',.7001188574259726,.0006,
        'Normalize the complex dynamic stiffness by k. Then apply the measured amplitude ratio for the same frequency.',[
          t('Let r = f/fₙ. With feedback disconnected the forcing amplitude divided by the dynamic stiffness gives the motion.',String.raw`X_{\rm open}=\frac{F_0/k}{\sqrt{(1-r^2)^2+(2\zeta r)^2}}`),
          t('At r = 4/6 the open-loop swing is 0.87515 mm. Feedback leaves 80% of that swing.',String.raw`X=0.80X_{\rm open}=0.70012\ \mathrm{mm}`),
        ],'The spring moves about 1.400 mm from one extreme to the other. Its mean position is a separate setting.',[
          [.8751485717824657,'That is the motion with the loop open. Use the measured disturbance sensitivity.'],
          [1.4002377148519452,'That is peak to peak. Compression moves by one amplitude on either side of the mean.'],
        ]),
      num('At 6 Hz, what one-sided swing does the controlled linear model predict before applying the contact check?',
        'Linear amplitude','mm',1.25,.0005,
        'At the natural frequency the spring and inertia contributions cancel in the dynamic stiffness. The damping contribution remains.',[
          t('The ratio r is one. In the linear model the uncorrected motion is amplified by 1/(2ζ).',String.raw`X_{\rm open}=\frac{0.500}{2(0.100)}=2.50\ \mathrm{mm}`),
          t('At this frequency feedback leaves half the amplitude.',String.raw`X=0.50(2.50)=1.250\ \mathrm{mm}`),
        ],'A predicted swing larger than the mean compression requires a contact check before using any temperature result.',[
          [2.5,'That is the open-loop resonance amplitude. Apply the sensitivity at 6 Hz.'],
          [.25,'This scales the static deflection by the controller ratio but skips the mechanical amplification.'],
        ]),
      decide('Which rate belongs on the production trial sheet at this spring setting?',[
        ['4 Hz, where the compression band and exit temperature both pass.','Compression stays near 0.300–1.700 mm. With contact, the patch exits at about 93.43 °C.'],
        ['6 Hz, where the predicted heating time fits the temperature band.','The estimated swing exceeds the preload travel. The full-contact temperature prediction is unusable there.'],
        ['8 Hz, where operating above the mode limits the spring motion.','The head stays engaged in the model but the short exposure heats the patch to only 77.08 °C.'],
      ],0,'First screen the travel on both sides of the mean. Apply the contact heating law only to rates that pass.',[
        t('At 6 Hz the linear lower extreme would be −0.250 mm. Flag separation. At 4 and 8 Hz the amplitudes are approximately 0.700 and 0.547 mm, so both stay inside the travel band.'),
        t('At the two remaining rates, use half a pitch period for heating.',String.raw`T_e(4)\approx93.43\,^\circ\mathrm C,\qquad T_e(8)\approx77.08\,^\circ\mathrm C`),
        t('Select 4 Hz. At 8 Hz the roller stays engaged but the patch is too cold.'),
      ],'The negative linear extreme is a model warning. It cannot tell you how far the roller lifts off.'),
    ],
    defend: 'A colleague recommends the rate with the smallest feedback sensitivity. What independent record could settle the disagreement?',
    review: [
      t('I would run 4 Hz. The controller attenuates the 6 Hz disturbance most, but the open-loop response is much larger there. Its estimated 1.250 mm swing would unload a spring set to 1.000 mm.'),
      t('I would record spring compression and normal force against pitch phase. Zero normal force would indicate lost contact. Even with positive force, travel outside 0.100–3.000 mm would take us outside the verified heating model.'),
    ],
  },
  revision: {
    brief: 'A seat adjustment sets mean compression to 1.500 mm. A repeat characterization confirms the same mode, force amplitude, controller ratios and heating time constant in the permitted travel band.',
    tasks: [
      {...num('At 6 Hz, give the exact smaller clearance to the two spring-compression limits. Use a negative value for a violation.',
        'Smaller travel margin','mm',.15,0,
        'Work from the new mean to both extremes. Leave the specified 0.100 mm compression at the light end and check the 3.000 mm cap at the other.',[
          t('At resonance the corrected amplitude is 0.50 × 0.500/(2 × 0.100) = 1.250 mm.',String.raw`c_{\min}=1.500-1.250=0.250,\qquad c_{\max}=1.500+1.250=2.750\quad(\mathrm{mm})`),
          t('Subtract in the direction that gives a positive margin for acceptable compression.',String.raw`\min(0.250-0.100,\ 3.000-2.750)=0.150\ \mathrm{mm}`),
        ],'The lightly compressed part of the cycle governs even though the upper extreme is close to 3 mm.',[
          [.25,'This is the upper travel margin or the minimum compression itself. The lower allowed compression is 0.100 mm.'],
          [-.35,'That is the lower margin with the original 1.000 mm spring setting.'],
        ]), context:'length limit', limitFeedback: {
        below:'This understates the remaining travel. Find each compression extreme at the new seat setting before subtracting the limits.',
        above:'The spring would cross a limit if you used that much extra swing. Check the reserve at both ends with the new mean compression.',
      }},
      {...num('At 6 Hz with maintained contact, what temperature should the patch have on leaving the roller?',
        'Patch exit temperature','°C',84.88995177299506,.02,
        'Use the verified time constant at the new setting. Only the interval spent under the roller contributes.',[
          t('At six pitches per second, a half period lasts 1/12 s. This is 5/3 time constants.',String.raw`t_c/\tau=1/[2(6)(0.0500)]=5/3`),
          t('The remaining gap to the roller is about 15.11 K.',String.raw`T_e=100-80e^{-5/3}=84.89\,^\circ\mathrm C`),
        ],'The result lies between the 4 Hz and 8 Hz predictions under continuous contact.',[
          [97.14608053221981,'This uses a full pitch period. The patch leaves halfway through it.'],
          [35.110048227004945,'You have added the remaining gap to the starting temperature. Track the gap below the hot roller instead.'],
        ]), unitWords:'v1'},
      decide('What is the fastest rate to qualify with the adjusted seat?',[
        ['8 Hz, since the extra mean force now guarantees enough heating.','The repeat characterization gives the same contact time constant. The added preload cannot lengthen an 8 Hz exposure.'],
        ['6 Hz, where spring travel and temperature both stay in range.','The compression spans 0.250–2.750 mm and the predicted exit is 84.89 °C. The faster rate remains too cold.'],
        ['4 Hz, since changing the spring seat leaves the resonance in place.','The resonance remains, but the available travel relative to it has changed. Check the new minimum and maximum.'],
      ],1,'A resonant response is acceptable if it stays inside the prescribed range. Which faster settings also pass the thermal screen?',[
        t('The new mean leaves both 4 and 6 Hz inside the compression band. Their exit temperatures are about 93.43 and 84.89 °C.'),
        t('At 8 Hz the swing is only 0.547 mm, yet the thermal limit still fails.',String.raw`100-80e^{-10/8}\approx77.08<82\quad({}^\circ\mathrm C)`),
        t('The fastest qualifying rate is 6 Hz.'),
      ],'The adjustment moved the mean compression. It did not move the natural frequency or change the dwell time.'),
    ],
    defend: 'Give the speed recommendation and the condition on which its heating calculation rests. What would you measure after adjustment?',
    review: [
      t('I would advance 6 Hz to a combined trial. Its tighter spring margin is 0.150 mm. Continuous contact gives an exit temperature about 2.89 K above the minimum.'),
      t('I would synchronize spring travel and patch exit temperature on the same run. Exit below 82 °C while travel stays in range would challenge the assumed heating time constant or the half-pitch contact duration.'),
    ],
  },
  rubric: [
    'Did I combine mechanical amplification and controller sensitivity at the same frequency?',
    'Did I check both compression limits and stop using the contact model when the spring unloads?',
    'Did I test heating at the actual dwell and explain why additional preload helps only some rates?',
  ],
  extension: 'At 6 Hz and 1.500 mm mean compression, by what percentage could the disturbance force amplitude increase before a travel limit is reached? Assume the controller remains linear.',
  extensionNotes: [
    t('Measure travel from the new mean. The spring has 1.400 mm to spare toward minimum compression and 1.500 mm toward maximum compression. The lower limit binds first.'),
    t('At 6 Hz the controlled amplitude was 1.250 mm. At fixed frequency the linear model makes it proportional to force amplitude.',String.raw`\frac{\Delta F}{F_0}=\frac{1.400}{1.250}-1=0.12`),
    t('A 12% increase reaches the limit. The compression would range from 0.100 to 2.900 mm. Both endpoints remain inside the stated thermal model’s range.'),
  ],
} satisfies DesignReview
