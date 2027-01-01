import {circle,drawing,axis,green,ink,wash,gray,red,rect,arrow,span,label,hatch,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes} from '../Plane'

// kL and the force scale are both 60 N. The two abscissas are different.
const force=(s:number)=>60*s*Math.exp(-s)
const stroke=(s:number)=>[54+155*s,193-6*force(s)] as const
const pulse=(s:number)=>[54+104*s,192-6*force(s)] as const
const pressure=(u:number)=>[62+314*u,158-119*Math.cos(Math.PI*u/2)] as const
// Illustrative envelope with q = 0.42. Both branches share the time axis.
const envelope=(s:number)=>84*Math.pow(.42,s)
const cycle=(s:number)=>[60+310*s,118-envelope(s)*Math.cos(2*Math.PI*s)] as const

export const model={edition:'a21e5014f59b', ...drawing('One cycle of carriage velocity',
  'Velocity V begins at v above zero. A cosine oscillation lies between the two dashed decaying envelopes. At time T the upper envelope and velocity meet at qv. Vertical scale illustrates one choice of q.',230,<>
  {axes(60,118,12,401,32,217)}
  {label(36,23,'V')}{label(400,143,'t')}
  {[1,-1].map(s=><g key={s}>{guide(trace(t=>[60+310*t,118+s*envelope(t)],0,1))}</g>)}
  {guide('M370 82.72V153.28')}{path(trace(cycle,0,1),2.5,red)}
  {circle(60,34,3.5,ink)}{circle(370,82.72,3.5,ink)}
  {label(43,43,'v')}{label(368,67,'qv',red)}{label(41,139,'0')}
  {tx(370,118,'T')}{label(205,217,'envelope',gray)}{path('M160 211H136L121 189',1,gray)}
</>)}

export default {
  'example-1':drawing('Force along the stroke',
    'The horizontal axis runs from 0 to 100 mm. The force starts at zero, peaks near 22 N at 50 mm, then declines. The area below the force curve over this stroke is tinted.',239,<>
      {path(trace(stroke,0,2)+'V193H54Z',.5,gray,wash)}
      {axes(54,193,14,397)}
      {ty(54,133,'10')}{ty(54,73,'20')}{tx(54,193,'0')}{tx(209,193,'50')}{tx(364,193,'100')}
      {guide('M209 193V61 M54 73H209')}
      {path(trace(stroke,0,2),2.45,green)}
      {label(66,24,'F (N)',ink,'start')}{label(284,231,'x (mm)')}
      {label(249,153,'Work',green)}
    </>),
  'problem-3':drawing('The impulse window',
    'A rightward force is plotted against time. Two vertical guides enclose only the interval from 0.20 to 0.40 seconds. The force continues beyond that interval.',244,<>
      {path(trace(pulse,1,2)+'V192H158Z',.6,gray,wash)}
      {axes(54,192,14,400)}
      {ty(54,132,'10')}{ty(54,72,'20')}{tx(54,192,'0')}{tx(158,192,'0.20')}{tx(262,192,'0.40')}{tx(366,192,'0.60')}
      {guide('M158 192V42M262 192V42')}{span(158,262,32,40,'Δt')}
      {path(trace(pulse,0,3),2.5,green)}
      {label(64,26,'F (N)',ink,'start')}{label(210,236,'Time (s)')}
    </>),
  assignment:drawing('Pressure strip on the test arm',
    'A horizontal arm, fixed at the left, extends 0.80 m to the right. Downward loading starts at 150 N/m at the clamp and falls as a cosine to zero at the tip.',239,<>
      {hatch(36,120,19,84)}{rect(55,158,321,15)}
      {path(trace(pressure,0,1),1.85,red)}
      {Array.from({length:9},(_,i)=>{const [x,y]=pressure(i/9);return <g key={i}>{arrow(x,y,x,156,red,false,1.6)}</g>})}
      {label(55,24,'150 N/m',red,'start')}{label(255,57,'q(x)',red)}
      {path('M255 62l19 34',1,gray)}
      {arrow(92,190,158,190,ink,true,1.4)}{label(172,195,'x')}
      {span(55,376,225,183,'0.80 m')}
    </>)
} satisfies Figures
