import {circle,drawing,gray,hatch,ink,label,paper,path,rect,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
const resistor=path('M0 0h9l7 -11 14 22 14 -22 14 22 14 -22 14 22 7 -11h9',1.9)
export default {
  a:drawing('Speed pickup with the instrument connected',
    'The pickup generates 0.100 V per rad/s. Its series resistance is 1.00 kΩ. The instrument input also has 1.00 kΩ across its terminals. The available settings at those terminals are 1.30 V and 1.50 V.',
    252,<>
      {path('M60 85V55H112 M214 55H308 M252 55V69 M252 171V185 M60 155V185H308',1.8)}
      <g transform="translate(112 55)">{resistor}</g>
      <g transform="translate(252 69) rotate(90)">{resistor}</g>
      {circle(60,120,35,paper)}
      {path('M52 104H68 M60 96V112 M52 137H68',2)}
      {circle(252,55,3,ink)}
      {circle(252,185,3,ink)}
      {circle(308,55,4,paper,red)}
      {circle(308,185,4,paper,red)}
      {note(163,28,'1.00 kΩ')}
      {note(169,127,'1.00 kΩ')}
      {note(351,62,'+')}
      {note(351,111,'1.30 V',red)}
      {note(351,146,'1.50 V',red)}
      {note(351,192,'−')}
      {note(128,230,'0.100 V per rad/s')}
      {note(351,230,'input')}
    </>),
  b:drawing('Press at release with the spacer installed',
    'The piston separates a sealed 0.240 L pocket at 100 kPa absolute from the atmosphere at 100 kPa. The rod projects into the open side. Rod area is neglected.',
    273,<>
      {note(137,30,'air pocket')}
      {note(339,30,'outside')}
      {rect(42,80,192,120,wash,'none')}
      {hatch(21,59,21,162)}
      {hatch(42,59,322,21)}
      {hatch(42,200,322,21)}
      {rect(234,80,24,120,paper)}
      {path('M240 80V200 M252 80V200',1,gray)}
      {path('M258 132H400 M258 148H400',1.8)}
      {path('M394 132l-7 5 14 6 -7 5',1.3,gray)}
      {note(138,123,'100 kPa')}
      {note(138,167,'0.240 L',red)}
      {note(337,115,'100 kPa')}
      {path('M246 222V246H265',1.2)}
      {note(321,253,'piston')}
    </>),
} satisfies PairDrawings
