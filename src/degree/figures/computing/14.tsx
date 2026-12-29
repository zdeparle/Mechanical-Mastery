import {drawing,label,path,rect,circle,arrow,hub,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Constant powers on each interval',
    'Both power channels share a scale. During second one the drive takes in 50 W and delivers 20 W. During second two the levels are 200 and 180 W. The input trace is solid. The delivered trace is dashed.',281,<>
    {path('M74 34V219H379')}
    {path('M222 31V219M370 31V219',1,gray,'none','4 4')}
    {path('M74 59H222M74 75H222',1,gray,'none','3 5')}
    {path('M74 179H222M222 59H370',2.6,inside)}
    {path('M74 203H222M222 75H370',2.5,red,'none','8 5')}
    {label(61,60,'200',gray,'end')}{label(61,83,'180',gray,'end')}
    {label(61,183,'50',gray,'end')}{label(61,206,'20',gray,'end')}
    {label(74,244,'0')}{label(222,244,'1')}{label(370,244,'2')}
    {label(213,267,'Time (s)')}
    {label(86,23,'Power (W)')}
    {label(288,43,'Input',inside)}{label(293,105,'Delivered',red)}
  </>),
  'example-3':drawing('The rotor is inside the test boundary',
    'An electrical port transfers 500 J into the test boundary. A shaft transfers 600 J out. Inside, a rotor with inertia 0.04 kg·m² slows from 100 to 50 rad/s. No other mechanical storage is drawn. Arrows denote directions, not a scale.',257,<>
    {path('M109 49H311V206H109Z',1.35,gray,'none','7 5')}
    {label(207,29,'Test boundary',gray)}
    {arrow(23,130,145,130,inside,true)}
    {label(65,91,'Input')}{label(65,115,'500 J',inside)}
    {circle(210,130,57,wash)}
    {hub(210,130,24)}
    {path('M205 87A43 43 0 0 1 250.4 115.2',1.8,motion,'none','5 5')}
    {arrow(250.4,115.2,253,131,motion)}
    {arrow(273,130,392,130,red,true)}
    {label(361,91,'Output')}{label(361,115,'600 J',red)}
    {label(210,235,'100 to 50 rad/s',motion)}
  </>),
  'problem-2':drawing('A short rise and a longer decline',
    'The power entering the drive rises linearly from 30 W at 0 s to 120 W at 1 s, then falls linearly to 60 W at 4 s. The intervals have different widths on the time axis.',259,<>
    {path('M70 28V202H390')}
    {path('M70 52H146V202M70 127H374V202M70 164.5H105',1,gray,'none','4 4')}
    {path('M70 164.5L146 52L374 127',2.3,inside)}
    {circle(70,164.5,4,inside,inside)}{circle(146,52,4,inside,inside)}{circle(374,127,4,inside,inside)}
    {[0,30,60,120].map(p=><g key={p}>{label(54,207-p*1.25,String(p),gray,'end')}</g>)}
    {label(113,24,'P (W)')}{label(70,228,'0')}{label(146,228,'1')}{label(374,228,'4')}
    {label(259,234,'Time (s)')}
  </>),
  assignment:drawing('Three channels, one acquisition clock',
    'Five rows are sampled at 0, 1, 2, 4 and 5 s. The top two panels show the measured speed and torque at those times, without interpolation. Terminal power is shown in the third panel with the given straight segments. The shaft power has not been calculated.',405,<>
    {[0,1,2,4,5].map((t,i)=>{
      const x=99+t*54
      return <g key={t}>
        {path('M'+x+' 33V340',1,gray,'none','4 4')}
        {circle(x,101-[0,30,60,30,0][i],4,inside,inside)}
        {rect(x-4,207-[0,60,60,60,0][i]-4,8,8,paper,ink)}
        {circle(x,325-[10,45,80,45,10][i],4,red,red)}
        {label(x,363,String(t))}
      </g>
    })}
    {path('M93 101H386M93 207H386M93 325H386',.85,gray)}
    {path('M99 315L153 280L207 245L315 280L369 315',2,red)}
    {label(77,46,'600',gray,'end')}{label(77,106,'0',gray,'end')}
    {label(77,152,'2',gray,'end')}{label(77,212,'0',gray,'end')}
    {label(77,250,'160',gray,'end')}{label(77,320,'20',gray,'end')}
    {label(192,23,'Speed (rpm)',inside)}
    {label(202,132,'Torque (N·m)')}
    {label(212,234,'Terminal power (W)',red)}
    {label(216,391,'Time (s)')}
  </>)
} satisfies Figures
