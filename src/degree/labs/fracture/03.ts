import drawing from '../../figures/labs/fracture/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which distances support a crack-tip intensity estimate?',
  question:'A stress export reports the largest tensile stress at the point nearest a crack. Does that point also provide the most consistent estimate of the mode-I intensity?',
  predict:'If the opening stress varies inversely with the square root of distance, predict what happens to stress and to stress times the square root of distance when distance quadruples.',
  context:[
      t('Take positive distance r directly ahead of a sharp crack along its plane. The ideal linear-elastic opening field in a suitable near-tip region has leading normal stress σ proportional to one over the square root of r. Rearrange the relation into an apparent intensity for each row.',String.raw`K_{\rm app}(r)=\sigma(r)\sqrt{2\pi r},\qquad K_{\rm geom}=Y\sigma_{\rm nom}\sqrt{\pi a}`),
      t('Use r and a in meters with stress in MPa. The independent geometry model specifies a crack length parameter a of 10.0 mm, nominal stress 110 MPa and geometry factor Y of 1.12. These are synthetic test parameters.'),
      t('The exercise preselects the interval from 0.20 through 1.60 mm as a candidate field region. A near-constant apparent intensity there supports the leading-field description. Finite resolution, inelastic behavior and outer geometry can limit it elsewhere.'),
    ],
  record:{
    title:'Opening stress along the forward ray',
    method:'Synthetic samples were generated from a nearly constant intensity over a middle interval, with deliberate inner and outer deviations. Stress is rounded to 1 MPa and r is exact. Fit only the four preselected middle samples. Compare with the other stations and the independent geometry estimate afterward.',
    columns:['r (mm)', 'Opening σ (MPa)'],
    rows:[
      [0.025,735],
      [0.05,715],
      [0.1,699],
      [0.2,626],
      [0.4,437],
      [0.8,310],
      [1.6,220],
      [3.2,176],
    ]
  },
  tasks:[
    num('Average the four middle apparent intensities using the displayed stresses.',
      'Mean apparent intensity','MPa·√m',22.033952,0.01,
      'Convert each distance separately, then multiply each stress by its own square-root factor.',[
      t('At 0.20 and 0.40 mm the apparent intensities are approximately 22.191 and 21.908 MPa·√m.'),
      t('At 0.80 and 1.60 mm they are 21.978 and 22.058 MPa·√m. The unrounded average is about 22.034 MPa·√m.'),
    ],'The stress falls from 626 to 310 MPa when r increases fourfold from 0.20 to 0.80 mm. This is close to the expected halving.',[
      [696.775,'Using millimeters directly produces a value in MPa times the square root of millimeters.']
    ]),
    num('What is the largest minus smallest apparent intensity within the fitted region?',
      'Middle intensity range','MPa·√m',0.283191,0.003,
      'Find the extremes after transforming the stress data. The original stress ordering need not survive.',[
      t('The largest apparent intensity is at 0.20 mm while the smallest occurs at 0.40 mm.'),
      t('Subtracting 21.90793 from 22.19112 gives a spread of about 0.28319 MPa·√m.'),
    ],'Even though stress decreases monotonically, the transformed estimates fluctuate around one level.',[
      [0.13279,'This compares only the first and last fitted stations. The minimum lies between them.']
    ]),
    num('Compute the nearest station’s apparent intensity minus the fitted middle mean.',
      'Nearest-row discrepancy','MPa·√m',-12.822094,0.01,
      'The largest stress is paired with the smallest radial factor.',[
      t('At r of 0.025 mm, 735 MPa times the square root factor gives about 9.212 MPa·√m.'),
      t('Subtracting the fitted mean gives approximately −12.822 MPa·√m.'),
    ],'The outermost reading instead gives about 24.956 MPa·√m, departing on the opposite side.',[
      [12.82209,'The nearest station gives a smaller apparent intensity than the fitted mean.']
    ]),
    decide('Accept the candidate region for this exercise only if its spread is at most 0.40 MPa·√m and its mean differs from the geometry estimate by no more than 2 percent relative to that estimate. What follows?',[
      ['Reject the fit on the first tabulated station alone.','The first station is outside the proposed field region. Its departure limits extrapolation toward the tip.'],
      ['Accept the proposed interval for this comparison.','Its spread is within 0.40 and its mean differs from the independent estimate by about 0.90 percent.'],
      ['The entire radial field and structural integrity are verified.','Only a limited field relation has been tested. Material resistance and physical validity remain separate.']
    ],1,
      'Evaluate the independent geometry model with the stated definition of a.',[
      t('The geometry estimate is about 21.837 MPa·√m. The middle average is about 0.197 MPa·√m higher.'),
      t('Both exercise criteria are satisfied. The inner and outer probes demonstrate why region selection matters.'),
    ],'A plateau alone cannot identify a plastic zone size or supply a fracture toughness.'),
  ],
  report:assignment('Challenge the apparent plateau',
    'Quantify the effect of stress rounding at the largest fitted distance. Test whether rounding alone could explain the difference between the fitted maximum and minimum. Recommend an independent resolution check.',
    ['Find a conservative per-station intensity error bound.', 'Compare twice that bound with the observed middle spread.', 'Design a second calculation that changes resolution without changing the physical location of the fitted stations.'],[
      t('The largest radial multiplier in the window occurs at 0.0016 m. A ±0.5 MPa stress error gives an intensity error no larger than about 0.0502 MPa·√m.'),
      t('Even a difference of opposite rounding errors is bounded by about 0.1003 MPa·√m. The observed 0.2832 spread is larger.'),
      t('Recompute the stress at the same physical distances using a finer local discretization and retained precision. Compare the intensity plateau and independently check the geometry-factor convention. Do not infer a failure load from this numerical screen.'),
    ]),
  readings:[
    reading('MIT 2.002, crack-tip stress intensity','https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec17_ex_prob/','Identify the units of opening-mode intensity and the meaning of distance ahead of the crack.'),
    reading('MIT 2.002, linear elastic fracture mechanics','https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec18/','Check the field and length-scale assumptions required by the linear-elastic interpretation.'),
  ]
} satisfies Investigation
