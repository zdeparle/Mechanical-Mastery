import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The nominal command supplies 10 N. The actual compliance predicts 6 mm at 15 N, leaving a measured error of 1 mm. Reapplying the feedback law regenerates the 5 N correction.',
    quantities: [[7/.7,10],[7*(1-.4/.7)/(1+.4*5),1],[5*1,5],[(10+5)*.4,6],[7-6,1]],
  },
  {
    week: '02',
    rationale: 'The voltage change divided by resistance gives the opposing current increment. Divide the resulting torque loss by the speed rise to recover the coefficient.',
    quantities: [[-.06*10/1.5,-.4],[-.4*.06,-.024],[.024/10,.0024]],
  },
  {
    week: '03',
    rationale: 'In either case the sensor reports 0.125 V at the proposed equilibrium. The commanded effort is −0.375 N and the plant produces −0.75 mm.',
    quantities: [[(-.75+1)*.5,.125],[-.75*.5+.5,.125],[-3*.125,-.375],[2*(-.375),-.75]],
  },
  {
    week: '04',
    rationale: 'A pure time shift preserves extrema. At the first peak the error magnitude is exp(−aπ/ωd), so a/ωd equals minus the logarithm of overshoot divided by π. Normalize by the natural frequency to recover ζ.',
    quantities: [[(-Math.log(Math.exp(-Math.PI/2)))/Math.PI,.5],[.5/Math.hypot(1,.5),1/Math.sqrt(5)],[1/Math.sqrt(5),.447,.0005]],
  },
  {
    week: '05',
    rationale: 'The sum of the two roots is −c/m and their product is k/m. With negative discriminant the roots are conjugates, so their common real part is half the sum. The nonzero product rules out any zero root.',
    quantities: [[Math.sqrt(48/3),4],[-.6/(2*3),-.1],[.6/(2*3),.1],[48/3,16]],
  },
  {
    week: '06',
    rationale: 'Subtract the two roots of the completed square. Their separation is twice the distance from their common center. Taking complex magnitudes removes the sign of gain error.',
    quantities: [[2*Math.sqrt(4*.09),1.2],[2*Math.sqrt(4*.01),.4],[1.2**2/.4**2,9]],
  },
  {
    week: '07',
    rationale: 'Compute the complex loop point in Cartesian form, then evaluate the distance directly to −1 before taking the reciprocal.',
    quantities: [[Math.hypot(1-.5,Math.sqrt(3)/2),1],[Math.hypot(1-Math.sqrt(3)/2,.5),.518,.0005],[1/Math.hypot(1-Math.sqrt(3)/2,.5),1.932,.0005]],
  },
  {
    week: '08',
    rationale: 'Compute the center magnitude from the ratio of the two complex magnitudes. At high frequency the lead’s uncompensated magnitude is the frequency ratio. Multiplying by the reciprocal center magnitude gives the retuned factor.',
    quantities: [[Math.sqrt(4*25),10],[Math.hypot(1,10/4)/Math.hypot(1,10/25),2.5],[20/2.5,8],[8*25/4,50],[50/20,2.5],[3**2,9]],
  },
  {
    week: '09',
    rationale: 'The proportional term remains fixed. Perturbing the integral adds the same perturbation to v, so the update multiplies it by one minus step divided by tracking time.',
    quantities: [[9+4*.3,10.2],[(9-10.2)/.3,-4],[1-.1/.3,2/3]],
  },
  {
    week: '10',
    rationale: 'At rest the force is the reference gain times the step. The gain equals mass times the product of the pole magnitudes for the two real stable poles here. Compare two step amplitudes to separate the two factors.',
    quantities: [[1.5*2*7*.03,.63],[1.5*4*14*.03,2.52],[1.5*4*14*.015,1.26],[1.26/.63,2]],
  },
  {
    week: '11',
    rationale: 'The homogeneous error polynomial is s² + h₁s + h₂, stable for positive gains. The equilibrium position error is −n, while velocity error is zero.',
    quantities: [[14-14.6,-.6],[14+.6-14.6,0],[0-8*(-.6+.6),0],[-30*(-.6+.6),0]],
  },
  {
    week: '12',
    rationale: 'Integrate over each 0.05 s segment and compare with the two-state recursion. Contrast the same command applied for a full period.',
    quantities: [[-8*2,-16],[1+.05*(-16)+.05*(-8),-.2],[(1-.4)*1-.4*2,-.2],[1-.1*8,.2]],
  },
  {
    week: '13',
    rationale: 'With cancellation at the measurement the controller sees only the plant response to its own effort. At the specified frequency the return difference is nonzero. Only zero effort solves the resulting homogeneous equation.',
    quantities: [[1+.4*5,3],[.4*0+3,3],[3-3,0]],
  },
  {
    week: '14',
    rationale: 'The signed error slope is the reference rate minus the plant rate. With both rates constant, affine interpolation is exact. A two-segment example over one second has error slopes +2.4 and −0.8 mm/s and violates this inference.',
    quantities: [[.75*(-.30)+.25*.50,-.10],[-.30+2.4*.50,.90],[.90-.80*.5,.50]],
  },
] satisfies Review[]
