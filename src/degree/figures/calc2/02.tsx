import {drawing,axis,inside,green,ink,red,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes} from '../Plane'

// Both panels have the same horizontal scale. Only the top panel is a length.
const pickup=(t:number)=>[74+316*t,80-39*Math.cos(2*Math.PI*t)] as const
const clock=(t:number)=>[74+316*t,200-20*Math.cos(4*Math.PI*t)] as const
const driveA=(t:number)=>[62+320*t,207-10*(8+3*Math.cos(2*Math.PI*t)+4*Math.sin(4*Math.PI*t))] as const
const driveB=(t:number)=>[62+320*t,207-10*(8+7*Math.cos(2*Math.PI*t))] as const
export default {
  'example-4':drawing('One turn, two sampling scales',
    'Aligned angle axes show the pickup displacement above and the time spent per unit angle below. The timing law peaks at zero, a half turn and one full turn. The lower axis shows the factor 2π dt/dθ in seconds.',273,<>
      {label(74,20,'x (mm)',ink,'start')}{axes(74,80,30,407,74,126)}
      {guide('M153 38V126M232 38V126M311 38V126M390 38V126 M153 166V240M232 166V240M311 166V240M390 166V240')}
      {ty(74,41,'6')}{ty(74,119,'−6')}
      {path(trace(pickup,0,1),2.25,green)}
      {label(74,154,'2π dt/dθ (s)',inside,'start')}
      {axes(74,240,167,407)}
      {ty(74,180,'1.5')}{ty(74,220,'0.5')}
      {path(trace(clock,0,1),2.2,inside)}
      {tx(74,240,'0')}{tx(153,240,'π/2')}{tx(232,240,'π')}{tx(311,240,'3π/2')}{tx(390,240,'2π')}
      {label(46,260,'θ')}
    </>),
  assignment:drawing('Torque at a common shaft angle',
    'Torque in newton meters over one revolution. Drive A is the solid two-frequency trace. Drive B is the dashed single-frequency trace. Both use the same axes.',249,<>
      {axes(62,207,23,405)}
      {guide('M62 57H382 M62 107H382 M62 157H382')}
      {ty(62,57,'15')}{ty(62,107,'10')}{ty(62,157,'5')}
      {path(trace(driveA,0,1),2.3,green)}
      {path(trace(driveB,0,1),2.1,red,'none','7 5')}
      {tx(62,207,'0')}{tx(142,207,'π/2')}{tx(222,207,'π')}{tx(302,207,'3π/2')}{tx(382,207,'2π')}
      {label(63,17,'T (N·m)',ink,'start')}
      {path('M224 15h32',2.5,green)}{label(270,20,'A',green)}
      {path('M303 15h32',2.1,red,'none','7 5')}{label(350,20,'B',red)}
      {label(29,228,'θ')}
    </>)
} satisfies Figures
