import drawings from '../../figures/connections/mechanisms-to-machine'
import type {Pair} from '../types'

export default {
  drawings,
  from:'mechanisms', before:'13', to:'machine', after:'11',
  title:'Two bearings under a fruit grading brush',
  setup:'A grading brush turns on ball bearings A and B, 500 mm apart. Use the basic rating model L₁₀ = (C/P)³ in millions of revolutions, with dynamic rating C and equivalent load P in the same units. Treat each bearing separately, with linear accumulation of revolution-based usage.',
  compare:'Why can two bearings on the same shaft have different lifetimes at the same speed?',
  reason:'The rated life in millions of turns is (C/P)³. B carries 3.6 kN against A’s 2.4 kN, but its higher rating gives C/P = 6 instead of 5. At the same speed B’s 216 million rated revolutions therefore last longer than A’s 125 million.',
  recall:{
    kind:'number',
    prompt:'In a logged interval bearing A carries 1.20 kN for 10 minutes at 900 rpm and 2.40 kN for 5 minutes at 300 rpm. What percentage of this interval’s total usage comes from the high-load segment?',
    label:'High-load usage share', unit:'%', value:57.142857142857146, abs:0.02,
    slips:[
      {value:14.285714285714286, feedback:'This is the fraction of turns at high load. Each of those turns consumes more rating life.'},
      {value:80, feedback:'Weighting the two loads by time alone would give this percentage. The brush turns more slowly in the heavy segment.'},
    ],
    hint:'Count turns in each segment, then divide each count by its own rating life. The common rating cancels in the requested share.',
    solution:[
      {text:'The segments contain 9000 and 1500 revolutions. Doubling the load multiplies usage per revolution by eight.', math:'D_{\\rm low}:D_{\\rm high}=9000:(1500\\times8)'},
      {text:'Normalize the high-load contribution by their sum.', math:'\\frac{12\\,000}{9000+12\\,000}\\approx57.143\\%'},
    ],
    check:'The high-load segment accounts for only one seventh of the revolutions but more than half the usage.',
  },
  apply:{
    kind:'choice',
    prompt:'A proposed duty applies one 6.00 kN radial force between the bearings, 300 mm from A. Treat both as simple supports, with P equal to each radial reaction magnitude. Ignore other loads. Ratings are 12.0 kN at A and 21.6 kN at B. Which bearings meet an individual L₁₀ target of 2000 running hours at 1200 rpm?',
    options:[
      {text:'Both bearings meet the target.', feedback:'A would need more than 125 million revolutions to cover 2000 hours at this speed.'},
      {text:'Only A meets the target.', feedback:'A carries less load, but it also has the smaller dynamic rating. Compare C/P rather than load alone.'},
      {text:'Only B meets the target.', feedback:'The required revolution count exceeds A’s calculated life and lies below B’s.'},
      {text:'Neither bearing meets the target.', feedback:'B has a rating-to-load ratio of six. Cubing it gives more than the required number of millions of turns.'},
    ],
    correct:2,
    hint:'Take a moment about A to find B’s share. Convert the required hours to millions of shaft revolutions before comparing.',
    solution:[
      {text:'The force acts closer to B. The two reaction magnitudes sum to the applied load.', math:'P_B=6(300/500)=3.6\\ \\mathrm{kN},\\qquad P_A=2.4\\ \\mathrm{kN}'},
      {text:'The requirement is 144 million revolutions. The calculated individual lives straddle that target.', math:'L_A=(12/2.4)^3=125,\\qquad L_B=(21.6/3.6)^3=216'},
    ],
    check:'B carries the larger force but also has the larger ratio of rating to load. These two individual rating lives do not determine the survival probability of the complete brush assembly.',
  },
} satisfies Pair
