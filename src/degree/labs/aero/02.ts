import drawing from '../../figures/labs/aero/02'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Do two display models produce the same drag coefficient?',
  question:'A classroom wind tunnel compares two geometrically similar scale models of a small display housing. The balance reads the housing and support together. Can the two sizes share a single drag curve after subtracting support drag?',
  predict:'Predict how speed and frontal area must change when the reference length doubles at matched Reynolds number. What happens to the product of dynamic pressure and area?',
  context:[
      t('The housings face the stream on square ends of side L. Density is 1.25 kg/m³ and kinematic viscosity is 1.50 × 10⁻⁵ m²/s. Treat density, viscosity, dimensions and uniform test speeds as exact. Neglect compressibility. Drag is positive downstream.'),
      t('The support-only run at each speed provides an aerodynamic tare. Initially assume the support contributes the same force with and without the housing. Subtract the tare before normalizing. Use meters and newtons in these relations.',String.raw`Re=\frac{UL}{\nu},\qquad D=D_{\rm total}-D_{\rm support},\qquad C_D=\frac{D}{\tfrac12\rho U^2 L^2}`),
      t('Each force entry has a total error bound of ±0.10 mN including rounding. Allow the errors to vary independently in sign and use worst-case bounds. Call the sizes equivalent at one matched Reynolds number if their true coefficient gap is at most 0.020 in magnitude.'),
    ],
  record:{
    title:'Gross and support-only force pairs',
    method:'Synthetic housing forces were generated from speed-dependent coefficients and added to a support load. Each model size has a prescribed response at each tested speed. First identify matched pairs using every row, then test each pair separately. All displayed force readings are in millinewtons.',
    columns:['Run', 'L (mm)', 'U (m/s)', 'Total (mN)', 'Tare (mN)'],
    rows:[
      [1,40,6,46.8,7.2],
      [2,80,3,42,1.8],
      [3,40,9,101.25,16.2],
      [4,80,4.5,89.4,4.05],
      [5,40,12,172.8,28.8],
      [6,80,6,155.4,7.2],
    ]
  },
  tasks:[
    num('Which Reynolds number belongs to the matched pair containing run 3? Check the reference force scale of each partner.',
      'Matched Reynolds number','',24000,1,
      'Find another run with the same product of speed and length. Convert millimeters before dividing by viscosity.',[
      t('Run 3 gives 9 times 0.040 = 0.360 m²/s. Run 4 gives 4.5 times 0.080 = 0.360 m²/s.'),
      t('Both give Reynolds number 24000. The force scale for either is 0.625 times 0.360 squared, or 0.081 N.'),
    ],'Runs 1 and 2 match at 16000. Runs 5 and 6 match at 32000. Equal tunnel speed alone would pair the wrong rows.',[
      [48000,'Doubling the side length requires halving the speed for this match. Check the larger model’s actual speed.'],
      [24000000,'The given viscosity is in square meters per second. Convert the side length to meters.']
    ]),
    num('For runs 3 and 4, find the larger housing’s corrected coefficient minus the smaller housing’s corrected coefficient.',
      'Signed coefficient gap','',0.003703704,0.00006,
      'Since the force scales match, subtract the two corrected drag forces in mN and divide by 81 mN.',[
      t('The smaller housing contributes 101.25 − 16.20 = 85.05 mN. The larger contributes 89.40 − 4.05 = 85.35 mN.'),
      t('Their signed coefficient difference is 0.30/81 ≈ 0.003704.'),
    ],'Each corrected force can err by 0.20 mN. Even a favorable-looking nominal gap needs a four-reading comparison.',[
      [-0.1462963,'That compares gross forces. The two support-only loads differ because the airspeeds differ.'],
      [-0.0037037,'The requested gap is the larger model’s coefficient minus the smaller model’s.']
    ]),
    num('At the lowest matched Reynolds number, what is the greatest absolute coefficient difference allowed by the stated force bounds?',
      'Worst possible absolute gap','',0.02777778,0.00008,
      'Compute the nominal drag gap. Each of the four force readings can move that gap in the same adverse direction.',[
      t('In runs 1 and 2 the corrected forces are 39.60 and 40.20 mN. The common reference force is 36.00 mN.'),
      t('The largest possible gap is (0.60 + 0.40)/36 ≈ 0.02778. The smallest is 0.20/36 ≈ 0.00556.'),
    ],'The interval spans the 0.020 threshold. These data alone cannot decide equivalence at the lowest speed pair.',[
      [0.01666667,'This is the nominal gap. Include the four force-reading bounds.'],
      [0.02222222,'That allows one reading error per corrected force. Each corrected force is itself a difference.']
    ]),
    decide('How should the three matched Reynolds numbers be classified under this equivalence rule?',[
      ['The low, middle and high pairs all pass.','Matching one similarity parameter does not force the balance results to agree. Support interference can also differ.'],
      ['16000 is unresolved, 24000 passes and 32000 fails.','The middle gap remains below tolerance at either error extreme. Even the smallest high-pair discrepancy is too large.'],
      ['The low and middle pairs both pass, and the high pair is unresolved.','The low nominal gap overlooks uncertainty. The high gap cannot be removed by the stated reading errors.']
    ],1,
      'For a guaranteed pass check the largest possible gap. For a guaranteed failure check the smallest possible gap.',[
      t('At 24000 the worst gap is 0.70/81 ≈ 0.00864. At 32000 the recovered forces are 144.0 and 148.2 mN.'),
      t('The high pair differs by at least (4.20 − 0.40)/144 ≈ 0.02639. A shared coefficient curve fails the stated screen.'),
    ],'A support-only subtraction cannot remove a force caused by interaction between support and housing. Test this assumption separately before assigning the discrepancy to the shape.'),
  ],
  report:assignment('Specify the next balance check',
    'For the lowest matched pair, keep the nominal readings unchanged. Determine the largest common error bound per force reading that would establish equivalence. Propose a separate check for support interference.',
    ['Convert the coefficient tolerance into a force difference.', 'Allocate the remaining allowance across all four readings.', 'Describe a repeat with a changed support.'],[
      t('The maximum force gap is 0.020 times 36 = 0.72 mN. The nominal gap uses 0.60 mN, leaving 0.12 mN for uncertainty.'),
      t('Four equal adverse errors can consume that allowance. Each reading therefore needs a bound no greater than 0.030 mN.'),
      t('Repeat at matched conditions using a second support arrangement and its own tare. A systematic shift in recovered drag beyond the combined force bounds would challenge the additive support model.'),
    ]),
  readings:[
    reading('NASA Glenn, Similarity Parameters','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/similarity-parameters/','Check how model size and speed enter Reynolds similarity in low-speed flow.'),
    reading('Embry-Riddle Aeronautical University, Wind Tunnel Testing','https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/wind-tunnel-testing/','Locate the discussion of aerodynamic tares and why support contributions must be evaluated at the relevant speed.'),
  ]
} satisfies Investigation
