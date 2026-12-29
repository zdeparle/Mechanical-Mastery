import {drawing,label,path,rect,axis,arrow,hatch,coil,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A strike during the return stroke',
    'A 2 kg fixture crosses the zero of displacement moving left at 0.3 m/s. An impulse of 2 N·s acts to the right along the guide. The spring and damper act in parallel. No arrow predicts the subsequent motion.',246,<>
    {hatch(18,69,14,150)}{coil(32,99,197)}
    {path('M32 168H80M159 152H80V184H159')}
    {path('M119 155V181M119 168H197',2.35)}
    {rect(197,78,80,121,wash,ink,2)}
    {label(237,145,'2 kg')}
    {path('M32 200H382M32 205H382')}
    {label(112,80,'50 N/m')}{label(113,139,'12 N·s/m')}
    {axis(237,43,237,76)}
    {arrow(237,45,152,45,motion)}{label(167,26,'−0.3 m/s',motion)}
    {arrow(277,139,378,139,red)}
    {label(338,119,'+2 N·s',red)}
    {label(237,229,'x = 0')}
  </>),
  'example-3':drawing('Two strikes on the same side',
    'The impulse timeline starts at the first strike. The second acts in the same direction, half a natural period later. Each upright arrow denotes an impulse of 2 N·s. Arrow height denotes impulse, with no finite duration implied.',222,<>
    {path('M37 146H387',1.35)}
    {arrow(71,146,71,47)}{arrow(222,146,222,47)}
    {path('M373 139V154',1)}
    {label(71,29,'+2 N·s',red)}{label(222,29,'+2 N·s',red)}
    {label(71,172,'0')}{label(222,172,'T/2')}{label(373,172,'T')}
    {label(213,204,'T is the natural period',gray,'middle',15)}
  </>),
  assignment:drawing('Two descriptions of one input',
    'Aligned clocks compare a 1 N·s ideal impulse at time zero with a rectangular force of 5 N lasting 0.2 s. Arrow height in the first panel is symbolic. The second panel gives a finite force scale.',298,<>
    {path('M91 47V251M265 96V251',1,gray,'none','4 5')}
    {path('M39 95H385M39 235H385',1.3)}
    {arrow(91,95,91,25,red)}
    {label(111,38,'1 N·s impulse',red,'start')}
    {label(167,74,'Ideal strike')}
    {path('M91 235V147H265V235Z',1.8,inside,wash)}
    {label(178,196,'5 N',inside)}
    {label(178,131,'Finite pulse')}
    {label(91,265,'0')}{label(265,265,'0.2')}{label(359,265,'t (s)')}
  </>)
} satisfies Figures
