import {calc} from '../author'
import type {Checks} from './attach'

export default {
  '03-03-exit':({b})=>{
    const m=b?24:32,v=b?6:3,u=b?2:7
    const work=m*(u*u-v*v)/2
    return calc(
      'A pallet of mass '+m+' kg passes two floor-mounted gates at '+v+' m/s and then '+u+' m/s. What signed net work is done on the pallet between the gates?',
      'J',work,[
        [m*u*u/2,'That is the final kinetic energy. The first gate also records a moving pallet. Subtract its entry energy.','initial-condition'],
        [-work,'Use final energy minus initial energy. A speed decrease calls for negative net work.','energy']],
      'Find the kinetic energy at each gate in the same reference frame.',
      'Net work equals the change in kinetic energy including the nonzero entry value.',
      'The pallet enters with '+m*v*v/2+' J and leaves with '+m*u*u/2+' J. The change is '+work+' J, which is the signed sum of all work on it.',
      {label:'Net work',assumptions:'Constant mass and pure translation in the fixed floor frame. Ignore pulley and wheel rotation. Include all forces in the net work.'})
  },
} satisfies Checks
