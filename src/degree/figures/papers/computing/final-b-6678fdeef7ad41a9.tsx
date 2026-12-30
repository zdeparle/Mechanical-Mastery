import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, arrow, support, hub, type Drawing} from '../../Ink'

const turn=(x:number,y:number,cw=true,color=red)=><g transform={`translate(`+x+` `+y+`) scale(`+(cw?1:-1)+` 1)`}>{path('M-16 0A16 16 0 1 1 0 16',1.8,color)}{path('M0 16L9 12V20Z',1.45,color,color)}</g>
const chart=(x:number,y:number,xLabel:string,yLabel:string)=><g>{arrow(x,y,393,y,gray,true,1.35)}{arrow(x,y,x,17,gray,true,1.35)}{label(x+13,25,yLabel,gray,'start')}{label(386,y+30,xLabel,gray,'end')}</g>
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const tick=(x:number,y:number,t:string)=><g>{path('M'+x+' '+y+'v6',1.15,gray)}{label(x,y+28,t)}</g>
const lineY=(x:number,y:number,n:string,w=354)=><g>{path('M'+x+' '+y+'H'+w,1,gray,'none','4 6')}{label(x-13,y+6,n,ink,'end')}</g>

export default {
  3:drawing("Rotary stage during acceleration",
    "The stage turns in one positive sense as the speed rises linearly from 600 rpm to 1500 rpm over 0.750 s. Friction opposes that sense. The angular acceleration and motor torque are unspecified.", 200, <>
    {arrow(101,151,262,151,gray,true,1.25)}{arrow(101,151,101,15,gray,true,1.25)}
    {path('M101 35H239V151',1,gray,'none','4 5')}{path('M101 104.6L239 35',2.65,inside)}
    {label(49,41,'1500 rpm')}{label(54,110,'600 rpm')}{label(101,175,'0')}{label(239,175,'0.750 s')}
    {hub(342,87,28)}<g transform="translate(342 87) scale(2.1)">{turn(0,0,false,motion)}</g>
    {label(339,27,'Positive',motion)}{label(342,151,'Friction')}{label(342,175,'−2.00 N·m')}
  </>),
  7:drawing("Encoder positions at sample times",
    "Five recorded points appear on linear time and position axes. The five and six millisecond samples remain separate. No secant velocities or midpoint timestamps are shown.", 216, <>
    {chart(60,167,'ms','mm')}
    {[6,12,18].map(k=><g key={k}>{lineY(60,167-6.2*k,String(k),340)}</g>)}
    {[[0,0],[2,6],[5,15],[6,11],[10,21]].map(([t,x])=><g key={t}>{reading(60+28*t,167-6.2*x)}{tick(60+28*t,167,String(t))}</g>)}
    {label(314,32,'21',inside)}
  </>),
  10:drawing("Electrical input record",
    "A straight segment joins each pair of successive electrical power readings. The record spans five seconds, with the middle measurement at two seconds. Mechanical energy and storage are separate measurements.", 222, <>
    {chart(66,171,'s','W')}
    {[100,140,180].map(k=><g key={k}>{lineY(66,171-.72*k,String(k),339)}</g>)}
    {path('M66 99L174 41.4L336 70.2',2.4,inside)}
    {[[0,100],[2,180],[5,140]].map(([t,p])=><g key={t}>{reading(66+54*t,171-.72*p)}{tick(66+54*t,171,String(t))}</g>)}
  </>),
  13:drawing("Two losses upstream of a sensor",
    "Power enters the first stage, then the second. Their respective losses are 10% and 20%. A sensor needs 540 W after both losses. No intermediate power is specified.", 140, <>
    {rect(82,47,79,62,wash,ink,5)}{rect(206,47,79,62,wash,ink,5)}
    {arrow(19,78,82,78,inside,true)}{arrow(161,78,206,78,inside,true)}{arrow(285,78,394,78,inside,true)}
    {label(47,54,'Input')}{label(121,72,'Loss')}{label(121,95,'10%')}{label(246,72,'Loss')}{label(246,95,'20%')}{label(344,56,'Sensor')}{label(344,108,'540 W')}
  </>),
  14:drawing("Rigid platform load case",
    "A and B are at −0.200 and +0.600 m. A downward 500 N load acts at +0.100 m. The independent 30.0 N·m couple is clockwise. Support reactions are omitted.", 235, <>
    {rect(38,100,342,18,wash)}{support(61,118)}{support(357,118,true)}
    {arrow(172,37,172,99)}{label(172,24,'500 N',red)}
    {turn(302,66,true)}{label(303,31,'30.0 N·m',red)}
    {path('M135 84V186 M61 154V186 M172 118V186 M357 154V186 M37 178H389',1.1,gray)}
    {label(61,84,'A')}{label(357,84,'B')}
    {label(55,207,'−0.200')}{label(126,207,'0')}{label(186,207,'0.100')}{label(354,207,'+0.600')}{label(265,207,'x in m',gray)}
  </>),
  16:drawing("Loading path in recorded order",
    "Force in newtons is plotted against position in millimeters. Positions go from 0 to 20 to 50 and back to 10 mm. Small arrows follow the record, including the final reversal.", 291, <>
    {chart(60,238,'mm','N')}
    {[10,30,50].map(k=><g key={k}>{lineY(60,238-4*k,String(k),340)}</g>)}
    {path('M60 198L164 118L320 38',2.35,inside)}{path('M320 38L112 158',2.2,motion,'none','6 4')}
    {arrow(72,188.77,92,173.385,inside,true,1.45)}
    {label(318,162,'Out',inside)}{arrow(219,166,265,142,inside,true,1.5)}{arrow(265,192,219,217,motion,true,1.5)}{label(318,210,'Return',motion)}
    {[[0,10],[20,30],[50,50],[10,20]].map(([x,f])=><g key={x}>{reading(60+5.2*x,238-4*f)}{tick(60+5.2*x,238,String(x))}</g>)}
    {label(129,179,'20 N',motion)}
  </>),
  17:drawing("Feed force lookup rows",
    "Tabulated force in newtons is plotted against guide speed in meters per second. Markers denote only the five supplied rows. No interpolated force or speed is marked.", 230, <>
    {chart(59,177,'m/s','N')}
    {[10,20,30].map(k=><g key={k}>{lineY(59,177-4.4*k,String(k),333)}</g>)}
    {[[0,10],[2,18],[5,30],[9,22],[12,28]].map(([s,f])=><g key={s}>{reading(59+22*s,177-4.4*f)}{tick(59+22*s,177,String(s))}{s>5&&label(59+22*s,161-4.4*f,String(f),inside)}</g>)}
  </>),
  18:drawing("Four recorded sensor rows",
    "One point appears at time zero, two points appear at 0.10 seconds and one appears at 0.20 seconds. They show the original force readings. No line or replacement reading has been added.", 214, <>
    {chart(65,168,'s','N')}
    {[10,20,30,40].map(k=><g key={k}>{lineY(65,168-3.2*k,String(k),334)}</g>)}
    {[[0,10],[1,16],[1,40],[2,18]].map(([t,f])=><g key={f}>{reading(65+131*t,168-3.2*f)}</g>)}
    {['0.00','0.10','0.20'].map((t,i)=><g key={t}>{tick(65+131*i,168,t)}</g>)}
    {label(221,110,'16',inside)}{label(346,97,'18',inside)}
  </>),
  20:drawing("Calibration and check rows",
    "Training uses three solid dots. The two independent check observations use hollow diamonds, one at 2 mm and one at 4 mm. Neither is used to determine the calibration slope.", 259, <>
    {chart(62,186,'mm','N')}
    {[1,3,5,7].map(k=><g key={k}>{lineY(62,186-21*k,String(k),341)}</g>)}
    {[0,1,2,3,4].map(x=><g key={x}>{tick(62+67*x,186,String(x))}</g>)}
    {reading(129,123)}{reading(196,123)}{reading(263,60)}{reading(196,81,false)}{reading(330,39,false)}
    {reading(103,236)}{label(164,242,'Training',inside)}{reading(248,236,false)}{label(296,242,'Check',red)}
  </>),
} satisfies Record<number,Drawing>
