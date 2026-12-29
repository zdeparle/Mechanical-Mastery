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
    rationale: 'With perfect correlation, adding two weighted variances and subtracting twice the weighted covariance gives a squared uncertainty of 4 mV².',
    quantities: [[1.2*5,6],[.8*5,4],[Math.sqrt(6**2+4**2-2*6*4),2]],
  },
  {
    week: '04',
    rationale: 'A tangent of magnitude 1/√3 implies a squared gain of 3/4. An added time shift multiplies the complex response by a unit-magnitude phasor.',
    quantities: [[1/Math.sqrt(1+1/3),.866,.0005],[Math.cos(Math.PI/6)**2,.75]],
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
    rationale: 'Form the two indicated strains independently and compare the difference to the predicted contribution from the common term.',
    quantities: [[310*1.02,316.2],[190*.98,186.2],[316.2-186.2,130],[2*.02*250,10]],
  },
  {
    week: '09',
    rationale: 'Solve the two equations by differencing. Evaluate the higher current independently using the recovered intercept and the square-law scaling.',
    quantities: [[(41.78-41.24)/3,.18],[(4*41.24-41.78)/3,41.06],[41.06+4*.18,41.78]],
  },
  {
    week: '10',
    rationale: 'Substitute both dimensional pairs into the full geometry factor before taking the ratio. Common calibration errors are perfectly linked here.',
    quantities: [[30.6/51,.6],[(30.6**2/Math.sqrt(1-(30.6/51)**4))/(30**2/Math.sqrt(1-(30/50)**4)),1.0404]],
  },
  {
    week: '11',
    rationale: 'Evaluate each sinusoid’s acceleration separately with lengths in metres. The ratio compares spectral lines, independent of phase.',
    quantities: [[100**2*30e-6,.30],[300**2*5e-6,.45],[.45/.30,1.5]],
  },
  {
    week: '12',
    rationale: 'After the shift the two gaps are 9 and 2. Their difference stays fixed even though the mean operator gap changes.',
    quantities: [[107-103,4],[123-126,-3],[4-(-3),7],[(112-103)-(128-126),7]],
  },
  {
    week: '13',
    rationale: 'Enumerate the two measurement orders with the second reading shifted upward in each. Averaging the observed differences reproduces the count-weighted bias.',
    quantities: [[5-2,3],[5+2,7],[(3*3+7)/4,4],[(2*3+2*7)/4,5]],
  },
  {
    week: '14',
    rationale: 'Insert the optimistic combined uncertainty directly into the acceptance expression. The resulting value remains below the limit.',
    quantities: [[(.834-.82)/2,.007],[Math.hypot(.005,.006),.00781,.000005],[.834-2*Math.hypot(.005,.006),.81838,.000005]],
  },
] satisfies Review[]
