import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'For a quadratic position law the linear terms vanish in the centered second difference. Direct slopes recover the same positive acceleration.',
    quantities: [[(.7-1)/.2,-1.5],[(.5-.7)/.2,-1],[(.5-2*.7+1)/.2**2,2.5]]},
  {week: '02', rationale: 'Subtract the two equations of motion. Equal acceleration removes the quadratic terms. Equal initial velocities then leave a constant displacement.',
    quantities: [[(7+4*2-9.81*2**2/2)-(3+4*2-9.81*2**2/2),4]]},
  {week: '03', rationale: 'Use the rear block balance as an independent force check after computing common acceleration.',
    quantities: [[35/(2+5),5],[35-2*5,25],[35-5*5,10]]},
  {
    week: '04', rationale: "Set m = 2 kg, b = 1 kg/s, v₀ = 4 m/s and μg = 2 m/s². The sliding solution is v(t) = 8 exp(−t/2) − 4. It vanishes before the dry-friction-only motion.",
    quantities: [[8*Math.exp(-Math.log(2))-4,0],[2*Math.log(2),1.38629436112],[4/2,2],[4*Math.exp(-Math.log(2)),2]],
  },
  {week: '05', rationale: 'At fixed net input the duration is proportional to the change of squared speed. The tangential force decreases inversely with speed.',
    quantities: [[(3**2-2**2)/(2**2-1),5/3],[(75/10)/(75/5),.5]]},
  {week: '06', rationale: 'The curvature at the origin vanishes but the sign of the quartic controls the local energy change. Taking the derivative yields a cubic restoring term.',
    quantities: [[(4*.2**3)/(4*.1**3),8]]},
  {
    week: '07', rationale: "Calculate both energy changes by direct subtraction, then use the impulse times the observer speed to recover the difference.",
    quantities: [[1.25*(25-1),30],[1.25*(.25-12.25),-15],[2.5*(5-1),10],[2.5*(.5+3.5),10],[10*4.5,30+15]],
  },
  {week: '08', rationale: 'The driven and coast balances share the same drag term. Eliminating it recovers inertia and both torque contributions.',
    quantities: [[1.8/(7+2),.2],[.2*2,.4],[.2*7,1.4]]},
  {week: '09', rationale: 'Take angular impulse about the central axis. For a hoop all mass is on the rim, whereas for a uniform disk the mean squared radius is half the rim value.',
    quantities: [[(3*2**2)/(3*2),2],[(.5*3*2**2)/(3*2),1]]},
  {
    week: '10', rationale: "Use MPa as newtons per square millimeter and 80 000 cubic millimeters as the common volume. Check the pressure, signed volume change and two travel values independently.",
    quantities: [[64/80,.80],[-80000*.8/2000,-32],[32/80,.40],[64*80000/(2000*160**2),.10],[.10/.40,.25]],
  },
  {
    week: '11', rationale: "Recover the gravitational parameter from the field at the midpoint. Subtract the two inward accelerations in their original units. The separation is twice the half-gap.",
    quantities: [[(6e6+15)-(6e6-15),30],[(4*(6e6)**2/(6e6-15)**2-4*(6e6)**2/(6e6+15)**2)*1e6,40,1e-7],[4*15*4/6e6,40e-6]],
  },
  {
    week: '12', rationale: "Use a 3 kg pendulum of central inertia 0.12 kg·m². Compute the two actual pivot inertias and compare the independent ratios of inertia to restoring moment per radian.",
    quantities: [[(.12+3*.1**2)/(3*.1),.5],[(.12+3*.4**2)/(3*.4),.5],[.12/3,.04],[4*Math.PI**2*.5/(2*Math.PI*Math.sqrt(.5/9.81))**2,9.81]],
  },
  {week: '13', rationale: 'For any pulse shape a substitution of twice the time variable cancels one of the two derivative factors. Scaling height alone changes both factors.',
    quantities: [[2**2/2,2],[.5**2,.25]]},
  {week: '14', rationale: 'The pressure factor vanishes at the midpoint for even modes. The spatial derivative is nonzero there, consistent with a particle displacement antinode.',
    quantities: [[Math.sin(Math.PI/2),1],[Math.sin(Math.PI),0],[Math.abs(Math.cos(Math.PI)),1]]},
] satisfies Review[]
