import {drawing,label,path,span,gray,inside,type Figures} from '../Ink'
function states(y:number,active:number,low:number,unit:string){
 const w=150,h=35
 return <>
  {path(`M89 ${y}H405`,1,gray,'none','4 4')}
  {path(`M95 ${y}v${-h}h${active*w}V${y-h*low}H245V${y-h}h${active*w}V${y-h*low}H395`,2.1,inside)}
  {label(79,y-h+5,'+'+unit,inside,'end',15)}
  {label(79,y+5,'0',gray,'end',15)}
  {low<0&&label(79,y+h+5,'−'+unit,inside,'end',15)}
  {[95,245,395].map(v=><g key={v}>{path(`M${v} ${y-h-6}V${y-h*low+6}`,1,gray,'none','3 5')}</g>)}
 </>
}

export default {
  'example-1':drawing("Two switching conventions at 60% duty",
    "Both bridges begin each cycle at positive 24 V for 60% of the period. One returns to zero, the other to negative 24 V. The waveform spacing shows two complete periods for each. No average is marked.",278,<>
    {label(208,23,'Unipolar, V',gray)}
    {states(87,.6,0,'24')}
    {label(208,135,'Bipolar, V',gray)}
    {states(199,.6,-1,'24')}
    {label(218,264,'Two periods at the same scale',gray,'middle',14)}
  </>),
  'problem-1':drawing("A bipolar voltage over two periods",
    "The positive 24 V plateau lasts 40% of each cycle. The negative 24 V plateau occupies the rest. The dashed center line is zero. Both periods use the same time scale.",179,<>
    {states(73,.4,-1,'24')}
    {span(95,245,144,119,'One cycle')}
    {label(26,25,'V',gray)}
  </>),
  'assignment':drawing("Two switching rates at the same duty",
    "Both command traces span 100 microseconds. The 10 kHz bridge applies 20 V during the first 40% of its period. The 20 kHz bridge repeats twice, each time with 40% at 20 V. The remaining time is at zero.",245,<>
    {path('M95 84V49H215V84H395',2,inside)}
    {label(71,55,'20',inside,'end')}{label(71,89,'0',gray,'end')}
    {label(227,24,'10 kHz',gray)}
    {path('M95 42V92 M395 42V92',1,gray,'none','4 4')}
    {label(227,118,'20 kHz',gray)}
    {states(178,.4,0,'20')}
    {[0,25,50,75,100].map(t=><g key={t}>{label(95+t*3,204,String(t))}</g>)}
    {label(240,231,'Time, μs',gray)}
    {label(29,27,'V',gray)}
  </>),
} satisfies Figures
