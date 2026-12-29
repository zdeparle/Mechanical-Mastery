import type {Pair} from '../types'

export default {
  from:'computing', before:'07', to:'statistics', after:'01',
  title:'A seal press records uneven repeats',
  setup:'A seal press logs peak force in newtons. Each row contains a pad identifier and a reading. A blank means the reading is missing. Repeated rows for one pad represent fresh tests on that same pad.',
  compare:'Why keep the pad identifier after you have found all the valid readings?',
  reason:'Pooling the six readings would count pad A three times and pad B once. Keeping the identifiers lets each pad contribute one mean. That changes the estimate from 15.17 N per recorded test to 16.67 N across pads.',
  recall:{
    kind:'choice',
    prompt:'A file contains (A,12), (A,14), (B,blank), (B,18). No extra information about the missing force is available. Which summary preserves the observed data and their coverage?',
    options:[
      {text:'A has mean 13 from two readings. B has 18 from one.', feedback:'Both observations on A contribute. B has only one observed peak and a known gap.'},
      {text:'A has mean 13 from two readings. B has 9 from two.', feedback:'This fills the missing force with zero, a measurement that was never recorded.'},
      {text:'A has mean 14 from one reading. B has 18 from one.', feedback:'Keeping only the last reading per identifier discards the first valid observation on A.'},
      {text:'A has mean 13 from two readings. B has 18 from two.', feedback:'Carrying the known B value into the blank creates an extra observation and hides the gap.'},
    ],
    correct:0,
    hint:'For each pad, count observed forces separately from the rows the logger created.',
    solution:[
      {text:'Both A readings are present. Their sum is 26 N and their observed mean is 13 N.'},
      {text:'Only one B reading is present. Its observed mean is 18 N. Preserve the blank separately so the full pair’s mean stays unknown.'},
    ],
    check:'An audit should recover four test rows and three measured forces.',
  },
  apply:{
    kind:'number',
    prompt:'A separate trial records A at 10, 13 and 16 N, B at 22 N and C at 12 and 18 N. Estimate the mean peak across these three pads, giving each pad equal weight after averaging its repeats.',
    label:'Equal-pad mean', unit:'N', value:16.666666666666668, abs:0.02,
    slips:[
      {value:15.166666666666666, feedback:'Pooling all readings gives pad A three times the weight of pad B.'},
      {value:18.666666666666668, feedback:'These are the last readings for each pad. Average all repeats within each identifier first.'},
    ],
    hint:'Form one summary per pad before combining pads.',
    solution:[
      {text:'The three pad means are 13, 22 and 15 N. The numbers of tests differ.', math:'\\bar F_A=(10+13+16)/3,\\quad \\bar F_B=22,\\quad \\bar F_C=(12+18)/2'},
      {text:'Use a denominator of three pads.', math:'\\bar F=(13+22+15)/3\\simeq16.67\\ \\mathrm N'},
    ],
    check:'The highest-mean pad has the fewest readings. Giving it the same pad weight as its neighbors raises the result above the pooled reading mean.',
  },
} satisfies Pair
