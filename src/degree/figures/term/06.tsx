import {arrow,circle,coil,drawing,gray,hatch,hub,ink,label,motion,paper,path,rect,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
export default {
  a:drawing('Spring-loaded roller at the first setting',
    'A spring with mean compression 1.000 mm presses the 100.0 °C roller against the sheet. The sheet enters at 20.0 °C and travels to the right.',
    318,<>
      {hatch(154,14,112,18)}
      <g transform="translate(210 32) rotate(90)">{coil(0,0,92,5,16)}</g>
      {path('M210 124V138 M231 75H263',1.6)}
      {note(329,66,'mean')}
      {note(329,103,'1.000 mm')}
      {circle(210,202,72,wash)}
      {circle(210,202,64,paper,gray,1)}
      {rect(201,124,18,78,wash)}
      {hub(210,202,17)}
      {path('M248 172L280 147H301',1.3)}
      {circle(248,172,3,ink)}
      {note(352,175,'100.0 °C',red)}
      {rect(15,274,390,14,wash)}
      {path('M34 274V288 M102 274V288 M170 274V288 M238 274V288 M306 274V288 M374 274V288',1,gray)}
      {note(72,253,'20.0 °C')}
      {arrow(307,245,390,245,motion,true)}
    </>),
  b:drawing('Adjusted head with feedback disconnected',
    'The mean spring compression is 1.500 mm. A spring k and damper c act in parallel between the seat and the head of mass m. The positive direction of x increases compression. The harmonic force acts on the head.',
    341,<>
      {note(210,29,'Mean 1.500 mm')}
      {hatch(98,45,224,18)}
      <g transform="translate(154 63) rotate(90)">{coil(0,0,122,6,16)}</g>
      {path('M266 63V91 M244 157V91H288V157',2)}
      {rect(248,123,36,8)}
      {path('M266 131V185',2)}
      {note(110,131,'k')}
      {note(317,131,'c')}
      {rect(104,185,212,65,wash)}
      {note(210,225,'m')}
      {arrow(58,229,58,156,ink,true,1.6)}
      {note(34,176,'x')}
      {arrow(210,323,210,250)}
      {note(316,307,'F₀ cos(2πft)',red)}
    </>),
} satisfies PairDrawings
