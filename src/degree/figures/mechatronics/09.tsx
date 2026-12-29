import {drawing,axis,circle,label,path,rect,gray,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Steady torque in both directions",
    "At speeds −30, −10, +10 and +30 radians per second the four steady torque readings are −0.08, −0.04, +0.08 and +0.12 newton metres. The plot leaves the zero-speed intercepts and fit unspecified.",264,<>
    {path('M210 25V220 M34 141H390',1.45,gray)}
    {label(41,25,'N·m',gray)}
    {[-30,-10,10,30].map((s,i)=>{
     const t=[-.08,-.04,.08,.12][i],x=210+s*4.8,y=141-800*t
     return <g key={i}>
      {path(`M210 ${y}H${x}V141`,1,gray,'none','4 4')}
      {circle(x,y,4.5,inside,inside)}
      {label(x,y+(s>0?-11:22),['−0.08','−0.04','+0.08','+0.12'][i],inside)}
      {label(x,s>0?163:132,String(s).replace('-','−'))}
     </g>
    })}
    {label(196,134,'0',gray)}
    {label(214,249,'Angular speed, rad/s',gray)}
  </>),
  'example-3':drawing("Coast tests with added shaft inertia",
    "The bare spindle and the two rigidly attached inertias are compared at one positive speed with zero drive torque. Accelerations are −30, −18 and −9 rad/s². Disk dimensions are schematic.",263,<>
    {label(68,23,'Spindle',gray)}{label(209,23,'kg·m² added',gray)}
    {label(355,23,'rad/s²',gray)}
    {[67,132,197].map((y,i)=><g key={i}>
     {axis(16,y,134,y)}
     {rect(24,y-19,46,38)}
     {rect(70,y-6,55,12,paper)}
     {i!==0&&rect(91,y-27,i===1?10:26,54,wash)}
     {label(209,y+5,['Bare','0.00400','0.0120'][i])}
     {label(355,y+5,['−30','−18','−9'][i],inside)}
    </g>)}
    {label(214,250,'Matched speed · disks schematic',gray,'middle',14)}
  </>),
} satisfies Figures
