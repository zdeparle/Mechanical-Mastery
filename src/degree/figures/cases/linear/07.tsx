import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,wash,type Drawing} from '../../Ink'

export default {
  main:drawing("Readings on a common datum",
    "Four equally spaced gauge stations report 41, 48, 44 and 62 μm in order. Vertical displacement is positive upward. The horizontal strip locates the stations and does not represent a fitted displacement profile.",215,<>
    {rect(52,133,328,19,wash,inside,0)}
    {arrow(29,130,29,51,ink,true,1.4)}
    {label(28,39,'Up')}
    {[41,48,44,62].map((v,i)=>{
     const x=80+91*i
     return <g key={i}>
      {rect(x-34,25,68,36,wash,ink,4)}
      {label(x,49,v+' μm')}
      {rect(x-9,61,18,29,paper)}
      {path(`M${x} 90 V124`,2.6)}
      {circle(x,128,4.5,paper,ink)}
      {path(`M${x} 153 V163`,1,gray)}
      {label(x,184,'s = '+i,inside)}
     </g>
    })}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
