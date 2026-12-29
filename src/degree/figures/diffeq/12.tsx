import {drawing,label,path,circle,axis,hatch,paper,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Forcing across two periods',
    'The input alternates between +5 N and −5 N over half-periods of length π in phase. It is negative between −π and zero and positive between zero and π. The open circles at jumps leave their values unspecified.',251,<>
    {path('M39 126H390M210 33V221',1.3)}
    {path('M54 65H132M132 187H210M210 65H288M288 187H366',2.65,red)}
    {[54,132,210,288,366].map((x,i)=><g key={x}>
      {path('M'+x+' 65V187',1,gray,'none','3 5')}
      {i<4&&circle(x,65,3.25,paper,red)}{i>0&&circle(x,187,3.25,paper,red)}
      {label(x,223,['−2π','−π','0','π','2π'][i])}
    </g>)}
    {label(38,70,'+5',red,'end')}{label(38,192,'−5',red,'end')}{label(67,27,'F (N)',red)}
    {label(314,27,'Phase (rad)')}
  </>),
  'example-2':drawing('Shape of the held string',
    'The string rises in a parabola from zero displacement at x = 0, reaching its crest at the middle and returning to zero at x = 1. Both ends remain fixed. Both axes are dimensionless and use the same scale.',193,<>
    {axis(40,136,382,136)}
    {hatch(40,111,13,50)}{hatch(367,111,13,50)}
    {path('M53 136Q210 -21 367 136',2.5,inside)}
    {circle(53,136,3.75)}{circle(367,136,3.75)}
    {label(210,33,'f = x(1 − x)',inside)}
    {label(57,179,'0')}{label(365,179,'1')}{label(207,161,'x',gray)}
  </>),
  assignment:drawing('Shaft torque over two turns',
    'The shaft input is 6 N·m during the first half of each turn and zero during the second half. The horizontal scale is shaft phase. Two revolutions of the 600 rpm cam are shown. The corners represent ideal switches.',240,<>
    {path('M61 33V156H392',1.3)}
    {path('M61 61H137M137 156H213M213 61H289M289 156H365',3,red)}
    {[61,137,213,289,365].map((x,i)=><g key={x}>
      {path('M'+x+' 61V156',1,gray,'none','4 4')}
      {label(x,184,['0','π','2π','3π','4π'][i])}
    </g>)}
    {label(41,66,'6')}{label(41,161,'0')}{label(105,25,'Torque (N·m)',red)}
    {label(292,27,'600 rpm')}
    {label(212,218,'Phase (rad)')}
  </>)
} satisfies Figures
