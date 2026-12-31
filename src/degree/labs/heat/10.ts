import drawing from '../../figures/labs/heat/10'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did the surface warm when the shutter opened?',
  question:'A radiometer reports more outgoing radiation after a hot panel enters view. Is a rise in surface temperature needed to explain the signal?',
  predict:'Predict how a perfectly black surface and a reflective surface would respond to a change in surrounding temperature while their own temperatures stayed fixed.',
  context:[
      t('An ideal broadband instrument reports the total hemispherical radiosity J of a small, opaque, diffuse gray surface. Independent feedback holds its true temperature T constant across all trials. Its emissivity ε is constant. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and absolute temperatures.'),
      t('With the shutter closed the entire surrounding enclosure is black at the listed wall temperature W. Irradiation G equals σW⁴. The surface emits thermal radiation and reflects the fraction 1 − ε of the incoming radiation.',String.raw`J=\varepsilon\sigma T^4+(1-\varepsilon)G,\qquad q''_{\rm out}=J-G`),
      t('Opening the shutter replaces a fraction F of the view with a black panel at 500 K. Assume no intervening absorption and one constant geometric view factor in both open trials.',String.raw`G=\sigma\left[(1-F)W^4+F(500\,\mathrm K)^4\right]`),
    ],
  record:{
    title:'Radiometer response to changing surroundings',
    method:'Synthetic radiosities were generated using a diffuse gray balance and rounded to 0.01 W/m². Wall and panel temperatures are exact. Trials 1 through 5 have the shutter closed. Fit on 1 and 5, check 2 through 4, infer the open view factor from 6 and test it on 7.',
    columns:['Trial', 'Wall (K)', 'J (W/m²)'],
    rows:[
      [1,280,805.56],
      [2,300,845.43],
      [3,320,894.13],
      [4,340,952.87],
      [5,360,1022.94],
      [6,320,1021.54],
      [7,340,1073.23],
    ]
  },
  tasks:[
    num('Estimate the emissivity from closed trials 1 and 5.',
      'Surface emissivity','',0.6399994,0.0005,
      'Subtract the readings to remove the unknown but constant emission. The remaining slope against wall irradiation measures reflection.',[
      t('The wall irradiations are about 348.510 and 952.342 W/m². The change in radiosity is 1022.94 − 805.56 = 217.38 W/m².'),
      t('Dividing 217.38 by the irradiation change gives about 0.3600. The surface emissivity is about 0.6400.'),
    ],'The inferred slope falls between zero and one. With a black surface it would vanish.',[
      [0.36,'The slope is the reflected fraction of a change in irradiation. Subtract it from one.']
    ]),
    num('Using the fitted emissivity, determine the surface temperature from trial 1 and check trial 3.',
      'Surface temperature','K',370.00018,0.02,
      'Remove reflected irradiation before dividing by the emission coefficient and taking a fourth root.',[
      t('The thermal emission is approximately 805.56 − 0.36 times 348.510 = 680.10 W/m².'),
      t('Divide this value by εσ and take the fourth root to get about 370.00 K. At a 320 K wall the predicted radiosity is about 894.13 W/m².'),
    ],'The intermediate closed trials agree within 0.01 W/m². Varying the surroundings separates the temperature and emissivity that one radiosity observation could not resolve.',[
      [345.246,'This treats all of the radiosity as blackbody emission and overlooks both emissivity and reflection.'],
      [385.997,'Dividing total radiosity by emissivity counts reflected energy as thermal emission.']
    ]),
    num('Use the matching 320 K wall trials to infer the fraction of the view occupied by the hot panel.',
      'Hot panel view factor','',0.1200038,0.0002,
      'At fixed wall and surface temperatures the change in radiosity is the change in irradiation times the reflected fraction.',[
      t('The observed increase is 1021.54 − 894.13 = 127.41 W/m². Dividing by 0.36 gives about 353.92 W/m² of additional irradiation.'),
      t('Divide again by σ times the difference between 500 K and 320 K raised separately to the fourth power. The inferred view factor is about 0.1200.'),
    ],'The remaining 0.8800 of the view still sees the wall, so the view factors sum to one.',[
      [0.0432,'This is the view factor multiplied by reflectivity. Only the reflected part of the extra irradiation reaches the signal directly.'],
      [0.0675,'The incremental signal follows the reflected fraction 1 − ε. Emissivity multiplies the surface’s own emission.']
    ]),
    decide('The fixed-temperature model qualifies if the prediction at trial 7 agrees within 0.10 W/m². Which conclusion is justified?',[
      ['The rise in J requires a hotter surface.','Outgoing radiation includes reflection. A larger incoming flux can raise J at fixed surface temperature.'],
      ['The reflected hot panel accounts for the increase at both wall temperatures.','The open prediction at 340 K is about 1073.23 W/m², within the stated allowance.'],
      ['Greater radiosity proves the surface rejects more net heat.','Net exchange is radiosity minus irradiation. The second quantity also increases.']
    ],1,
      'Compare the new reading with the closed trial at 340 K. Use the view factor identified at 320 K without refitting.',[
      t('At 340 K the additional reflected term is approximately 0.36 times 0.12 times σ times the difference of the fourth powers of 500 and 340. This adds about 120.36 W/m².'),
      t('Adding that term to the closed reading of 952.87 W/m² predicts about 1073.23 W/m². The fixed-temperature explanation passes.'),
    ],'A narrow spectral band, a specular surface or a change in viewing geometry would require a different measurement model.'),
  ],
  report:assignment('Find the reversal of net heat flow',
    'At a wall temperature of 320 K, calculate the hot panel view factor at which the surface changes from net radiation loss to net gain. Compare the current setting with an enlarged view factor of 0.20.',
    ['Derive the zero-exchange condition.', 'Compute net flux at both settings with outward positive.', 'Explain why the measured outgoing signal can increase during a reversal.'],[
      t('At zero net exchange the incident flux equals σT⁴ for a positive emissivity. The required F is (370⁴ − 320⁴)/(500⁴ − 320⁴), about 0.1587.'),
      t('At F = 0.12 the surface loses about 73.09 W/m². At F = 0.20 the signed outward flux is about −77.91 W/m², indicating net gain.'),
      t('At fixed temperature, added irradiation increases radiosity only by the reflected share. The absorbed share reduces the net outward heat transfer and can reverse its sign.'),
    ]),
  readings:[
    reading('MIT Unified Engineering · 19.2 Kirchhoff’s law and real surfaces','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node135.html','Check which properties coincide under the gray-surface assumptions and how the remainder is reflected.'),
    reading('MIT Unified Engineering · 19.4 Radiation Heat Transfer Between Arbitrary Surfaces','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node137.html','Examine how a view factor weights the contribution from one region of the surroundings.'),
  ]
} satisfies Investigation
