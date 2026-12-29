import {drawing,green,paper,motion,ink,circle,arrow,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes} from '../Plane'

const profile=(s:number)=>[64+312*s,205-128*(1-s)*(1+2*s)] as const
export default {
  assignment:drawing('Speed programmed by position',
    'The slide moves to the right. Its dimensionless speed starts at one, rises slightly and falls toward zero as the stroke fraction s approaches one. The end point at s = 1 is excluded.',253,<>
      {axes(64,205,21,405)}
      {guide('M64 77H376M376 50V205')}
      {label(76,31,'v / v₀',ink,'start')}
      {ty(64,77,'1')}{tx(64,205,'0')}{tx(220,205,'0.50')}{tx(376,205,'1')}
      {path(trace(profile,0,1),2.45,green)}
      {circle(376,205,4,paper,green,2)}
      {label(218,246,'Stroke fraction s')}
      {arrow(126,155,258,155,motion)}
      {label(190,144,'Travel',motion)}
    </>)
} satisfies Figures
