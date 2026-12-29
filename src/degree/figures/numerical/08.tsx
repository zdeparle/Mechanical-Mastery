import {drawing, ink, paper, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("A velocity estimate at the first sample",
    "A smooth motion is observed at 0, 0.1 and 0.2 s. The corresponding positions are 2.00, 2.21 and 2.44 mm. The first station marks where the derivative is requested. The vertical axis is offset from zero.", 241, <>
    <g transform="translate(0 29)">
    {path('M82 -12V166H387',1.4,gray)}
    {label(131,-5,'mm',gray)}
    {[2,2.21,2.44].map((x,i)=><g key={i}>
     {path('M82 '+(740-300*x)+'H'+(82+141*i)+'V166',1,gray,'none','5 5')}
     {circle(82+141*i,740-300*x,4.3,i===0?red:ink,i===0?red:ink)}
     {label(67,745-300*x,x.toFixed(2),ink,'end')}
     {label(82+141*i,191,i?(.1*i).toFixed(1)+' s':'0',i?ink:red)}
    </g>)}
    {path('M91 137L107 121',1,gray)}
    {label(145,108,'Slope?',red)}
    </g>
  </>),
  'assignment': drawing("Which readings share a center?",
    "Three pairs of position samples flank the same instant. Their half-spacings are 0.100, 0.050 and 0.025 s. The left marker of each pair is the earlier reading and the right marker is the later reading. Only time is plotted.", 221, <>
    {path('M210 42V185',1.2,gray,'none','6 4')}
    {label(210,24,'Center')}
    {[.1,.05,.025].map((dt,i)=><g key={dt} transform={'translate(210 '+(63+53*i)+')'}>
     {path('M'+(-1580*dt)+' 0H'+(1580*dt),1.6)}
     {circle(-1580*dt,0,4.2,ink,ink)}
     {circle(1580*dt,0,4.2,paper,red,2)}
     {label(-1580*dt,-13,'−'+dt.toFixed(3))}
     {label(1580*dt,-13,'+'+dt.toFixed(3),red)}
    </g>)}
    {label(210,209,'Time in seconds',gray)}
  </>),
} satisfies Figures
