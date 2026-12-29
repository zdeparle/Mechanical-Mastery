import {drawing,arrow,circle,label,path,gray,ink,inside,paper,red,type Figures} from '../Ink'
function pole(x:number,y:number){
  return path(`M${x-5} ${y-5}l10 10 M${x-5} ${y+5}l10 -10`,2.3)
}
function frame(x:number,y:number,h:number){
  return <>
    {arrow(17,y,407,y,gray,true,1.35)}
    {arrow(x,h-33,x,16,gray,true,1.35)}
    {label(382,y+24,'Re',gray)}
    {label(x-15,27,'Im',gray,'end')}
  </>
}

export default {
  'example-2':drawing("Vectors to a candidate pole",
    "The real-axis poles lie at −5 and −1. Thin segments connect them to the trial location −3 plus 2i. The conjugate point is marked below the real axis. Neither location is declared feasible.",255,<>
    {frame(321,124,255)}
    {path('M71 124L171 24L271 124',1.3,gray)}
    {path('M171 24V224',1,gray,'none','4 4')}
    {[71,271].map((x,i)=><g key={x}>{pole(x,124)}{label(x,147,i?'−1':'−5')}</g>)}
    {[24,224].map(y=><g key={y}>{circle(171,y,5,paper,inside,2)}</g>)}
    {label(154,28,'−3 + 2i',inside,'end')}
    {label(153,228,'−3 − 2i',inside,'end')}
    {label(332,146,'0')}
  </>),
  'problem-3':drawing("Three poles and a finite zero",
    "The open-loop poles, shown as crosses, are at −6, −4 and 0 per second. An open circle at −2 per second denotes the zero. There are no other finite poles or zeros.",179,<>
    {frame(333,83,179)}
    {[45,141,237,333].map((x,i)=><g key={x}>
     {i===2?circle(x,83,6,paper,inside,2.1):pole(x,83)}
     {label(i===3?x+12:x,107,['−6','−4','−2','0'][i])}
    </g>)}
    {pole(103,153)}{label(119,158,'Pole',ink,'start')}
    {circle(216,153,6,paper,inside,2)}{label(232,158,'Zero',inside,'start')}
  </>),
  'assignment':drawing("A pole pair specified on the s plane",
    "Crosses identify open-loop poles at 0, −2 and −6. An open circle is the zero at −3. The two target diamonds have common real part −2 and imaginary parts plus and minus the square root of eight.",319,<>
    {frame(321,143,306)}
    {path('M231 15.72V270.28',1,gray,'none','4 5')}
    {[51,186,231,321].map((x,i)=><g key={x}>
      {i===1?circle(x,143,6,paper,inside,2):pole(x,143)}
      {label(i===3?x+13:x,166,['−6','−3','−2','0'][i])}
    </g>)}
    {[-1,1].map(i=><g key={i} transform={`translate(231 ${143+i*45*Math.sqrt(8)})`}>
      {path('M0 -6L6 0L0 6L-6 0Z',2,red,paper)}
      {label(-14,5,i<0?'−2 + i√8':'−2 − i√8',red,'end')}
    </g>)}
    {label(210,306,'× pole   ○ zero   ◇ target',gray,'middle',15)}
  </>),
} satisfies Figures
