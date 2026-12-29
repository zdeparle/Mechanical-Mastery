import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'The first guide removes rotation and transverse translation. Stacking two compatible pairs of such constraint rows preserves rank two for three planar coordinates.',
    quantities: [[3*(2-1)-2*2,-1],[3-2,1]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'The spacing lies between zero and 100 mm. With unit tension the signed moment is the planar cross product of B−D and the unit vector from B to A, which changes sign at equal magnitude.',
    quantities: [[100-20,80],[Math.sqrt(50**2-40**2),30],[(-40)*(-30/50)-30*(-40/50),48],[(-40)*(30/50)+30*(-40/50),-48]],
  },
  {
    week: '03', start: 0, pause: 1,
    why: 'Equilibrium along the guide forces a leftward rod component, so the rod is in tension. At a fixed vertical offset, the transverse load varies inversely with the horizontal projection.',
    quantities: [[400*30/Math.sqrt(150**2-30**2),81.64966,.00001],[400*30/Math.sqrt(300**2-30**2),40.20151,.00001],[Math.sqrt((150**2-30**2)/(300**2-30**2)),.492366,.000001]],
  },
  {
    week: '04', start: 1, pause: 0,
    why: 'The spring and inertial terms sum to the axial cam contribution. Normal load varies as its secant multiplier and transverse load as its tangent multiplier, both increasing from 25° to 40°.',
    quantities: [[68+2*6,80],[80/Math.cos(40*Math.PI/180),104.43258,.00001],[80*Math.tan(40*Math.PI/180),67.12797,.00001]],
  },
  {
    week: '05', start: 2, pause: 1,
    why: 'Tangential pitch motion enforces signed inverse radii for the two shaft rates. Torque sets the tangential force while the radial force grows with pressure-angle tangent.',
    quantities: [[-900*24/72,-300],[135/.09,1500],[1500*Math.tan(Math.PI/9),545.95535,.00001],[1500*Math.tan(25*Math.PI/180),699.46149,.00001]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'The stationary ring contributes no power. Steady torque equilibrium fixes the restraint on the train and reversing the action gives the requested reading on the mount.',
    quantities: [[1200*20/(20+60),300],[-5*1200/300,-20],[5-20,-15]],
  },
  {
    week: '07', start: 1, pause: 0,
    why: 'Convex local gap contributions add to give the reciprocal effective radius. At fixed radius and modulus, both strip width and peak pressure scale with the square root of load per unit length.',
    quantities: [[1/(1/20+1/30),12],[Math.sqrt(4*(1500/25)*12/(Math.PI*110000)),.09129,.00001],[Math.sqrt((1500/50)/(1500/25)),Math.SQRT1_2]],
  },
  {
    week: '08', start: 2, pause: 1,
    why: 'For fixed torque increasing the common mean reduces the tension ratio while increasing tight-side force. At the strength ceiling the original tension difference still demands a ratio above two.',
    quantities: [[12/.060,200],[380/(380-200),19/9],[(380-380/2)*.060,11.4]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'Taking moments about B fixes the negative sign at A. Isolating the right segment gives a finite internal moment at its base from the load times overhang.',
    quantities: [[-600*(.4-.3)/.3,-200],[600*.4/.3,800],[600*(.4-.3),60]],
  },
  {
    week: '10', start: 1, pause: 0,
    why: 'The alternating notch factor is 1 + q(Kₜ − 1), while elastic peaks retain their original geometry factors. In separate constant-torque runs the mean and peak shear equivalents are even functions of shear.',
    quantities: [[1+0*(2-1),1],[1+.7*(2-1),1.7],[Math.sqrt(120**2+3*(-35)**2),134.44330,.00001],[102/150+Math.sqrt(3)*Math.abs(-35)/500,.80124356,1e-8]],
  },
  {
    week: '11', start: 2, pause: 1,
    why: 'For a locked output the two elastic end deflections enter with opposite algebraic signs. Reducing only the final reverse torque changes its contribution, preserving the full flank clearance.',
    quantities: [[(12-(-12))/1200,.02],[6/1200,.005],[.3+(12+6)/1200*180/Math.PI,1.1594367,1e-7]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'Each far-seat movement equals the common length times its own thermal strain. Equating those movements cancels length and gives the housing rise that switches the sign of relative travel.',
    quantities: [[500*(12e-6*40-23e-6*15),.0675],[12*40/23,20.8695652,1e-7],[500*23e-6*(12*40/23),.24]],
  },
  {
    week: '13', start: 1, pause: 0,
    why: 'Equal speeds make elapsed minutes proportional to turns. Doubling speed for the short interval doubles its turn count, and cubic weighting makes the resulting damage ratio six to one.',
    quantities: [[(54+6*27)/60,3.6],[(6*2)/(54+6*2),2/11],[12*3**3/(54+12*3**3),6/7]],
  },
  {
    week: '14', start: 2, pause: 0,
    why: 'The basic life ratio is divided by the cube of the torque multiplier. For the remaining checks, the squared reciprocal contact utilization gives the smallest additional torque factor.',
    quantities: [[Math.cbrt(1.4),1.118689,1e-6],[1.4/1.15**3,.9205227,1e-6],[1/(.93**2*1.15),1.0054,.0001],[1/(.82*1.15),1.06045,.00001],[1/(.81*1.15),1.07354,.00001]],
  },
] satisfies Evidence[]
