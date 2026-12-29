import type {Bridge} from './author'
import {decide} from '../teaching'

export default [
  {
    id:'12-01',
    title:'Can a shaft lose running clearance during warm-up?',
    scene:'At 20 °C the smallest allowed bore is 50.00 mm and the largest shaft is 49.97 mm. Their expansion coefficients are 24 and 12 µm/(m·K) respectively. Assume free, uniform expansion of each part. The fit needs 15 µm of diametral clearance. Check the tight pair when the shaft reaches 60 °C before the housing warms.',
    estimate:'The cold gap is 30 µm. A faster-expanding housing only helps once it starts to warm.',
    steps:[
      'The 40 K rise adds 12 × 0.04997 × 40 = 23.99 µm to the shaft diameter.',
      'With the bore still cold, clearance falls to 30 − 23.99 = 6.01 µm. It falls short even though the parts still clear.',
      'When the housing reaches 60 °C it gains 48 µm in diameter. The gap recovers to 54.01 µm.',
    ],
    check:'Checking only the cold and fully warmed dimensions would miss the smaller intermediate gap.',
    pivot:decide(
      'The housing now reaches 30 °C by the time the shaft reaches 60 °C. Does that instant meet the clearance requirement?',
      'Yes. Clearance is about 18 µm.',
      'No. Clearance is about 12 µm.',
      'The bore gains 24 × 0.050 × 10 = 12 µm. Add that growth to the remaining 6.01 µm gap. The 12 µm figure describes the change in bore diameter alone.',
      'Start with the gap for the hot shaft and cold bore. Which dimension has changed since then?',
    ),
    source:{label:'OpenStax University Physics II §1.3, linear expansion of lengths and openings',url:'https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion'},
    connection:'01-01',
  },
  {
    id:'12-02',
    title:'Can four repeat measurements meet the uncertainty target?',
    scene:'A fixture study requires standard uncertainty at or below 4.5 µm for the mean height of one part. Independent repeatability contributes 8 µm of standard uncertainty per reading. All four share one calibration correction with standard uncertainty 3 µm, independent of repeatability. The part stays fixed. Are four readings enough?',
    estimate:'Repeated readings average down random scatter. A shared calibration error shifts the whole set together.',
    steps:[
      'For the mean of four independent repeats, the repeatability contribution is 8/√4 = 4 µm.',
      'The same correction enters the mean once. Combine the two independent standard contributions as √(4² + 3²) = 5 µm. The result misses the target.',
    ],
    check:'Even with unlimited repeats on this calibration, the combined standard uncertainty approaches 3 µm. That figure describes spread. Guaranteeing a maximum error would require a separate bound.',
    pivot:decide(
      'Suppose each of the four readings uses a separate calibration with statistically independent errors of the same size. Does the mean now meet the target?',
      'Yes. Its standard uncertainty falls to about 4.27 µm.',
      'No. Its standard uncertainty remains 5 µm.',
      'Both components now average down. The result is √(8² + 3²)/√4 ≈ 4.27 µm. Reusing one reference with a shared error would restore the earlier uncertainty floor.',
      'Which error would move all four readings together under the revised assumptions?',
    ),
    source:{label:'NIST, combining standard uncertainty components and accounting for covariance',url:'https://physics.nist.gov/cuu/Uncertainty/combination.html'},
    connection:'12-01',
  },
  {
    id:'12-03',
    title:'Can one laser cut make two finished shims?',
    scene:'A strip with finished outer edges spans 45.00 ± 0.03 mm. One laser pass must split it into two shims, each 22.400 ± 0.040 mm wide. The removed strip of metal, or kerf, is 0.20 ± 0.02 mm wide and symmetric about the path. Path error from the actual midpoint is at most 0.015 mm. Assume straight edges and no distortion.',
    estimate:'The two nominal shims plus one kerf use the entire strip. Check both extremes before approving the layout.',
    steps:[
      'The narrowest shim uses the smallest strip and largest kerf. Allow for the path shift toward its edge. Width = (44.97 − 0.22)/2 − 0.015 = 22.360 mm.',
      'The widest is (45.03 − 0.18)/2 + 0.015 = 22.440 mm. Both limits are met exactly.',
    ],
    check:'A path shift widens one shim and narrows the other. Their combined width always equals stock width minus one kerf.',
    pivot:decide(
      'On a 45.00 mm strip the kerf measures 0.22 mm. Can shifting the cut make both shims exactly 22.400 mm?',
      'No. There is too little metal left.',
      'Yes. Offset the path by half the extra kerf.',
      'Only 44.78 mm remains for two widths totaling 44.80 mm. An offset can restore one shim to nominal at the expense of the other. Centering gives two acceptable 22.39 mm shims.',
      'Add the two requested widths before choosing where to cut.',
    ),
    source:{label:'3D Fab Light, FabCreator Manual, kerf compensation on page 25',url:'https://maker-hub.georgefox.edu/w/images/8/81/FabCreator_Manual_2.2.0.XX.pdf#page=25'},
    connection:'12-02',
  },
  {
    id:'12-04',
    title:'Will a finer mesh explain the valve pressure mismatch?',
    scene:'A steady valve simulation predicts pressure drops of 9.60, 10.20 and 10.35 kPa as grid spacing halves twice. A simulated bench record at the same flow gives 10.00 ± 0.10 kPa as hard limits. Assume the dominant numerical error is proportional to spacing squared. Could further refinement alone close the gap?',
    estimate:'The predictions move upward. Compare the last two changes before extrapolating.',
    steps:[
      'The changes are +0.60 and +0.15 kPa. Their factor of four agrees with the assumed second-order error.',
      'If the fine grid still falls short by e, the previous grid fell short by 4e. Their difference gives 3e = 0.15 kPa, so e = 0.05 kPa.',
      'The estimated limiting prediction is 10.40 kPa, above the highest allowed reading of 10.10 kPa.',
    ],
    check:'Check the valve opening and pressure tap locations against the bench. A converged calculation can describe the wrong setup.',
    pivot:decide(
      'Another halving of grid spacing gives 10.31 kPa. Should the team keep using the same extrapolation?',
      'No. The new change reverses direction.',
      'Yes. The new change is smaller than the old one.',
      'The assumed error law predicts another increase of 0.15/4 = 0.0375 kPa. A decrease of 0.04 kPa breaks that pattern. Check iterative convergence and the grid sequence before estimating the limit again.',
      'Compare the sign as well as the size of the next change.',
    ),
    source:{label:'NASA Glenn, spatial convergence and Richardson extrapolation',url:'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html'},
    connection:'12-02',
  },
] satisfies Bridge[]
