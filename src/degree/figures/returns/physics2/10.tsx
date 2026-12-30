import {drawing,circle,label,path,rect,ink,paper,type PairDrawings} from '../../Ink'

export default {
  a:drawing("A single series circuit",
    "A sinusoidal source feeds a series resistance, a 40 mH inductor and a 10 μF capacitor. The value of the resistance is unspecified.",179,<>
    {path('M49 89V54H100 M158 54H211 C211 27 231 27 231 54 C231 27 251 27 251 54 C251 27 271 27 271 54 C271 27 291 27 291 54H355V83 M355 108V147H49V141',1.9)}
    {rect(100,43,58,22,paper)}{circle(49,115,26)}
    {path('M33 115Q41 93 49 115T65 115',1.5)}{path('M331 83H379 M331 108H379',3)}
    {label(135,28,'resistance')}{label(251,22,'40 mH')}{label(319,101,'10 μF',ink,'end')}{label(87,121,'source',ink,'start')}
  </>)
} satisfies PairDrawings
