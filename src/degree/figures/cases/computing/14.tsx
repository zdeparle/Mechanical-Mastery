import {drawing,arrow,circle,label,path,gray,ink,inside,paper,type Drawing} from '../../Ink'

export default {
  main:drawing("Power samples at the buffer",
    "Signed input power in watts against time in seconds. Straight segments connect the five supplied readings in chronological order. Only the supplied samples are marked.",248,<>
    {arrow(53,218,53,18,ink,true,1.4)}
    {arrow(53,128,396,128,ink,true,1.4)}
    {label(62,21,'Power (W)',ink,'start')}
    {label(40,133,'0',ink,'end')}
    {label(384,115,'t (s)')}
    {path('M53 109 L105 33 L209 185 L261 71 L365 204',2.5,inside)}
    {[0,1,3,4,6].map((t,i)=>{
     const x=53+52*t,p=[20,100,-60,60,-80][i],y=128-.95*p
     return <g key={i}>
      {path(`M${x} ${y+7} V215`,1,gray,'none','3 5')}
      {circle(x,y,4.5,paper,inside,2.2)}
      {label(x,236,String(t))}
     </g>
    })}
    {label(42,105,'20',inside,'end')}
    {label(119,47,'100',inside,'start')}
    {label(194,205,'−60',inside,'end')}
    {label(261,56,'60',inside)}
    {label(351,210,'−80',inside,'end')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
