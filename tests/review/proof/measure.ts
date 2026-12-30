import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The two constant levels let us compute the full mean square without using the decomposition. The fluctuation standard scale uses time averaging over this record.',
    quantities: [[(2+8)/2,5],[Math.sqrt((2**2+8**2)/2),5.83,.005],[5**2+3**2,34]],
  },
  {
    week: '02',
    rationale: 'Center responses at 1.2 to get deviations −2.2, −0.2 and 2.4. The cross sum is 4.6 and the response square sum is 10.64.',
    quantities: [[(-1+1+3.6)/3,1.2],[(1+3.6)/2,2.3],[4.6/(2.2**2+.2**2+2.4**2),.4323,.00005],[1/2.3,.4348,.00005]],
  },
  {
    week: '03',
    rationale: 'Set the derivative of the corrected linear combination with respect to the shared drift to zero. Check cancellation on a nonzero drift and multiply the monitor noise by its signed coefficient in magnitude.',
    quantities: [[1.2/.8,1.5],[1.2*5,6],[.8*5,4],[6-1.5*4,0],[1.5*.20,.30]],
  },
  {
    week: '04',
    rationale: 'A first-order lag with unit static gain has a complex reciprocal with real part one. A numerator zero instead gives 0.75 − j0.25 at ωτ = 1 in the counterexample, breaking the identity.',
    quantities: [[Math.acos(.60)*180/Math.PI,53.13010235415598],[Math.cos(70*Math.PI/180),.3420201433256688],[Math.hypot(.75,.25),Math.sqrt(5/8)],[.75/Math.hypot(.75,.25),3/Math.sqrt(10)]],
  },
  {
    week: '05',
    rationale: 'Evaluate both displaced sinusoids at the specified phases and subtract the nominal values. The peak error remains negative for either timing direction.',
    quantities: [[2000*Math.sin(.01),20,.001],[2000*(Math.cos(.01)-1),-.1,.00001]],
  },
  {
    week: '06',
    rationale: 'Compare the discrete phase advances for successive retained samples. Their exact difference is one cycle.',
    quantities: [[.30*2400,720],[2400/4,600],[720/600,1.2],[120/600,.2],[(720-120)/600,1]],
  },
  {
    week: '07',
    rationale: 'For 400 samples/s choose records of 100 and 200 samples. Their coherent interior coefficients are 100 and 200 V and the corresponding density values follow.',
    quantities: [[2*100**2/(400*100),.5],[2*200**2/(400*200),1],[.5*4,2],[2**2/2,2]],
  },
  {
    week: '08',
    rationale: 'Within-channel subtraction removes the common baseline and constant instrumental zero separately. The negative quotient cancels the equal and opposite physical strain increments and leaves relative gain.',
    quantities: [[150-(-60),210],[-60-140,-200],[-210/(-200),1.05],[-((150-20)-(-60-20))/((-60-20)-(140-20)),1.05]],
  },
  {
    week: '09',
    rationale: 'The fitted rise is 0.40 K over 8 mA². The implied intercept is 32.00 °C. Evaluate at each new current directly and compare with the arithmetic mean at the squared-current midpoint.',
    quantities: [[(32.45-32.05)/(3**2-1),.05],[(1+3**2)/2,5],[32+.05*5,32.25],[(32.05+32.45)/2,32.25],[32+.05*2**2,32.20]],
  },
  {
    week: '10',
    rationale: 'Substitute both dimensional pairs into the full geometry factor before taking the ratio. Common calibration errors are perfectly linked here.',
    quantities: [[30.6/51,.6],[(30.6**2/Math.sqrt(1-(30.6/51)**4))/(30**2/Math.sqrt(1-(30/50)**4)),1.0404]],
  },
  {
    week: '11',
    rationale: 'For a constant angular acceleration integrate a trajectory with angular speed 20 rad/s at the trigger. Divide the swept angle by the actual time interval. A symmetric window agrees with the central value.',
    quantities: [[300*(-.004),-1.2],[300*.008,2.4],[(20*.012+150*(.008**2-.004**2))/.012-20,.6],[(20*.012+150*(.006**2-.006**2))/.012-20,0]],
  },
  {
    week: '12',
    rationale: 'After the shift the two gaps are 9 and 2. Their difference stays fixed even though the mean operator gap changes.',
    quantities: [[107-103,4],[123-126,-3],[4-(-3),7],[(112-103)-(128-126),7]],
  },
  {
    week: '13',
    rationale: 'One extra A-first block costs one warm-up shift distributed over five blocks. A sixth block in the reverse order removes that signed imbalance.',
    quantities: [[8-3,5],[8+3,11],[(3*5+2*11)/5,7.4],[8-3/5,7.4],[(3*5+3*11)/6,8]],
  },
  {
    week: '14',
    rationale: 'Combine the contributions directly after each upgrade. Their variances saved are also the differences of the squared totals before and after, which checks the ranking.',
    quantities: [[Math.hypot(.012*.75,.006),.0108,.00005],[Math.hypot(.012,.006*.5),.0124,.00005],[.012**2-.009**2,.000063],[.006**2-.003**2,.000027]],
  },
] satisfies Review[]
