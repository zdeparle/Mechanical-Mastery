import {drawing,arrow,circle,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Voltage and current references at a winding",
    "The terminal voltage v is +8.0 V with the upper terminal positive. The reference current enters that terminal and i is −2.0 A. The series elements are 1.3 Ω, 6.0 mH and an induced voltage of +7.0 V, positive at its top.",221,<>
    {path('M57 74H139L145 62L157 86L169 62L181 86L193 62L205 86L211 74H237 M237 74a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0H336V101 M336 151V187H57',1.85)}
    {circle(57,74,4)}{circle(57,187,4)}
    {circle(336,126,25)}
    {arrow(75,74,124,74,red)}
    {label(85,43,'i = −2.0 A',red)}
    {label(177,42,'1.3 Ω')}{label(273,42,'6.0 mH')}
    {label(38,80,'+')}{label(38,193,'−')}{label(66,136,'+8.0 V')}
    {label(336,119,'+')}{label(336,144,'−')}
    {label(298,132,'+7.0 V',ink,'end')}
  </>)
} satisfies PairDrawings
