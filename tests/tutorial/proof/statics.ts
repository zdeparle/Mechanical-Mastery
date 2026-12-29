import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 0,
    why: 'The rightward cable changes x alone. At the slack boundary the two output components have the same ratio as the diagonal direction.',
    quantities: [[400*3/4,300],[Math.hypot(300,400),500]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'The internal mirror operation reverses only x. With C fixed by y equilibrium, swapping the other tensions leaves their vertical sum intact and negates their horizontal resultant.',
    quantities: [[(900-300*.8)/.8,825],[120/.6,200],[.6*(512.5-312.5),120]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'A couple affects resultant moment only. Keeping xRy − yRx fixed gives Δx = RxΔy/Ry, negative here.',
    quantities: [[.3*500,150],[500*.3/(-1200),-.125]],
  },
  {
    week: '04', start: 1, pause: 2,
    why: 'Roller and pin lie at the same height. Moment balance fixes By = 300 N for either direction, but the new total is 300/0.6 N.',
    quantities: [[400*1.5/2,300],[300/.6,500]],
  },
  {
    week: '05', start: 0, pause: 1,
    why: 'The floating bearing has no x reaction. A force parallel to its centerline position vector adds no moment and must be balanced axially by A.',
    quantities: [[100+50,150],[.2*0-0*(-50),0]],
  },
  {
    week: '06', start: 2, pause: 1,
    why: 'Positive weights place the mean within their two centroid locations. Reflecting the intensity about midspan replaces the lever x by L − x.',
    quantities: [[(3*1.5+9*2)/12,1.875],[3*12-22.5,13.5]],
  },
  {
    week: '07', start: 0, pause: 1,
    why: 'Vertical equilibrium of the midpoint isolates the post even before the roof geometry is known. Taking whole-body moments about an end gives half the combined external load at the other support.',
    quantities: [[(10+2)*3/6,6],[12/(2*.8),7.5]],
  },
  {
    week: '08', start: 2, pause: 0,
    why: 'For vertical forces the moment about O is xFy. Keeping forces acting on the lever gives an upward reaction equal to the sum of both downward loads.',
    quantities: [[(-.12)*(-70)+.02*(-420),0],[70+420,490]],
  },
  {
    week: '09', start: 1, pause: 2,
    why: 'Sliding parallel to the force leaves y fixed. The required cut couple is +24 N·m in global counterclockwise coordinates, hence −24 N·m on the specified sagging scale.',
    quantities: [[-.06*400,-24],[.06*400,24]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'The full distribution acts at midspan for whole-body equilibrium. At x = 3 m, the shear changes from +3 to −7 kN and the continuous moment has a local maximum.',
    quantities: [[2*5*2.5,25],[9-2*3,3],[9-2*3-10,-7]],
  },
  {
    week: '11', start: 1, pause: 0,
    why: 'With a smooth vertical wall, vertical balance uses the floor normal alone. Moment and horizontal balance fix the actual friction independently of any excess capacity.',
    quantities: [[240*1.5/4,90],[90/240,.375]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'One revolution unwraps into a ramp with run 2πr. The doubled lead-to-run ratio remains below the static coefficient, so lowering still requires a drive in this model.',
    quantities: [[2*Math.PI*10,62.83185307],[8/(20*Math.PI),.1273239545]],
  },
  {
    week: '13', start: 2, pause: 1,
    why: 'Reflection across y preserves y². This square lies inside quadrant four, where xy is negative. Subtracting its negative product leaves a positive value.',
    quantities: [[100*80**3/12-(20**4/12+400*15**2),4163333.333333],[0-400*20*(-15),120000]],
  },
  {
    week: '14', start: 0, pause: 1,
    why: 'The first derivative vanishes independently of stiffness. At k = mgL the quadratic terms cancel and the positive quartic coefficient gives a strict local minimum for the ideal model.',
    quantities: [[5*9.8*.4,19.6],[5*9.8*.4/24,.8166666667]],
  },
] satisfies Evidence[]
