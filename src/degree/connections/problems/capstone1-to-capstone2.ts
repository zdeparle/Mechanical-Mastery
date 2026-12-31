import drawings from '../../figures/connections/capstone1-to-capstone2'
import type {Pair} from '../types'

export default {
  drawings,
  from:'capstone1', before:'02', to:'capstone2', after:'08',
  title:'A jig places raised marks on a tactile ruler',
  setup:'A teaching jig locates raised graduation marks along a ruler. In each test, a measured coordinate equals the true coordinate plus one common zero offset bounded by ±0.040 mm and a reading-specific error bounded by ±0.010 mm. The same zero offset holds through all reseatings in that test. The individual errors can take any allowed combination.',
  compare:'Why does a single instrument specification lead to different checks for a spacing and a position?',
  reason:'The common zero shift of up to 0.040 mm moves all readings together. It cancels from spacing and range, but the measured position of one mark can still be off by that full amount. Two reading-specific errors can enlarge a difference by 0.020 mm.',
  recall:{
    kind:'number',
    prompt:'The true spacing from the first mark to its right-hand neighbor must be 10.000 ± 0.050 mm. The measured spacing is the difference of the two measured coordinates. What is the largest measured spacing that guarantees compliance for every allowed error?',
    label:'Largest accepted spacing', unit:'mm', value:10.03, abs:0, context:'length limit',
    slips:[
      {value:10.04, feedback:'Both coordinates have a reading-specific error. They can act in opposite directions.'},
      {value:10.05, feedback:'A measured spacing at the specification edge leaves no room for measurement error.'},
    ],
    hint:'Write the two measured coordinates with the same symbol for the unknown zero, then subtract them.',
    solution:[
      {text:'The shared zero cancels. Opposite local errors give the widest gap between measured and true spacing.', math:'|\\widehat d-d|=|e_2-e_1|\\le0.020\\ \\mathrm{mm}'},
      {text:'Keep the uppermost compatible spacing at or below the upper limit.', math:'\\widehat d_{\\max}=10.050-0.020=10.030\\ \\mathrm{mm}'},
    ],
    check:'The guaranteed interval for the measured spacing is 9.970 to 10.030 mm inclusive. At its upper endpoint the true spacing can be 10.010 to 10.050 mm. Any larger indication loses the guarantee.',
  },
  apply:{
    kind:'choice',
    prompt:'In another test the jig places a fresh mark after each of three reseatings. The true placement can vary. Measured errors relative to the same exact target are −0.040, −0.020 and +0.030 mm. Each true absolute error must be at most 0.100 mm. The range of the three true signed errors must be at most 0.080 mm. Which requirements can these data establish for every allowed measurement error?',
    options:[
      {text:'Both position and range', feedback:'The observed range is within its limit, but the local errors at the highest and lowest readings can move apart.'},
      {text:'Range only', feedback:'The common zero cancels in a range. The individual errors still matter, and the absolute positions have enough reserve.'},
      {text:'Position only', feedback:'All compatible positions are within the absolute limit. At least one allowed combination of local errors exceeds the range limit.'},
      {text:'Neither position nor range', feedback:'The largest absolute reading needs only one zero allowance and one local allowance, keeping the bound within 0.100 mm.'},
    ],
    correct:2,
    hint:'Treat absolute error and the difference between extreme readings as separate quantities. Which one retains the unknown zero?',
    solution:[
      {text:'The largest compatible absolute error includes the shared offset once and one local error.', math:'\\max|r|\\le0.040+0.040+0.010=0.090\\ \\mathrm{mm}'},
      {text:'The offset cancels between readings. Opposite local errors can attain this upper bound on the range.', math:'R_{\\max}=0.030-(-0.040)+2(0.010)=0.090\\ \\mathrm{mm}'},
    ],
    check:'The test leaves repeatability unresolved. Zero local errors would give a passing range of 0.070 mm.',
  },
} satisfies Pair
