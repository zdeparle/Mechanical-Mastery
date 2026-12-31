import drawing from '../../figures/labs/mechatronics/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a pause between moves lower the winding peak?',
  question:'Two versions of an inspection cycle deliver the same two current pulses and the same total rest time. Both pass a first-cycle temperature screen. Which schedule can keep repeating?',
  predict:'Predict whether changing the order of identical intervals alters the mean squared current. Then predict whether the highest temperature in a long run must also stay unchanged.',
  context:[
      t('Each schedule lasts 16 seconds and repeats without an extra gap. The motor starts each separate test at ambient. Current is constant over each four-second interval. Its sign indicates torque direction. Model copper heating with constant electrical resistance and a single thermal state θ measured above ambient.'),
      t('A separate steady calibration gives a rise of 3 K per ampere squared. The time constant τ is unknown. Neglect other losses and temperature dependence. For one interval, use the thermal decay fraction f below.',String.raw`f=e^{-4/\tau},\qquad \theta_{\rm end}=f\theta_{\rm start}+(1-f)\,3I^2`),
      t('During a constant-current interval the state moves monotonically toward its corresponding equilibrium. At periodic operation the starting and ending temperatures of a full schedule coincide. A first pass from ambient has a different boundary condition.'),
    ],
  record:{
    title:'First cycle from a cold start',
    method:'Synthetic interval-end rises were generated with a first-order thermal model and rounded to 0.001 K. Time and current are exact. Fit only the cooling interval from 8 through 16 s in schedule 1. Use the other readings to check the fit and predict repeated operation.',
    columns:['Schedule', 'End (s)', 'Current (A)', 'Rise (K)'],
    rows:[
      [1,4,4,18.887],
      [1,8,-4,30.342],
      [1,12,0,18.403],
      [1,16,0,11.162],
      [2,4,4,18.887],
      [2,8,0,11.455],
      [2,12,-4,25.834],
      [2,16,0,15.669],
    ]
  },
  tasks:[
    num('Estimate τ from the entire eight-second unpowered portion of schedule 1.',
      'Thermal time constant','s',7.999858,0.004,
      'Use the ratio of the final rise to the rise just before the current becomes zero. Take its natural logarithm.',[
      t('The rise falls from 30.342 to 11.162 K. Their ratio is approximately 0.36787 and equals the decay fraction over eight seconds.'),
      t('Dividing −8 s by the natural logarithm of the ratio gives approximately 8.000 s. The four-second decay fraction is about 0.60653.'),
    ],'One four-second cooling interval from 30.342 K predicts about 18.403 K at 12 s, consistent with the intermediate reading.',[
      [4,'The two readings used for the ratio are separated by two four-second intervals.'],
      [-8,'The logarithm of a cooling ratio below one is negative. A physical decay time is positive.']
    ]),
    num('Use the fitted decay to find the peak temperature rise after schedule 1 settles into periodic operation.',
      'Schedule 1 periodic peak','ΔK',35.090979,0.005,
      'The two nonzero intervals heat toward the same equilibrium even though their current signs differ. Work from one peak to the next.',[
      t('At either current sign the equilibrium rise is 48 K. From a periodic peak P, two cooling intervals leave a rise of f²P.'),
      t('Heating for two intervals gives P = f⁴P + 48(1 − f²). Canceling the common factor gives P = 48/(1 + f²), about 35.091 K.'),
    ],'The periodic low is about 12.909 K, so a fresh cycle begins well above ambient.',[
      [30.342,'That peak starts from ambient. On later cycles residual heat remains when the next move begins.'],
      [24,'Mean heating gives the mean rise at periodic operation. A time-varying temperature can exceed it.']
    ]),
    num('Predict the periodic peak for schedule 2 and subtract it from the peak for schedule 1. How much peak rise does the added mid-cycle pause save?',
      'Reduction in peak rise','ΔK',5.212831,0.005,
      'Schedule 2 repeats its heating pattern every eight seconds, even though the current signs return only after 16 seconds.',[
      t('A schedule 2 peak cools for four seconds and heats for four seconds. Its peak equation is P = f²P + 48(1 − f).'),
      t('The periodic peak is 48/(1 + f), or about 29.878 K. Subtracting it from 35.091 K gives about 5.213 K.'),
    ],'Starting the same model cold gives a second-pulse peak near 25.835 K, close to the withheld 25.834 K reading.',[
      [4.508,'That compares the two first-cycle peaks. The periodic peaks retain energy from preceding cycles.'],
      [0,'The mean squared currents match, but dwell placement changes how much heat is present when each pulse starts.']
    ]),
    decide('For a model screen of mean rise at most 25 K and periodic peak at most 32 K, which schedule qualifies?',[
      ['Both schedules qualify because the measured rises stay below 32 K.','The supplied data cover only one cold cycle. Repetition changes the starting state.'],
      ['Both fail because the equilibrium under 4 A is 48 K.','The energized intervals end before the winding can reach that equilibrium.'],
      ['Only schedule 2 meets both conditions.','The common mean rise is 24 K. Only the separated pulses keep the periodic peak below 32 K.']
    ],2,
      'Use current squared for the mean thermal load. Check the peak separately.',[
      t('Each cycle has a mean squared current of 8 A², so the mean equilibrium forcing is 24 K. At periodic operation the net stored heat change vanishes, giving this same mean rise.'),
      t('Schedule 1 exceeds the peak criterion by about 3.09 K. Schedule 2 has about 2.12 K of peak margin.'),
    ],'This screen depends on the identified thermal model. The record contains no direct measurement of a long-run winding peak.'),
  ],
  report:assignment('Which constraint limits a higher current?',
    'The scheduler keeps the intervals in schedule 2 but proposes increasing both pulse magnitudes to 4.10 A. Assume the thermal parameters stay fixed. Determine the maximum common pulse amplitude under the mean and peak screens.',
    ['Calculate separate current limits from the two screens.', 'Decide whether to proceed at 4.10 A.', 'Define an independent test that could reveal a missing thermal state.'],[
      t('For pulse magnitude I the mean rise is 1.5 times I squared. The mean limit gives a ceiling of √(25/1.5) A. At four decimals 4.0824 A fits, while 4.0825 A produces slightly more than 25 K.'),
      t('The periodic peak is 3 times I squared divided by 1 + f. Its current ceiling is √[32(1 + f)/3] A, about 4.1396 A. A 4.10 A pulse passes the peak test but reaches 25.215 K mean rise, so decline the increase.'),
      t('Compare early and late cooling slopes on a logarithmic rise scale in a separate long synthetic record. A changing slope can reveal additional time constants or temperature-dependent losses.'),
    ]),
  readings:[
    reading('maxon, RMS current and thermal loading','https://www.maxongroup.com/medias/sys_master/8829595582494.pdf#page=23','Review the squared-current heating calculation and the assumptions behind an RMS-based rating.'),
  ]
} satisfies Investigation
