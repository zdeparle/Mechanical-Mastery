import drawings from '../figures/term/03'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 3,
  title: 'Can a pull switch ignore a brief tug?',
  lead: 'Thread tension rises briefly at each splice. A jam starts with the same force and holds it. A polymer tie moves one plate of a capacitor. Select the trip setting that tells the two events apart.',
  subjects: [
    {course:'diffeq', week:'03', method:'Solve a first-order response from a relaxed initial state.'},
    {course:'physics2', week:'04', method:'Convert the changing gap to a capacitance ratio.'},
    {course:'solids', week:'02', method:'Carry the axial load through engineering stress, strain and extension.'},
    {course:'materials', week:'11', method:'Use the way the elastic and viscous elements share load to predict creep.'},
  ],
  givens: [
    'In the simulated switch each pull applies 20 N in tension as a step. At release, tension drops to zero. The relaxed tie starts at length 50.0 mm and area 10.0 mm². Each event begins after full recovery. Neglect inertia.',
    'Creep tests support an elastic spring and a viscous element in parallel. Both experience the same strain ε. Their stresses add, with elastic modulus E = 500 MPa and viscosity η. Use the supplied law during loading and unloading.',
    'Tie extension closes an initially 0.400 mm gap one for one. Treat the plates as parallel with constant overlap and dielectric. Ignore fringing, electrical delay and attraction. C₀ is the unloaded capacitance.',
    'Choose C/C₀ = 1.25 or 1.60. The switch trips on reaching the setting, including at the instant of release. Tripping does not change the pull. It must ignore pulls lasting up to and including 0.200 s and trip by 1.00 s on a sustained pull.',
  ],
  model: String.raw`\sigma=E\varepsilon+\eta\,\frac{d\varepsilon}{dt},\qquad \varepsilon(0)=0`,
  first: {
    brief: 'The tie lot on the line has η = 500 MPa·s. Model a single splice and a single jam at this viscosity.',
    tasks: [
      num('Under a sustained pull, what extension does the tie approach after a long hold?',
        'Limiting extension','mm',.2,.0001,
        'At a constant final extension the viscous stress vanishes. Convert engineering strain back to a change in length.',[
          t('The section carries a constant engineering stress. The long-time spring strain follows by setting the strain rate to zero.',String.raw`\sigma=20/10=2\ \mathrm{MPa},\qquad \varepsilon_\infty=2/500=0.004`),
          t('Multiply the strain by the initial length.',String.raw`x_\infty=L\varepsilon_\infty=50(0.004)=0.200\ \mathrm{mm}`),
        ],'The limiting extension leaves half the original gap open, so the ideal plates never touch.',[
          [.004,'That is the strain. Multiply by the relaxed length to get extension in millimetres.'],
          [0,'The viscous element delays the stretch. Once strain stops changing, the spring carries the full load.'],
        ]),
      {...num('At exactly what travel from rest does the moving plate first reach the 1.60 setting?',
        'Travel to threshold','mm',.15,0,
        'The capacitance ratio gives the old gap divided by the new gap. Travel is the amount of gap removed.',[
          t('Let g denote the initial separation. The same permittivity and area multiply both capacitances.',String.raw`R=\frac{C}{C_0}=\frac{g}{g-x}`),
          t('At the higher threshold, 0.250 mm of separation remains.',String.raw`x=g(1-1/R)=0.400(1-1/1.60)=0.150\ \mathrm{mm}`),
        ],'Reinsert 0.150 mm into the gap formula. A 37.5% closure produces a 60% capacitance increase.',[
          [.25,'This is the separation at the trip point. Subtract it from the initial separation.'],
          [.24,'A linear fractional change would require a small motion. The gap changes appreciably at this setting.'],
        ]), context:'length limit', limitFeedback: {
        below:'The gap at that travel is still too wide to trip. Check the ratio of the original gap to the separation that remains.',
        above:'That travel exceeds what the switch needs to trip. Distinguish plate travel from the gap that remains at the instant of switching.',
      }},
      num('How long after the start of a sustained pull does the 1.25 setting trip?',
        'Trip delay','s',.5108256237659905,.001,
        'Find the required travel from the gap ratio, then ask what fraction of the initial extension deficit remains.',[
          t('With the two elements in parallel, extension tends exponentially to the static value. The time constant is η/E = 1.00 s.',String.raw`x(t)=\frac{LF}{AE}(1-e^{-t/\tau}),\qquad \tau=\eta/E`),
          t('At R = 1.25 the travel is 0.400(1 − 1/1.25) = 0.080 mm. The sustained extension is 0.200 mm.',String.raw`e^{-t/\tau}=1-\frac{0.080}{0.200}=0.60`),
          t('Take a logarithm of the remaining fraction.',String.raw`t=-\tau\ln(0.60)=0.51083\ \mathrm s`),
        ],'The extension rises during the pull. As soon as stress returns to zero, the tie begins to contract.',[
          [.4,'Using the initial rate for the whole stroke misses the growing load carried by the spring.'],
          [.6931471805599453,'This is the time to half the final stretch. The exact gap law requires only 40% of that final stretch.'],
        ]),
      decide('Which trip setting meets both timing requirements on this lot?',[
        ['Use 1.25, with a trip after the splice but inside the deadline.','Its 0.511 s crossing comes after every ordinary pull has ended and before the jam deadline.'],
        ['Use 1.60, since the tie can eventually reach that travel.','The tie does reach that travel. It takes 1.386 s, which misses the jam deadline.'],
        ['Reject both, since a splice and a jam start at the same stress.','The two begin alike, but a splice unloads before the lower threshold is reached.'],
      ],0,'A permitted trip time lies in an interval open at the lower end and closed at the upper end.',[
        t('For a trip requiring travel x, the remaining extension fraction sets its time.',String.raw`t=-\tau\ln(1-x/x_\infty)`),
        t('The 1.25 and 1.60 settings require 0.080 and 0.150 mm. Their delays are 0.511 and 1.386 s. Only the 0.511 s delay at the 1.25 setting lies in the allowed interval.',String.raw`0.200\ \mathrm s<t\le1.00\ \mathrm s`),
      ],'After unloading the tie contracts, so a short isolated pulse cannot trigger later during recovery.'),
    ],
    defend: 'Why does a slow pull response help here? Explain what would change if someone used the series model from the materials lesson.',
    review: [
      t('I would select 1.25. The parallel viscous element initially carries the pull, allowing brief splices to finish before the plate has moved 0.080 mm. A jam lasts long enough for that motion.'),
      t('In a series model the spring would take the full step immediately. Its 0.200 mm elastic extension would cross both thresholds at once. An independent gap record showing an immediate jump of that size would invalidate the selection.'),
    ],
  },
  revision: {
    brief: 'A replacement tie has η = 125 MPa·s under the same test conditions. Its measured elastic modulus and dimensions match the first lot.',
    tasks: [
      num('For a 0.200 s pull on the replacement tie, find the greatest C/C₀ attained during the event, including recovery.',
        'Peak capacitance ratio','ratio',1.379948962255225,.001,
        'Locate the peak using the direction of motion on either side of unloading. Recompute the time constant for this lot.',[
          t('The maximum travel occurs at release. During loading the extension rises toward 0.200 mm. With zero stress it decays.',String.raw`\tau=125/500=0.250\ \mathrm s`),
          t('Use the exact separation at release.',String.raw`x=0.200(1-e^{-0.200/0.250})=0.110134\ \mathrm{mm}`),
          t('The gap is still positive throughout recovery.',String.raw`R_{\max}=\frac{0.400}{0.400-0.110134}\approx1.37995`),
        ],'This peak is above the lower electrical setting even though the pull ends at the permitted duration.',[
          [1.099667994624956,'This uses the former 1 s time constant. The new viscosity changes how quickly the tie creeps.'],
          [1.2753355179413892,'This linearizes the capacitance about the initial gap. Use the actual remaining separation.'],
        ]),
      num('Find the trip delay for a sustained pull with the replacement tie and the 1.60 setting.',
        'Replacement delay','s',.34657359027997253,.0006,
        'The modulus still sets the limiting extension. The viscosity controls the time to approach it.',[
          t('The higher setting requires 0.150 mm out of the limiting 0.200 mm. A quarter of the initial extension deficit remains.',String.raw`\frac{x_\infty-x}{x_\infty}=0.25`),
          t('The new time constant is 0.250 s.',String.raw`t=-0.250\ln(0.25)=0.34657\ \mathrm s`),
        ],'Reducing only the viscosity to a quarter cuts every fixed-travel crossing time to a quarter.',[
          [1.3862943611198906,'The required travel is unchanged. The old time constant no longer applies.'],
          [.12770640594149762,'This is the replacement delay at the lower setting. Recheck which gap belongs to 1.60.'],
        ]),
      decide('What setting belongs on the replacement switch?',[
        ['Keep 1.25 because the limiting extension is unchanged.','The limiting gap agrees, but this lot trips 1.25 after only 0.128 s. An ordinary splice can set it off.'],
        ['Use 1.60 because even the longest splice ends before it trips.','The 1.60 setting avoids the splice peak and trips a sustained jam after about 0.347 s.'],
        ['Hold both because each can trip on a full-length splice.','A full 0.200 s splice reaches about 1.380. The higher setting still clears it.'],
      ],1,'Evaluate both the longest permitted splice and the deadline for a continuing pull.',[
        t('Compare the splice peak with the settings and then test the higher threshold against the jam deadline.',String.raw`1.25<1.37995<1.60,\qquad 0.200<0.34657<1.00\quad(\mathrm s)`),
        t('Select 1.60. The unchanged static extension does not preserve the original timing decision.'),
      ],'Starting partially stretched would reduce the time to trip. This decision covers fully recovered ties.'),
    ],
    defend: 'Which parameter of the switch needs a fresh check when lots change? Give a test that could expose a failure hidden by a static pull.',
    review: [
      t('I would record the 1.60 setting with the replacement lot. The static gap and stress remain unchanged, but the fourfold drop in viscosity puts the 1.25 crossing inside an ordinary splice.'),
      t('I would apply one 0.200 s pulse and one sustained step after full recovery, recording the gap independently. A peak ratio at or above 1.60 on the short pulse or a trip later than 1.00 s on the step would reject the setting.'),
    ],
  },
  rubric: [
    'Did I derive the time response from the parallel stress law and distinguish it from a series connection?',
    'Did I use the remaining gap to convert travel into a capacitance ratio?',
    'Did I test the longest ordinary pull, the jam deadline and the assumed starting state?',
  ],
  extension: 'Test the replacement tie at 1.60 with incomplete recovery. Two 0.200 s splices are separated by 0.100 s with no load. Starting relaxed, does the switch trip during the second pull? Carry the remaining extension through both transitions.',
  extensionNotes: [
    t('The replacement tie has time constant 0.250 s. Its equilibrium extension is 0.200 mm under load and zero during the rest. At a load change, the equilibrium value jumps but the actual extension is continuous.'),
    t('At each transition, decay the distance from the new equilibrium. Start the first pull with x = 0.',String.raw`x_{\rm end}=x_{\rm eq}+(x_{\rm start}-x_{\rm eq})e^{-\Delta t/0.250}`),
    t('For durations in seconds the three extensions are 0.11013, 0.07383 and 0.14331 mm. Peak capacitance occurs at the end of the second pull. The ratio is 0.400/(0.400 − 0.14331) ≈ 1.558, below the chosen 1.60.'),
    t('The second peak is higher than the first because some strain survived. The 1.60 setting would require 0.150 mm of extension.'),
  ],
} satisfies DesignReview
