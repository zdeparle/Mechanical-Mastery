import {drawing,ink,paper,wash,red,motion,inside,path,circle,label,axis,arrow,type PairDrawings} from '../Ink'

export default {
  b:drawing('Spindle inside its pressure head',
    'An end view distinguishes the marked point on the inner spindle from the load direction on the outer head. The spindle rotates at 1200 rpm and the head at 900 rpm in the same sense.',221,<>
      {circle(206,111,76,wash)}
      {circle(206,111,57,paper)}
      {circle(206,111,42,wash)}
      {axis(124,111,288,111)}
      {axis(206,31,206,193)}
      {circle(206,111,4,paper)}
      {circle(164,111,5,inside,inside)}
      {path('M157 116 L126 142 H70',1.3,inside)}
      {label(66,147,'Mark',inside,'end')}
      {path('M176 52 L153 32 H83',1.3)}
      {label(76,37,'Head',ink,'end')}
      {path('M128 74 A86.2 86.2 0 0 1 275 59',2,motion,'none','6 4')}
      {path('M266 55 L275 59 L274 49',2,motion)}
      {path('M188 84 A32.45 32.45 0 0 1 237 102',2,motion,'none','6 4')}
      {path('M229 96 L237 102 L240 93',2,motion)}
      {label(319,40,'900 rpm',motion)}
      {label(114,188,'Spindle')}
      {path('M142 173 L181 141',1.2,ink)}
      {label(162,211,'1200 rpm',motion)}
      {arrow(300,111,248,111,red)}
      {label(352,105,'Load',red)}
      {label(352,127,'direction',red)}
    </>),
} satisfies PairDrawings
