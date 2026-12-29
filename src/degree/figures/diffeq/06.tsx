import {drawing,label,path,circle,paper,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-3':drawing('A held command starts at 1 s',
    'The input to the actuator is zero for the first second and six after one second. A vertical broken line marks the switch. The two requested times are marked on the time axis. The state is left unplotted.',224,<>
    {path('M60 25V160H392')}
    {path('M60 57H192V160M324 160V170',1,gray,'none','4 4')}
    {path('M60 160H192M192 57H387',3,inside)}
    {label(37,62,'6')}{label(35,165,'0')}{label(99,26,'Command',inside)}
    {label(60,188,'0')}{label(192,188,'1')}{label(324,188,'2')}{label(371,207,'t (s)')}
  </>),
  'problem-2':drawing('A gate reveals an existing ramp',
    'Before normalized time 4, the visible signal is zero. At 4 it starts at height 4 and continues up with unit slope. The dashed portion is the hidden part of the ramp. It contributes no signal.',256,<>
    {path('M68 24V198H386')}
    {path('M68 118H224V198M68 38H380V198',1,gray,'none','4 5')}
    {path('M68 198L224 118',1.6,gray,'none','7 6')}
    {path('M68 198H224M224 118L380 38',2.8,inside)}
    {circle(224,198,4,paper,inside)}{circle(224,118,4,inside,inside)}
    {label(44,203,'0')}{label(44,123,'4')}{label(44,43,'8')}
    {label(107,21,'Height')}
    {label(135,146,'Hidden',gray,'middle',15)}
    {label(68,225,'0')}{label(224,225,'4')}{label(380,225,'8')}
    {label(297,240,'Time')}
  </>),
  assignment:drawing('Power delivered to the sensor',
    'The power is zero until second 2. It holds at 20 W for the interval from 2 to 7 s, and returns to zero. A final time mark is placed at 12 s. No temperature history is displayed.',239,<>
    {path('M72 38V167H389')}
    {path('M72 62H120V167M240 62V167M360 167V176',1,gray,'none','4 5')}
    {path('M72 167H120M120 62H240M240 167H385',3,red)}
    {label(47,67,'20')}{label(47,172,'0')}{label(101,25,'Power (W)',red)}
    {label(72,194,'0')}{label(120,194,'2')}{label(240,194,'7')}{label(360,194,'12')}
    {label(218,224,'Time (s)')}
  </>)
} satisfies Figures
