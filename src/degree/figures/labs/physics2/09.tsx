import {drawing,ink,gray,paper,wash,red,path,circle,label,arrow} from '../../Ink'
import {section,tip} from '../../LabLines'

// A few continuous turns show the winding direction. The inner lead
// crosses over the turns on its way to the recorder.
const winding=Array.from({length:391},(_,i)=>{
  const u=i/390,r=75-16*u,a=(-20-1830*u)*Math.PI/180
  return (i?'L':'M')+(106+r*Math.cos(a)).toFixed(2)+' '+(112+r*Math.sin(a)).toFixed(2)
}).join('')

export default drawing("The winding and the motion cycle",
  "The positive winding direction is counterclockwise as seen here. Its positive normal points toward the reader. A few turns represent the 80-turn coil. The coil moves out, rests from 4 to 6 ms and returns to the starting pose.",270,<>
    {path(winding,1.15)}
    {path('M176.48 86.35 H278',1.65)}
    {path('M143.92 66.8 L171 35 H302 V59',5,paper)}
    {path('M143.92 66.8 L171 35 H302 V59',1.65)}
    {path('M151 116 A45 45 0 1 0 102 157',2.1,red)}
    {tip(102,157,5)}
    {circle(106,106,12,paper,ink,1.7)}
    {circle(106,106,3.5,ink,ink)}
    {label(106,23,'80 turns',ink,'middle',18)}
    {label(106,140,'normal',ink)}
    {circle(302,83,24,wash,ink,1.9)}
    {circle(302,83,20,paper,gray,.8)}
    {label(302,89,'V',ink,'middle',20)}
    {label(317,52,'+',ink,'middle',18)}
    {label(260,79,'−',ink,'middle',18)}
    {label(302,133,'offset b',gray)}
    {arrow(30,222,388,222,ink,true,1.55)}
    {section([[174,214],[246,214],[246,230],[174,230]],6)}
    {label(388,249,'time',gray,'end',16)}
    {label(90,210,'out',ink)}
    {label(210,201,'rest',ink)}
    {label(327,210,'return',ink)}
    {label(174,254,'4 ms')}
    {label(246,254,'6 ms')}
  </>)
