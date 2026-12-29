import {drawing,label,path,circle,hatch,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  assignment:drawing('The axial factor along an insulated-tip fin',
    'The axial fin starts at a capped end with normalized temperature excess 1 and zero slope. A station is marked at x = 0.25. Aligned beneath the fin is a straight line for the given axial factor 1 + x. The fin outline is schematic and the temperature profile is unknown.',369,<>
    {label(83,24,'Insulated')}
    {hatch(76,43,14,59)}
    {path('M90 50H364L357 61L369 73L357 85L363 95H90Z',1.5,ink,wash)}
    {label(63,78,'y = 1',ink,'end')}
    {path('M215 48V336M90 103V336',1,gray,'none','4 4')}
    {circle(215,72,4,inside,inside)}{label(215,28,'Station',inside)}
    {label(68,130,'1 + x',ink,'end')}
    {path('M90 133V323H378M83 213H90M83 158H90',1.35)}
    {label(69,218,'1')}{label(69,163,'1.5')}{label(69,328,'0')}
    {path('M90 213L340 158',2.3,inside)}
    {path('M90 158H340V323',1,gray,'none','3 4')}
    {label(90,350,'0')}{label(215,350,'0.25')}{label(340,350,'0.5')}{label(385,350,'x')}
  </>)
} satisfies Figures
