import {wash,red,gray,rect,hatch,coil,drawing,green,paper,motion,ink,circle,arrow,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes} from '../Plane'

const profile=(s:number)=>[64+312*s,205-128*(1-s)*(1+2*s)] as const
export const model={edition:'6c9374a2176c', ...drawing('Two scales on the heater record',
  'Aligned rulers show time t and scaled time x. Start is zero on both. One interval T on the first equals one unit on the second. The heater and meter at top mark power P and accumulated energy E.',208,<>
  {hatch(39,70,122,8)}{rect(39,18,122,52,wash,ink,3)}
  {coil(55,50,145,7,8,red)}
  {label(100,34,'heater P')}
  {arrow(175,44,240,44,ink,true,1.6)}
  {rect(255,18,125,59,wash,ink,4)}{rect(265,27,105,40,paper,gray,2)}
  {label(317,53,'meter E')}
  {arrow(49,110,396,110,ink,true,1.25)}{arrow(49,167,396,167,ink,true,1.25)}
  {label(27,114,'t')}{label(27,171,'x')}
  {[0,1,2,3].map(i=><g key={i}>
    {guide('M'+(53+i*100)+' 105V172')}
    {tx(53+i*100,110,['0','T','2T','3T'][i])}
    {tx(53+i*100,167,String(i))}
  </g>)}
</>)}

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
