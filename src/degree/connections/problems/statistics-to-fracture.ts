import type {Pair} from '../types'

export default {
  from:'statistics', before:'04', to:'fracture', after:'10',
  title:'When a loom roller first loses its coating',
  setup:'An accelerated study records the first visible coating loss on loom rollers. Age means accumulated running hours since installation. A roller leaves the study at first loss or at a scheduled inspection cutoff. There are no repairs or resets.',
  compare:'Which rollers belong in the denominator when a failure occurs?',
  reason:'Count only rollers under observation and still intact immediately before the failure time. At 100 h the later entrants do not count. At 300 h they have joined and the roller withdrawn at 240 h has left. Both failures at 300 h share the same denominator of four.',
  recall:{
    kind:'number',
    prompt:'A preliminary model gives survival S(t) = 1 − (t/600)² for ages 0 through 600 h. A roller is intact at 200 h. At what age from installation does its conditional probability of remaining intact fall to one half?',
    label:'Age from installation', unit:'h', value:447.21359549995793, abs:0.05,
    slips:[
      {value:424.2640687119285, feedback:'This is the median from a new population. The surviving rollers at 200 h are the relevant comparison group.'},
      {value:247.21359549995793, feedback:'This is the remaining interval after inspection. Report age on the installation clock.'},
    ],
    hint:'Divide survival at the future age by survival at 200 h. Keep the clock measured from installation.',
    solution:[
      {text:'At age 200 h the survival fraction is 8/9. Half of that surviving group corresponds to 4/9 of the original population.', math:'S(t)/S(200)=1/2\\quad\\Rightarrow\\quad 1-(t/600)^2=4/9'},
      {text:'Use the root within the allowed age interval.', math:'t=600\\sqrt{5/9}=447.214\\ \\mathrm h'},
    ],
    check:'The conditional median age exceeds the population median near 424 h. The additional time from inspection is about 247 h.',
  },
  apply:{
    kind:'number',
    prompt:'Estimate survival just after age 300 h from these observations alone. Four rollers enter at age zero. Two fail at 100 and 300 h and two are censored at 240 and 400 h. Two more first enter observation intact at age 200 h. One fails at 300 h and one is censored at 420 h. Assume independent censoring and entry timing apart from survival to entry. Use Kaplan–Meier with delayed entry.',
    label:'Estimated survival', unit:'%', value:37.5, abs:0.01,
    slips:[
      {value:41.666666666666664, feedback:'Counting all six rollers at 100 h gives credit for early survival to the two selected only at age 200 h.'},
      {value:45, feedback:'A denominator of five at 300 h keeps the roller withdrawn at 240 h in the risk set.'},
    ],
    hint:'Build a risk set immediately before each distinct failure age. Count only rollers already under observation and still at risk.',
    solution:[
      {text:'One of the four observed rollers fails at 100 h. The later entrants do not contribute to that early risk set.', math:'\\widehat S(100)=1-1/4=3/4'},
      {text:'Two enter at 200 h and one leaves at 240 h. Four remain at risk just before the two failures at 300 h.', math:'\\widehat S(300)=\\frac34\\left(1-\\frac24\\right)=37.5\\%'},
    ],
    check:'There are two observed survivors immediately after 300 h. Dividing that count by all six would ignore both entry and withdrawal times.',
  },
} satisfies Pair
