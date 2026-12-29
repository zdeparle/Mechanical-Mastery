import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The derivative of the dot product r·v is v·v + r·a. Circular motion about a stationary end independently supplies the expected projection by angular kinematics.',
    quantities: [[1.6*1.5,2.4],[2.4**2/1.6,3.6],[1.6*1.5**2,3.6]],
  },
  {
    week: '02',
    rationale: 'Projecting onto the inward normal gives a dynamic term quadratic in speed plus a static term. Comparing two speeds removes the mass, radius and gravity from the ratio of excesses.',
    quantities: [[(3*2)**2/2**2,9],[8*(9.81+0**2/2),78.48]],
  },
  {
    week: '03',
    rationale: 'The cross product of position with radial force vanishes. Its dot product with velocity picks out the radial component, with positive sign for inward motion.',
    quantities: [[-12*(-.35),4.2],[-12*0,0]],
  },
  {
    week: '04',
    rationale: 'Mechanical work over a short displacement divided by elapsed time gives Fv. At the crossing both bounds are active. Doubling speed at constant power halves force.',
    quantities: [[180/75,2.4],[180/(2*2.4),37.5],[37.5*4.8,180]],
  },
  {
    week: '05',
    rationale: 'With e zero the relative normal speed vanishes. Conservation of momentum sets the shared normal component equal to the mass-weighted mean. A purely normal impulse leaves the transverse difference untouched.',
    quantities: [[(3-1)/2,1],[1.2-.5,.7]],
  },
  {
    week: '06',
    rationale: 'Differentiating an in-plane rotation of a constant vector gives its quarter-turn times angular speed. Orthogonality independently tests both component signs together with the clockwise direction.',
    quantities: [[-(-5)*(-.08),-.4],[-5*.14,-.7],[.14*(-.4)-.08*(-.7),0]],
  },
  {
    week: '07',
    rationale: 'In the inertial frame differentiate u times the radial unit vector and rΩ times the transverse unit vector. Each contributes Ωu along the transverse axis and only the latter contributes radially.',
    quantities: [[7*(-.12)+7*(-.12),-1.68],[2*7*0,0]],
  },
  {
    week: '08',
    rationale: 'Writing both inertias as central inertia plus mass times squared eccentricity eliminates the common central term. Opposite equal offsets illustrate why a direct off-center shift fails.',
    quantities: [[5*((-.12)**2-.12**2),0],[5*.24**2,.288]],
  },
  {
    week: '09',
    rationale: 'Transferring the central moment adds the moment of the resultant force. The relative tangential acceleration contributes the parallel-axis shift and the centripetal term is parallel to the arm. Pure translation isolates the reference acceleration.',
    quantities: [[.15*6*2,1.8]],
  },
  {
    week: '10',
    rationale: 'The center force power fv plus the moment power Rfω equals f times the material contact velocity. Opposite contact forces at equal velocities give zero combined frictional dissipation.',
    quantities: [[9*.70,6.3],[9*0,0],[9*.90+.10*9*(-2),6.3]],
  },
  {
    week: '11',
    rationale: 'Integrate the moment balance at the fixed pivot and the force balance at the center. In the zero-arm limit, zero initial speed persists everywhere in the ideal rigid member.',
    quantities: [[0*.45,0],[0-.45,-.45]],
  },
  {
    week: '12',
    rationale: 'The body derivative of angular momentum is zero in the example. Euler’s first equation gives (I₃ − I₂)ω₂ω₃, with both other components zero and hence zero power.',
    quantities: [[4*2,8],[5*3,15],[(5-4)*2*3,6],[2*15-3*8,6]],
  },
  {
    week: '13',
    rationale: 'Dissipation is c times squared extension rate. Equating this to minus generalized torque times angular speed independently yields the motion ratio squared.',
    quantities: [[-45*.2**2*3,-5.4],[45*(-.20*3)**2,16.2],[5.4*3,16.2]],
  },
  {
    week: '14',
    rationale: 'Mechanical power integrates as torque times signed angle. Squared torque has equal constant magnitude on both halves, so unequal residence times leave this RMS unchanged.',
    quantities: [[3*Math.PI-3*Math.PI,0],[Math.sqrt((3**2*2+(-3)**2*5)/(2+5)),3]],
  },
] satisfies Review[]
