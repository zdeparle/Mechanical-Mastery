import {drawing,arrow,axis,circle,label,path,rect,gray,ink,inside,paper,red,wash,type PairDrawings} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default {
  a:drawing("Pressure stations in plan",
    "The leading edge is on the left. The span runs vertically and the chord horizontally. Each labeled jump in pascals is paired with its fractional chord station on a common spanwise section.",270,<>
    {dim(111,251,30,48,'0.400 m')}
    {path('M111 47H251V113 M251 142V162 M251 191V257H111',1.5)}
    {path('M111 47V113 M111 142V162 M111 191V257',3)}
    {path('M258 47H295 M258 257H295 M288 47V257',1,gray)}
    {path('M288 47L285 56H291Z M288 257L285 248H291Z',1,gray,gray)}
    <g transform="translate(314 152) rotate(-90)">{label(0,0,'Span 0.600 m')}</g>
    {arrow(137,78,225,78,gray,true,1.3)}
    {label(180,104,'Aft')}
    {label(76,133,'ξ')}{label(111,133,'0')}{label(181,133,'0.5')}{label(251,133,'1')}
    {axis(111,153,251,153)}
    {circle(111,153,4,paper,inside,2)}{circle(181,153,4,paper,inside,2)}{circle(251,153,4,paper,inside,2)}
    {label(58,180,'Pa',inside)}{label(111,180,'+36',inside)}{label(181,180,'+84',inside)}{label(251,180,'−12',inside)}
    {label(94,230,'Leading',ink,'end')}{label(94,255,'edge',ink,'end')}
  </>),
  b:drawing("Hinge and taps in the static run",
    "In section, the leading edge is at the left. An arrow around the quarter-chord hinge shows the applied nose-up actuator torque. The middle tap is unavailable. The remaining readings are pressure jumps.",224,<>
    {rect(50,113,320,10,wash)}
    {path('M50 113V123',3)}
    {circle(130,118,10,paper,ink,2)}{circle(130,118,3,ink)}
    {label(130,26,'+1.040 N·m',red)}
    {path('M79 103A53.16 53.16 0 0 1 181 103',2,red)}
    {path('M181 103L173 95L181 91Z',1.4,red,red)}
    {label(130,54,'Nose up',red)}
    {circle(50,118,4,paper,inside,2)}{circle(210,118,4,paper,inside,2)}{circle(370,118,4,paper,inside,2)}
    {path('M50 108V84 M210 108V84 M370 108V84',1,inside)}
    {label(48,74,'+100 Pa',inside)}{label(230,74,'Failed',inside)}{label(370,74,'−30 Pa',inside)}
    {label(50,153,'Leading')}{label(370,153,'Trailing')}
    {path('M130 133V175 M210 133V175',1,gray)}
    {label(130,198,'ξ = 0.25')}{label(231,198,'ξ = 0.50')}
  </>)
} satisfies PairDrawings
