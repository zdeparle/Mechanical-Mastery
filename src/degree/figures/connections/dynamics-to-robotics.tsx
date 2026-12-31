import {drawing,arrow,circle,hatch,hub,label,path,rect,gray,ink,inside,motion,paper,wash,type PairDrawings} from '../Ink'

const rail=(x:number)=><>
  {hatch(29,202,363,17,9)}
  {rect(x-42,156,84,46,wash,ink,3)}
  {label(x,243,'Slide')}
</>
const link=(x:number,y:number,u:number,v:number)=><>
  <g transform={'translate('+x+' '+y+') rotate('+(180*Math.atan2(v-y,u-x)/Math.PI)+')'}>
    {rect(0,-8,Math.hypot(u-x,v-y),16,wash)}
  </g>
  {hub(x,y,17)}{circle(u,v,12,paper)}{circle(u,v,5,inside,inside)}
</>
const frame=<>
  {arrow(41,173,84,173,gray,true,1.5)}{arrow(41,173,41,130,gray,true,1.5)}
  {label(91,190,'x')}{label(40,120,'y')}
</>

export default {
  a:drawing("Moving pivot and nozzle",
    "The nozzle is at (0.18, 0.24) m from the pivot on the slide. The slide moves rightward at +0.20 m/s. The rotary joint turns counterclockwise at +2.0 rad/s.",251,<>
    {rail(157)}
    {link(157,169,247,49)}
    {label(279,24,'(0.18, 0.24) m')}
    {label(274,54,'Nozzle',ink,'start')}
    {path('M210 113L271 127',1,gray)}
    {label(282,132,'0.30 m',ink,'start')}
    {path('M179 119A55 55 0 0 0 106 148',1.8,motion,'none','6 4')}
    {path('M105 137L106 148L114 141',1.7,motion)}
    {label(102,94,'+2.0 rad/s',motion)}
    {arrow(207,184,273,184,motion,true)}
    {label(336,189,'+0.20 m/s',motion)}
    {frame}
  </>),
  b:drawing("Requested motion at the upright pose",
    "The vertical arm reaches from the slide to the nozzle. The arrow at the tip shows the prescribed horizontal motion. The two actuator limits are given as magnitudes.",251,<>
    {rail(180)}
    {link(180,169,180,19)}
    {arrow(196,19,331,19,motion,true)}
    {label(284,47,'(+0.30, 0) m/s',motion)}
    {label(151,25,'Nozzle',ink,'end')}
    {label(157,81,'0.30 m',ink,'end')}
    {label(319,109,'Rate limits')}
    {label(319,135,'Joint 0.80 rad/s')}
    {label(319,161,'Slide 0.10 m/s')}
    {frame}
  </>)
} satisfies PairDrawings
