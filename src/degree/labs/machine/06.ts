import drawing from '../../figures/labs/machine/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which joint function is lost before separation?',
  question:'A bolt tension signal continues smoothly as axial load rises. Does that mean a transverse locating load can still be sustained by friction?',
  predict:'Predict how bolt tension and available clamping force can change in opposite directions. Decide which one enters the friction calculation.',
  context:[
      t('The model has one axially loaded bolt and one faying interface. There is no prying or load eccentricity. For separating load P and measured bolt tension B, force balance gives remaining compressive contact N equal to B minus P while the interface is closed.'),
      t('Assume linear bolt and member stiffness before opening. Fraction C of the applied axial load increments bolt force. With zero contact, the entire separating load passes through the bolt. For this single-interface screen, static friction can support a transverse demand Q up to μ times the remaining compressive force.',String.raw`B=F_i+CP,\qquad N=F_i-(1-C)P,\qquad P_{\rm open}=\frac{F_i}{1-C}`),
      t('The axial trials are independent. Q is a proposed simultaneous load for each trial, without a modeled shear path after slip. Stop crediting static location as soon as its force inequality fails.'),
    ],
  record:{
    title:'Bolt tension and proposed transverse duty',
    method:'Synthetic exact readings simulate an axial sweep through opening. Use the first three states to fit the closed model, then check the remaining states. All three force columns are in kN. Treat μ as exactly 0.25 in the screening calculation.',
    columns:['Axial P (kN)', 'Bolt B (kN)', 'Side Q (kN)'],
    rows:[
      [0,12,1],
      [4,13,1.5],
      [8,14,1.5],
      [12,15,1.2],
      [16,16,1],
      [18,18,0],
      [20,20,0],
    ]
  },
  tasks:[
    num('From the first three readings, what fraction of added separating force enters the bolt before opening?',
      'Load fraction C','',0.25,0.001,
      'Subtract bolt tensions between rows to cancel initial preload.',[
      t('From 0 to 8 kN of applied load the bolt tension rises by 2 kN.'),
      t('The ratio is 2 divided by 8, or 0.25. Each of the two smaller increments gives the same slope.'),
    ],'Initial preload is the 12 kN intercept. The ratio of total bolt force to external load is not a load-increment fraction.',[
      [0.75,'This is the fraction of axial load that removes prior member compression.']
    ]),
    num('Use the closed model to find the first axial load with zero compressive contact.',
      'Predicted opening load','kN',16,0.01,
      'Opening occurs when bolt tension and total applied separating force coincide.',[
      t('Member compression starts at 12 kN and falls by 0.75 kN per kN of applied load.'),
      t('The zero occurs at 16 kN. The recorded tension equals axial demand there and follows it above that value.'),
    ],'The continuing closed-line prediction at 20 kN would be 17 kN, requiring a physically impossible tensile contact force.',[
      [12,'Preload alone would be the opening load only if the bolt tension did not increase at all.']
    ]),
    num('At the 12 kN axial state, compute available friction capacity minus the proposed transverse load.',
      'Friction reserve at 12 kN','kN',-0.45,0.002,
      'Charge friction to contact compression, which is smaller than measured bolt tension.',[
      t('The bolt carries 15 kN while the separating demand is 12 kN. Only 3 kN remains compressive.'),
      t('Friction capacity is 0.75 kN against 1.20 kN proposed transverse demand. Reserve is −0.45 kN.'),
    ],'The joint still carries compression at this state, so loss of location can precede opening.',[
      [2.55,'This calculation credits the entire 15 kN bolt force as available clamping force.'],
      [0.45,'The demand exceeds capacity, so available minus required is negative.']
    ]),
    decide('In the load table, what is the lowest axial force with insufficient friction? Count equality as the limiting static condition.',[
      ['12 kN axial force.','At 8 kN friction is exactly at its limit. The next listed state has a negative margin.'],
      ['8 kN axial force.','This point has no positive reserve, but the stated rule permits equality.'],
      ['16 kN axial force.','That is the first zero-contact point. Friction capacity had already become inadequate.']
    ],0,
      'Compare each proposed Q with the capacity at that same P.',[
      t('The first three friction reserves are +2.00, +0.75 and 0 kN. The fourth becomes negative.'),
      t('Without interpolation of the actual transverse duty, the precise onset between listed cases is unknown. The discrete record is sufficient to reject the proposed combination.'),
    ],'At the last two rows Q is zero. That does not restore closed-joint function after the interface opens.'),
  ],
  report:assignment('Review a proposed preload change',
    'A revision must sustain all listed combinations through P of 12 kN only. Require at least 0.20 kN positive friction reserve and limit bolt tension to 18 kN in that range. Assume C and μ remain fixed and installed preload may differ by ±0.50 kN from nominal.',
    ['Derive the minimum installed preload from each friction requirement.', 'Calculate the largest installed preload allowed by bolt tension.', 'Check whether a nominal value can accommodate the stated installation variation.'],[
      t('For each row require installed preload at least 0.75P plus four times the sum of Q and 0.20 kN. The first four lower bounds are 4.8, 9.8, 12.8 and 14.6 kN.'),
      t('Bolt tension at P of 12 kN is installed preload plus 3 kN. The upper bound is therefore 15.0 kN.'),
      t('The allowable installed band spans only 0.40 kN. A nominal setting would need to be at least 15.1 kN and at most 14.5 kN with this scatter. No such setting exists.'),
      t('Investigate a separate shear path or tighter verified preload control. Reassess stiffness and fatigue if geometry changes.'),
    ]),
  readings:[
    reading('MIT 2.72, bolted joints','https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec10/','Relate the bolt-load increment to loss of clamped-member compression.'),
    reading('NASA Reference Publication 1228, Fastener Design Manual','https://ntrs.nasa.gov/citations/19900009424','Check how preload scatter affects assumptions about a bolted joint.'),
  ]
} satisfies Investigation
