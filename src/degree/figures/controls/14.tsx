import {drawing,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Six positions and five held commands",
    "The upper plot shows six separate position readings and a 1 mm target. In the lower plot the five commands occupy successive intervals. A dashed vertical guide marks index three in both records.",309,<>
    {label(23,22,'Position, mm',ink,'start')}
    {path('M57 29V132H390 M57 177V279 M57 254H390',1.25,gray)}
    {path('M57 52H390',1.4,inside,'none','7 4')}
    {label(38,57,'1',inside)}{label(38,136,'0')}
    {label(266,26,'k = 3',gray)}
    {path('M263 31V277',1.05,gray,'none','3 4')}
    {[0,.7,1.09,1.03,.98,1.01].map((x,i)=><g key={i}>
     {circle(71+64*i,132-80*x,4.2,inside,inside)}
     {label(71+64*i,154,String(i))}
    </g>)}
    {label(86,183,'Command, mm/s',ink,'start')}
    {[8,6,-2,-1,.6].map((u,i)=><g key={i}>
      {path(`M${71+i*64} ${254-7*u}h64`,2.4,red)}
      {circle(71+i*64,254-7*u,3,red,red)}
      {circle(135+i*64,254-7*u,3,paper,red)}
    </g>)}
    {label(38,203,'8',red)}{label(37,257,'0')}{label(35,278,'−2',red)}
    {label(210,298,'Sample and interval index k',gray,'middle',15)}
  </>),
  'assignment':drawing("The two late-window checks",
    "The position record runs from sample 0 to 25. The command record comprises intervals 0 to 24. Position samples from 15 to 25 and command intervals from 15 to 24 receive separate late-window checks.",222,<>
    {label(29,24,'Position samples',gray,'start')}
    {label(391,24,'15 to 25',inside,'end')}
    {path('M35 69H385',1,gray)}
    {Array.from({length:26},(_,i)=><g key={i}>{circle(35+14*i,69,3.5,i<15?paper:inside,i<15?gray:inside)}</g>)}
    {label(35,55,'0')}{label(245,55,'15',inside)}{label(385,55,'25',inside)}
    {path('M245 76V129 M385 76V129',1,gray,'none','4 3')}
    {label(29,110,'Input intervals',gray,'start')}
    {label(315,110,'15 to 24',inside)}
    {Array.from({length:25},(_,i)=><g key={i}>{rect(35+14*i,133,14,22,i<15?paper:wash,i<15?gray:inside)}</g>)}
    {label(42,179,'0')}{label(252,179,'15',inside)}{label(378,179,'24',inside)}
    {label(210,210,'Interval length 0.020 s',gray,'middle',15)}
  </>),
} satisfies Figures
