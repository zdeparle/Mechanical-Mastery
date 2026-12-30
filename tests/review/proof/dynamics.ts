import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The derivative of the dot product r·v is v·v + r·a. Circular motion about a stationary end independently supplies the expected projection by angular kinematics.',
    quantities: [[1.6*1.5,2.4],[2.4**2/1.6,3.6],[1.6*1.5**2,3.6]],
  },
  {
    week: '02',
    rationale: 'The reaction increments are the difference of the two required normal forces. Adding an arbitrary offset to both readings leaves the inferred radius unchanged.',
    quantities: [[7*(3**2-2**2)/35,1],[35/7,5],[7*(9.81+9)+13-(7*(9.81+4)+13),35]],
  },
  {
    week: '03',
    rationale: 'The work of a radial force is minus tension integrated over signed radius change. Reversing the limits on the inward leg and summing explains why a time-dependent force need not give zero work.',
    quantities: [[12*.15,1.8],[-8*.15,-1.2],[(12-8)*.15,.6]],
  },
  {
    week: '04',
    rationale: 'At the crossing Fv equals P. The first interval uses mean power P/2. The second supplies three times the first interval’s energy at full power.',
    quantities: [[96/32,3],[8*3/32,.75],[.5*8*(6**2-3**2),108],[108/96,1.125],[1.125/.75,1.5]],
  },
  {
    week: '05',
    rationale: 'In the wall frame the relative speed reverses and is scaled by e. Returning to the laboratory gives a direct check by taking the outgoing gap rate divided by the incoming gap closure rate.',
    quantities: [[4-.5*(7-4),2.5],[(4-2.5)/(7-4),.5],[0-.5*(7-0),-3.5]],
  },
  {
    week: '06',
    rationale: 'Differentiate the fixed affine relation between the three positions. For the example both end velocities have the same horizontal component and their transverse components cancel at one third of the span.',
    quantities: [[1+(1-1)/3,1],[-2+(4+2)/3,0],[Math.hypot(1,0),1]],
  },
  {
    week: '07',
    rationale: 'Differentiating the rotating radial direction contributes Ω times radial velocity. Differentiating rΩ contributes the same amount. Reversal doubles their sum in the difference.',
    quantities: [[.25*4+2*3*.2,2.2],[.25*4-2*3*.2,-.2],[(2.2-.2)/2,1],[4*3*.2,2.4]],
  },
  {
    week: '08',
    rationale: 'Integrate the difference of squared distances for each particle. Only the first mass moment about the midpoint plane survives. The example reconstructs the measured difference directly.',
    quantities: [[.04/(4*5*.1),.02],[5*(.08**2-.12**2),-.04]],
  },
  {
    week: '09',
    rationale: 'Eliminate the support force by combining the vertical force balance and the central moment equation. The center accelerates at a + αL/2, and the support moment about the center is negative.',
    quantities: [[-1.5*(9.8+1.4)/.7,-24],[-1.5*(9.8+1.4)/1.4,-12],[1.4-24*.35+9.8,2.8],[-2.8*.35/(.7**2/12),-24]],
  },
  {
    week: '10',
    rationale: 'The center force power fv plus the moment power Rfω equals f times the material contact velocity. Opposite contact forces at equal velocities give zero combined frictional dissipation.',
    quantities: [[9*.70,6.3],[9*0,0],[9*.90+.10*9*(-2),6.3]],
  },
  {
    week: '11',
    rationale: 'The post-impact velocity of the center is perpendicular to its fixed radius. Projecting the impulse equation onto that radius determines the axial support component even when the transverse component is unknown.',
    quantities: [[Math.hypot(.6,.8),1],[-2.5*.6,-1.5],[-2.5*0,0]],
  },
  {
    week: '12',
    rationale: 'The transport term ω × H is perpendicular to angular velocity. The remaining power is the sum of Iᵢωᵢ times the rate of each angular velocity component, exactly the rotational energy derivative.',
    quantities: [[2*1+1*(-2)+0*3,0],[2*1+1*(-2)+1*3,3]],
  },
  {
    week: '13',
    rationale: 'Dissipation is c times squared extension rate. Equating this to minus generalized torque times angular speed independently yields the motion ratio squared.',
    quantities: [[-45*.2**2*3,-5.4],[45*(-.20*3)**2,16.2],[5.4*3,16.2]],
  },
  {
    week: '14',
    rationale: 'The two sectors each travel π radians, but the second takes three times longer. Integrate torque by angle and copper loss by time. The unweighted mean square is a useful counterexample.',
    quantities: [[4*Math.PI-2*Math.PI,2*Math.PI],[(16+4+4+4)/4,7],[(16+4)/2,10]],
  },
] satisfies Review[]
