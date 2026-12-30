import {drawing, ink, paper, wash, red, gray, inside, path, circle, label, arrow, span, hatch, type Drawing} from '../../Ink'

const chart=(x:number,y:number,xLabel:string,yLabel:string)=><g>{arrow(x,y,393,y,gray,true,1.35)}{arrow(x,y,x,17,gray,true,1.35)}{label(x+13,25,yLabel,gray,'start')}{label(386,y+30,xLabel,gray,'end')}</g>
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const tick=(x:number,y:number,t:string)=><g>{path('M'+x+' '+y+'v6',1.15,gray)}{label(x,y+28,t)}</g>
const lineY=(x:number,y:number,n:string,w=354)=><g>{path('M'+x+' '+y+'H'+w,1,gray,'none','4 6')}{label(x-13,y+6,n,ink,'end')}</g>

export default {
  1:drawing("Pipe and flow data",
    "The axial view shows inside diameter d in millimeters. In side view q is the full-pipe volume flow in liters per minute. The wall is schematic.", 180, <>
    {circle(97,88,66,wash)}{circle(97,88,52)}{span(45,149,88,88,'d in mm')}
    {hatch(217,22,167,14)}{hatch(217,140,167,14)}{arrow(227,88,376,88,inside,true)}
    {label(302,64,'q in L/min',inside)}
  </>),
  6:drawing("Outlet table and check",
    "Four tabulated rows are shown as dots at 1, 3, 7 and 10 L/min. A separate diamond marks the check of 60.0 °C at 4 L/min. There is no fitted or interpolated line.", 255, <>
    {chart(59,174,'L/min','°C')}
    {[40,50,60,70,80].map(k=><g key={k}>{lineY(59,174-3.2*(k-40),String(k),322)}</g>)}
    {[[1,81],[3,66],[7,50],[10,44]].map(([x,v])=><g key={x}>{reading(59+26*x,174-3.2*(v-40))}{tick(59+26*x,174,String(x))}</g>)}
    {reading(163,110,false)}{tick(163,174,'4')}
    {reading(117,232)}{label(157,238,'Rows')}{reading(231,232,false)}{label(278,238,'Check')}
  </>),
  9:drawing("Binary samples in time",
    "The points mark the raw states at six times, with 45 ms the end of the observation. The unequal spacings are shown before applying the hold rule.", 185, <>
    {chart(54,124,'ms','s(t)')}
    {path('M54 45H336',1,gray,'none','3 5')}{label(33,51,'1')}{label(33,129,'0')}
    {[[0,0],[4,1],[15,0],[20,1],[38,1],[45,0]].map(([t,s])=><g key={t}>{reading(54+t*6.25,124-79*s)}{tick(54+t*6.25,124,String(t))}</g>)}
  </>),
  12:drawing("Unknown path between readings",
    "The retained position is 2 mm at 100 ms and 8 mm at 140 ms. The interval between the observations is empty. No interpolation or reversal is imposed.", 192, <>
    {arrow(66,144,391,144,gray,true,1.3)}{arrow(66,144,66,18,gray,true,1.3)}
    {path('M66 119H105V144 M66 44H331V144',1.15,gray,'none','4 5')}
    {reading(105,119)}{reading(331,44)}{label(39,49,'8')}{label(39,124,'2')}{label(39,25,'mm',gray)}{label(105,175,'100 ms')}{label(331,175,'140 ms')}{label(219,90,'Gap',gray)}
  </>),
} satisfies Record<number,Drawing>
