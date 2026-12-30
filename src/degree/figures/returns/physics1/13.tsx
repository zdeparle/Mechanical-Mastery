import {drawing,arrow,axis,circle,label,path,rect,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("String and panning camera",
    "A short section of the string falls to the right with slope −0.08 at the crosshair. The pulse moves left and the camera moves right.",209,<>
    {path('M47 100L367 125.6',2.8)}{axis(207,75,207,148)}
    {path('M194 112.8H220',1.2)}{circle(207,112.8,3,ink)}
    {rect(182,35,50,22)}{path('M195 57V68H219V57',1.5,ink,wash)}
    {label(166,52,'camera',ink,'end')}{arrow(234,46,293,46,motion,true)}{label(306,51,'3 m/s',motion,'start')}
    {label(295,99,'slope −0.08')}{arrow(325,171,89,171,motion,true)}{label(207,198,'pulse 12 m/s',motion)}
  </>),
  b:drawing("Marked point on a rising segment",
    "The string rises to the right near the mark. The arrow at the mark indicates the downward motion of that material point.",177,<>
    {path('M35 103C106 103 158 90 218 69S336 32 376 31',2.6)}
    {circle(218,69,5,ink)}{label(180,49,'mark')}
    {arrow(218,76,218,147,motion,true)}{label(231,130,'downward',motion,'start')}
    {arrow(36,144,116,144,ink,true,1.2)}{label(73,133,'right')}
  </>)
} satisfies PairDrawings
