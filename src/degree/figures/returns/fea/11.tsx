import {drawing,arrow,circle,hatch,label,path,rect,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Thermal connections at one node",
    "An 88 °C block connects through a conductance of 1.5 W/K to a 52 °C node. A heater adds 6 W there. A 0.040 m² patch connects the node to air with convection coefficient 50 W/(m²·K).",223,<>
    {rect(22,82,76,61)}{label(60,118,'88 °C')}
    {path('M98 113H121L127 101L139 125L151 101L163 125L169 113H286',1.8)}
    {label(144,82,'1.5 W/K')}
    {circle(214,113,5,ink)}
    {arrow(214,37,214,107)}
    {label(225,50,'6 W',red,'start')}
    {label(214,143,'52 °C')}
    {hatch(286,64,12,98)}
    {[81,113,145].map(y=><g key={y}>{path(`M305 ${y}q10 -8 20 0t20 0t20 0`,1.6,gray)}</g>)}
    {label(335,43,'0.040 m²')}{label(330,183,'Air')}{label(329,208,'50 W/(m²·K)')}
  </>)
} satisfies PairDrawings
