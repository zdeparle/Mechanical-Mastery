import {drawing,label,path,circle,arrow,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

function tank(change:boolean){
  const edge=change?171:100
  return <>
    {path('M41 54H124V88M41 68H110V88',1.8)}
    {arrow(56,61,99,61,motion,false,1.7)}
    {label(22,24,change?'Feed 0.08 kg/L':'Fresh water',ink,'start')}
    {label(160,66,change?'4 L/min':'2 L/min',motion,'start')}
    {path('M82 91V236H302V218H381M381 204H302V91',2.4)}
    {path('M84 '+edge+'H300V206H380V216H300V234H84Z',1,gray,wash)}
    {path('M117 90V'+(edge-2),1.5,motion,'none','4 3')}
    {label(190,edge+26,change?'50 L at start':'40 L')}
    {label(190,edge+50,change?'0.02 kg/L':'8 kg at start',inside)}
    {arrow(310,211,374,211,motion,false,1.7)}
    {label(355,192,'2 L/min',motion)}
    {label(357,242,'Mixed',inside)}

  </>
}
export default {
  'example-2':drawing('Unequal flows in a mixing tank',
    'The tank starts with 50 L at 0.02 kg/L, with headroom above. The inlet carries 4 L/min at 0.08 kg/L. The mixed outlet carries 2 L/min. No future liquid level is shown.',263,tank(true)),
  'problem-3':drawing('Fresh feed and a mixed outlet',
    'A vessel holds 40 L with 8 kg of solute initially. Fresh water enters at 2 L/min from above. A 2 L/min mixed outlet leaves near the base.',263,tank(false)),
  assignment:drawing('Drive torque during the speed test',
    'The applied torque alone falls in a straight line from 3 N·m at zero to 1 N·m at 8 s. The speed-dependent opposing torque is separate. No speed or net torque curve is shown.',251,<>
    {path('M79 24V195H387')}
    {path('M79 145H351V195M71 45H79M71 95H79',1,gray,'none','4 4')}
    {path('M79 45L351 145',2.4,red)}
    {circle(79,45,3.8,red,red)}{circle(351,145,3.8,red,red)}
    {label(62,50,'3')}{label(62,100,'2')}{label(62,150,'1')}{label(62,200,'0')}
    {label(79,222,'0')}{label(351,222,'8')}{label(214,222,'Time (s)')}
    {label(249,33,'Applied torque (N·m)',red)}
  </>)
} satisfies Figures
