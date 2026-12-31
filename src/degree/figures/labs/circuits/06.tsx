import {drawing,ink,paper,inside,path,circle,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>
  {path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.8)}
</g>

export default drawing('Drive and sensing terminals',
  'A square wave source connects through R to the top plate of C. The sensing terminals are across the capacitor and draw no current. The source starts high. No capacitor waveform is shown.',220,<>
    {path('M84 91 V50 H146 M202 50 H342 M84 149 V184 H342 M244 50 V111 M244 125 V184',1.8)}
    {resistor(174,50)}
    {circle(84,120,29,paper,ink,1.8)}
    {path('M65 130 h9 v-20 h18 v20 h10',1.8)}
    {path('M222 111 H266 M222 125 H266',2.5)}
    {[50,184].map(y=><g key={y}>{circle(244,y,3.5,ink)}{circle(347,y,5,paper,inside,1.9)}</g>)}
    {label(175,30,'R',ink,'middle',18)}
    {label(201,124,'C',ink,'middle',18)}
    {label(73,79,'+',ink,'end',17)}
    {label(73,172,'−',ink,'end',17)}
    {label(119,207,'square wave',ink,'middle',17)}
    {label(347,84,'+',inside,'middle',18)}{label(347,164,'−',inside,'middle',18)}
    {label(347,112,'sensing',inside,'middle',17)}
    {label(347,134,'input',inside,'middle',17)}
  </>)
