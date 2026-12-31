import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,arrow,span,hatch,coil} from '../../Ink'

export default drawing("Force and position at a sample",
  "An undamped spring with stiffness 500 N/m connects a two-kilogram mass to a fixed wall. The force reference and positive displacement point right. The centered sample j has one neighbor on either side, each 0.020 s away.",245,<>
    {hatch(21,22,19,112,6)}
    {path('M40 126 H392 M40 133 H392',1.5)}
    {Array.from({length:33},(_,i)=><g key={i}>{path('M'+(48+i*10.5)+' 134l-7 7',.85,gray)}</g>)}
    {coil(40,85,191,6,14)}
    {label(115,54,'500 N/m',ink,'middle',17)}
    {rect(191,45,92,81,wash,ink,2)}
    {path('M196 51 H278 M196 120 H278 M277 56 V115',1,gray)}
    {label(237,92,'2 kg',ink,'middle',19)}
    {arrow(283,85,390,85,red,false,2.15)}
    {label(337,73,'Fⱼ',red,'middle',19)}
    {arrow(199,25,272,25,ink,true,1.45)}
    {label(287,31,'+x',ink,'start',17)}
    {path('M43 176 H377',1.1,gray)}
    {[90,210,330].map((x,i)=><g key={x}>
      {circle(x,176,4,i===1?red:paper,i===1?red:ink)}
      {label(x,203,['j − 1','j','j + 1'][i],i===1?red:ink,'middle',17)}
    </g>)}
    {span(90,210,232,210,'0.020 s')}
    {span(210,330,232,210,'0.020 s')}
  </>)
