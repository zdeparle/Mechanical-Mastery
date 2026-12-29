import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Substitute the error into the force balance and multiply by the actual compliance. The resulting position confirms both magnitude and sign.',
    quantities: [[6*(1-.6/.5)/(1+.6*5),-.3],[6/.5,12],[12+5*(-.3),10.5],[10.5*.6,6.3]],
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
    rationale: 'At the next positive overshoot the elapsed time is three half cycles. Its exponential amplitude must be the cube of the first.',
    quantities: [[-Math.log(.25)/.4,3.466,.0005],[Math.PI/.4,7.854,.0005],[Math.exp(3*Math.log(.25)),.0156,.00005]],
  },
  {
    week: '05',
    rationale: 'Substitute ±3i and −5 into the boundary polynomial. Its real and imaginary parts vanish. Evaluate the sign-changing Routh entry on the unstable side.',
    quantities: [[5*9,45],[5*(-9)+45,0],[-27+9*3,0],[(-5)**3+5*25+9*(-5)+45,0],[(45-50)/5,-1]],
  },
  {
    week: '06',
    rationale: 'Expanding gives s² + 10s + 9 + K. Substitute the real branch point and the imaginary split to verify zero characteristic residuals.',
    quantities: [[((9-1)/2)**2,16],[(-4.8+1)*(-4.8+9)+15.96,0],[25-.2**2-50+9+16.04,0],[2*(-5)*.2+10*.2,0]],
  },
  {
    week: '07',
    rationale: 'Compute the complex loop point in Cartesian form, then evaluate the distance directly to −1 before taking the reciprocal.',
    quantities: [[Math.hypot(1-.5,Math.sqrt(3)/2),1],[Math.hypot(1-Math.sqrt(3)/2,.5),.518,.0005],[1/Math.hypot(1-Math.sqrt(3)/2,.5),1.932,.0005]],
  },
  {
    week: '08',
    rationale: 'At low frequency the dynamic factor tends to one and at high frequency it tends to four. Direct phasor division verifies crossover magnitude.',
    quantities: [[Math.sqrt(5*20),10],[Math.hypot(1,10/5)/Math.hypot(1,10/20),2],[3*2,6],[3/6,.5],[3*4/6,2]],
  },
  {
    week: '09',
    rationale: 'The proportional term remains fixed. Perturbing the integral adds the same perturbation to v, so the update multiplies it by one minus step divided by tracking time.',
    quantities: [[9+4*.3,10.2],[(9-10.2)/.3,-4],[1-.1/.3,2/3]],
  },
  {
    week: '10',
    rationale: 'At zero initial state the velocity and position terms vanish. Comparing both desired quadratic constant coefficients recovers the two possible requests.',
    quantities: [[2*(-3)*(-5)*.02,.6],[2*(-6)*(-10)*.02,2.4],[2.4/.6,4]],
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
    rationale: 'Insert the physical output into the measurement equation first. The resulting zero error forces zero controller command and recovers the imposed physical disturbance.',
    quantities: [[.3*2,.6],[-.7*(-2),1.4],[.3*2-.7*(-2)-2,0]],
  },
  {
    week: '14',
    rationale: 'Integrating the piecewise velocity over the whole interval gives zero change. The first segment alone exceeds the band, demonstrating why the constant-velocity premise matters.',
    quantities: [[4*.05,.2],[4*.05-4*.05,0],[.2/.1,2]],
  },
] satisfies Review[]
