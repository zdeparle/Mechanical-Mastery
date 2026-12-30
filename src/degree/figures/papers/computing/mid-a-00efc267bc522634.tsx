import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const chart=(x:number,y:number,xLabel:string,yLabel:string)=><g>{arrow(x,y,393,y,gray,true,1.35)}{arrow(x,y,x,17,gray,true,1.35)}{label(x+13,25,yLabel,gray,'start')}{label(386,y+30,xLabel,gray,'end')}</g>
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const tick=(x:number,y:number,t:string)=><g>{path('M'+x+' '+y+'v6',1.15,gray)}{label(x,y+28,t)}</g>
const lineY=(x:number,y:number,n:string,w=354)=><g>{path('M'+x+' '+y+'H'+w,1,gray,'none','4 6')}{label(x-13,y+6,n,ink,'end')}</g>

export default {
  1:drawing("One finished shim",
    "The plan measures 40 mm by 30 mm. The side view below is aligned with the plan and shows the 1.50 mm thickness. Both views share one scale.", 281, <>
    {rect(107,58,200,150,wash,ink,1)}{span(107,307,35,56,'40 mm')}{height(360,58,208,310,'30 mm')}
    {rect(107,242,200,7.5,wash)}{path('M107 213V236 M307 213V236',1,gray,'none','4 4')}
    {label(206,139,'Plan')}{label(66,251,'Edge')}{label(360,251,'1.50 mm')}{path('M307 246H319',1.2)}
  </>),
  2:drawing("Position log before selection",
    "All seven observations appear on a linear time axis in milliseconds and a position axis in millimeters. The dots are measurements only. No interval has been selected.", 231, <>
    {chart(65,178,'ms','mm')}
    {[4,8,12].map(k=><g key={k}>{lineY(65,178-11*k,String(k),345)}</g>)}
    {[[0,12],[10,7],[25,3],[40,9],[60,5],[90,2],[100,8]].map(([t,x])=><g key={t}>{reading(65+2.8*t,178-11*x)}</g>)}
    {[0,25,50,75,100].map(t=><g key={t}>{tick(65+2.8*t,178,String(t))}</g>)}
  </>),
  6:drawing("Encoder calibration pairs",
    "The four rows are plotted with travel in millimeters along the horizontal axis and voltage in volts along the vertical. There is no marker at the requested voltage.", 226, <>
    {chart(58,175,'mm','V')}
    {[1,2,3,4,5].map(k=><g key={k}>{lineY(58,175-26*k,String(k),340)}</g>)}
    {[[0,.20],[4,1.40],[9,2.90],[15,5.30]].map(([x,v])=><g key={x}>{reading(58+18.8*x,175-26*v)}{tick(58+18.8*x,175,String(x))}</g>)}
  </>),
  7:drawing("Signed motor power record",
    "The interval widths represent 100, 200, 50 and 150 ms in order. The second interval is unmeasured. Its shaded band runs from −30 W to +80 W. The narrow third interval has negative power.", 263, <>
    {rect(123,47,132,143,wash,inside)}
    {arrow(57,151,398,151,gray,true,1.3)}{arrow(57,200,57,14,gray,true,1.3)}
    {path('M57 99H123 M255 177H288 M288 73H387',3,inside)}{path('M57 47H123 M57 190H123 M288 73V203 M387 73V203 M123 190V203 M255 190V203',1,gray,'none','4 5')}
    {label(32,53,'+80')}{label(32,195,'−30')}{label(30,25,'W',gray)}{label(92,84,'40')}{label(189,100,'Missing')}{label(335,55,'60')}{label(272,164,'−20')}
    {label(90,224,'100')}{label(189,224,'200')}{label(272,224,'50')}{label(338,224,'150')}{label(209,248,'Interval length in ms',gray)}
  </>),
  9:drawing("Permission on true difference",
    "The true difference A minus B must be above 10 µm and may equal 30 µm. The open left and filled right endpoints apply to the true quantity, before considering reading errors.", 132, <>
    {arrow(28,61,393,61,gray,true,1.2)}{path('M93 61H318',4,inside)}
    {circle(93,61,6,paper,inside,2)}{circle(318,61,6,inside,inside)}
    {label(93,95,'10 μm')}{label(318,95,'30 μm')}{label(206,35,'True A − B',inside)}
  </>),
  11:drawing("Pump power ports",
    "Electrical power enters a pump. The delivered hydraulic flow is 18.0 L/min across a pressure rise of 240 kPa. Efficiency is 0.750. Arrows show physical power directions.", 172, <>
    {rect(155,54,107,78,wash,ink,7)}{label(209,100,'Pump')}
    {arrow(24,93,155,93,inside,true)}{arrow(262,93,397,93,inside,true)}
    {label(86,63,'Electrical')}{label(86,121,'Input ?')}{label(333,63,'Hydraulic')}
    {label(333,122,'18.0 L/min')}{label(333,146,'Δp 240 kPa')}{label(210,28,'Efficiency 0.750')}
  </>),
  12:drawing("Flow stations for the lookup",
    "The two recorded rows are at 2 and 6 L/min. The query lies at 3 L/min. Horizontal distances represent exact flow differences. Pressure is omitted.", 141, <>
    {arrow(30,70,390,70,gray,true,1.3)}
    {reading(65,70)}{reading(133,70,false)}{reading(337,70)}
    {label(65,48,'Row')}{label(133,48,'Query',red)}{label(337,48,'Row')}
    {label(65,103,'2')}{label(133,103,'3')}{label(337,103,'6')}{label(211,125,'Flow in L/min',gray)}
  </>),
} satisfies Record<number,Drawing>
