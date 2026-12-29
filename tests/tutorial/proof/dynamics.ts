import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 2, pause: 1,
    why: 'The pin separation dotted with relative velocity vanishes. For the positive quarter circle the derivative of −x/y with respect to x is −L²/y³, so the slope decreases.',
    quantities: [[.30*.20+.40*(-.15),0],[-(.50**2)/.40**3,-3.90625]],
  },
  {
    week: '02', start: 0, pause: 2,
    why: 'The drive is tangent to the crest, leaving weight minus the reaction as the only inward resultant. Positive contact requires that the requested acceleration be at most g.',
    quantities: [[12*6**2/5,86.4],[12*(9.81-6**2/5),31.32],[12*(9.81-8**2/5),-35.88]],
  },
  {
    week: '03', start: 1, pause: 0,
    why: 'At fixed ω, differentiating mr²ω gives a positive torque for outward travel. Reversing the radial velocity changes the sign of that torque and transverse acceleration alone.',
    quantities: [[2*.40*.30*.25*8,.48],[2*(-.25)*8,-4],[-.30*8**2,-19.2]],
  },
  {
    week: '04', start: 1, pause: 2,
    why: 'The force grows from 20 N to 140 N. Its trapezoidal area is 24 J. Factoring the running kinetic energy gives x(70 − 200x), which remains positive through 0.30 m.',
    quantities: [[400*.05,20],[(20+140)*.30/2,24],[70/200,.35],[90*.30-24,3]],
  },
  {
    week: '05', start: 2, pause: 0,
    why: 'A Galilean shift preserves the relative exhaust speed and thrust. The outgoing mass flux carries −2 N of signed momentum per second, so subtracting it from −3 N gives −1 N.',
    quantities: [[(-1-3)-( -4-0),0],[-3-2*(-1),-1],[2*4-3+3*(-2),-1]],
  },
  {
    week: '06', start: 0, pause: 1,
    why: 'Velocity at A is horizontal, fixing the normal line x = 0. The other normal gives y = 0. That intersection is a velocity construction without a fixed-pivot acceleration constraint.',
    quantities: [[.60/.30,2],[.40*.60/.30,.80],[.4*(-.6)-.3*(-.8),0]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'Differentiating the transported displacement twice gives two copies of ω crossed with relative velocity. They are transverse and odd in the slide rate. The remaining frame terms depend only on the common state.',
    quantities: [[2*3*.5,3],[2*3*(-.5),-3],[1-9*.4+.20,-2.40],[-2-2*.40-3,-5.8]],
  },
  {
    week: '08', start: 0, pause: 2,
    why: 'With total mass fixed, the uniform disk averages r² to R²/2 while the annulus averages it to (R² + a²)/2. The annulus approaches the upper bound mR² continuously.',
    quantities: [[6*.2**2/2,.12],[6*(.2**2+.1**2)/2,.15],[6*.2**2,.24]],
  },
  {
    week: '09', start: 1, pause: 2,
    why: 'Moment balance uses the end inertia. The mass center sits at L/2, so its initial acceleration is −3g/4 and the vertical force resultant points downward.',
    quantities: [[-3*9.81/(2*.8),-18.39375],[-18.39375*.40,-7.3575],[3*(9.81-7.3575),7.3575]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'Contact speed is v + Rω in this convention. The frictional moment is −μmgR and gives a negative angular acceleration. While the slip is positive that torque increases spin and removes total energy.',
    quantities: [[3+.30*(-4),1.8],[-.2*9.81/(.5*.30),-13.08],[(-.2*9.81)*1.8,-3.5316]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'Both lines deliver the same linear momentum. Reflection in y changes the sign of −yJₓ, so the original angular velocity is negative and the reflected one positive.',
    quantities: [[2/5,.4],[-.15*2/.075,-4],[.15*2/.075,4]],
  },
  {
    week: '12', start: 2, pause: 0,
    why: 'Equal occupied inertias would scale the velocity by one number. For the actual tensor the cross product has only a z component. Its torque turns momentum while doing zero work.',
    quantities: [[3*(2*4)-4*(2*3),0],[3*12-4*6,12],[(3*6+4*12)/2,33]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'A stationary ideal constraint does no work. For equal kinetic energy and twice the effective mass compared with the vertex, the horizontal speed is divided by √2.',
    quantities: [[1+4*.5**2*1**2,2],[Math.sqrt(1/(1+4*.5**2)),Math.SQRT1_2]],
  },
  {
    week: '14', start: 1, pause: 2,
    why: 'The cosine term vanishes at the specified angle, while the signed tangential term survives. Summing rotor energy rate, yoke energy rate and positive dissipation independently recovers motor power.',
    quantities: [[-.08*10,-.8],[.03*5*10,1.5],[4*(-.4)*(-.8),1.28],[15*.4**2,2.4],[1.5+1.28+2.4,5.18]],
  },
] satisfies Evidence[]
