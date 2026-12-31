import drawing from '../../figures/labs/mechatronics/05'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which position should the actuator use?',
  question:'A newer position packet arrives before an older one. Can accepting the last arrival violate the position error budget even when every packet arrives intact?',
  predict:'At one update, imagine two packets waiting. Predict which timestamp determines the age of the physical measurement and which timestamp determines whether it is available yet.',
  context:[
      t('The sensor clock S and controller clock T report milliseconds with different origins and rates. The two rows marked 0 are simultaneous synchronization events. Use them to fit an affine map from S into controller time. The rows marked 1 are position packets. Their controller times record receipt.',String.raw`T_{\rm sample}=aS+b,\qquad A=T_{\rm use}-T_{\rm sample}`),
      t('The controller chooses an available packet at T = 10007.0, 10008.5 and 10010.0 ms. It uses the selected value 0.20 ms later without prediction. At each decision compare two policies over the available history. One takes the most recent arrival. The other retains the largest source timestamp seen.'),
      t('Include a packet if its receipt time is at or before the selection time. A speed bound of 600 mm/s and a motion allowance of 1.05 mm apply only to the error accumulated from sampling until use. Assume clocks do not wrap during this record.'),
    ],
  record:{
    title:'Two clock marks and seven deliveries',
    method:'Synthetic timestamps come from an affine clock pair and deliberately varied one-way delays. Calibration marks represent simultaneous events, with no transmission delay. Use displayed times as exact in the first comparison. Use both marks for an offline reconstruction of the seven deliveries. The last mark occurs after the controller decisions.',
    columns:['Kind', 'Sensor S (ms)', 'Controller T (ms)'],
    rows:[
      [0,0,5],
      [1,9998,10004.89],
      [1,9999,10006.95],
      [1,10000,10006.75],
      [1,10001,10007.3],
      [1,10002,10009.9],
      [1,10003,10009.35],
      [1,10004,10010.25],
      [0,20000,20007],
    ]
  },
  tasks:[
    num('What is the fitted conversion slope minus one, expressed in parts per million?',
      'Clock slope error','ppm',100,0.05,
      'Subtract the two clock marks before taking a ratio. The offset disappears.',[
      t('The sensor advances 20000 ms while the controller advances 20002 ms. Their interval ratio is 1.0001.'),
      t('Subtract one and multiply by a million to get +100 parts per million. The first mark fixes the origin offset at 5 ms.'),
    ],'At sensor time 10000 ms the controller time is 10006 ms. An offset-only correction would miss a full millisecond here.',[
      [-100,'The required slope maps sensor time into controller time. Use the controller interval as numerator.'],
      [350,'The final clock difference includes the initial offset. Use elapsed intervals between synchronization events.']
    ]),
    num('Under the most recent arrival policy, what is the greatest sample age at use across the three updates?',
      'Oldest age by arrival','ms',2.2001,0.0003,
      'Sort the packet rows by receipt. An older measurement arrives just before the first selection.',[
      t('The selected sensor times are 9999, 10001 and 10002 ms. At the first selection, an older sample received at 10006.95 ms replaces a newer one received at 10006.75 ms.'),
      t('The three ages at use are 2.2001, 1.6999 and 2.1998 ms. The first is the largest.'),
    ],'The first packet selected by arrival waits only 0.25 ms from receipt to use. Most of its age had already accumulated in transit.',[
      [2.0001,'This is the age at selection. Add the known delay between selection and use.'],
      [1.6999,'That maximum uses the newest sensor timestamp, even when an older packet arrives later.']
    ]),
    num('With the greatest available source timestamp policy, how much displacement could accumulate over the largest age at use?',
      'Worst motion allowance used','mm',1.01994,0.0003,
      'Revisit each update and replace a late old value only when a newer measurement is already available.',[
      t('The selected source times become 10000, 10001 and 10003 ms. The ages at use are 1.2000, 1.6999 and 1.1997 ms.'),
      t('At 0.6 mm per millisecond the middle update gives the largest bound, 1.6999 times 0.6 = 1.01994 mm.'),
    ],'The first and third updates improve under the source policy. The middle update uses the same packet in both cases.',[
      [1.32006,'That is the motion bound when an old packet overwrites the newer one.'],
      [0.89994,'The age before actuation excludes the final 0.20 ms. The stage can still move during that delay.']
    ]),
    decide('Which policy satisfies the stated motion allowance at all three uses under the nominal timing model?',[
      ['Both, since each policy has fresh arrivals before every decision.','The old packet at the first selection has already aged by about 2 ms when selected.'],
      ['Only the greatest source timestamp policy passes this record.','Its bound is about 1.020 mm. The last-arrival policy reaches about 1.320 mm.'],
      ['Neither, since variable delay invalidates source timestamps.','The fitted clock relation maps each acquisition into controller time despite variable transit delay.']
    ],1,
      'Compare each worst-case displacement with 1.05 mm. Packet arrival order can differ from acquisition order.',[
      t('The last-arrival policy would exceed the allowance at the first and third updates. The other policy remains within it on all three.'),
      t('A timestamp policy needs an independent age limit too. Consecutive losses could eventually leave even the newest sample too old.'),
    ],'The bound uses worst-case motion throughout each age. A slower trajectory may accumulate less error.'),
  ],
  report:assignment('Spend the timing margin',
    'Each controller synchronization mark may now be off by ±0.03 ms. Assume the sensor times are exact, the mapping stays affine and the actual use delay may be 0.01 ms longer. Receipt and selection use the same exact controller clock. Does the source policy still pass?',
    ['Bound the interpolated timestamp error.', 'Compute the revised displacement bound.', 'State the largest admissible age and how to respond to older data in a simulation.'],[
      t('The packets fall between the two clock marks. Each interpolated timestamp is a weighted average of the marks with nonnegative weights summing to one, so its error cannot exceed 0.03 ms.'),
      t('Adding the adverse 0.03 ms and 0.01 ms gives a worst age of 1.7399 ms and a motion bound of 1.04394 mm. The margin is now only 0.00606 mm.'),
      t('The age limit is 1.05/0.6 = 1.75 ms. Test a simulated packet outage and reject a stale sample when its upper age bound at use exceeds this limit.'),
    ]),
  readings:[
    reading('NIST, precision timing for distributed measurements','https://www.nist.gov/programs-projects/precision-timing-smart-grid-systems','Identify the role of a shared time reference in comparing events on separate devices.'),
    reading('MIT 2.737, real-time control of an RC filter','https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/resources/mit2_737f14_lab1/','Locate the difference between the sampling instant and application of a control update.'),
  ]
} satisfies Investigation
