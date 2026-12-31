import {arrow,drawing,gray,ink,label,paper,path,rect,red,type Drawing} from '../../Ink'

export default {
  main:drawing('Counterflow through two sections',
    'Gas flows from left to right through the boiler and then the preheater. Water travels the opposite way, entering the preheater at 80 °C on the right. It reaches the section boundary as saturated liquid at 230 °C and leaves the boiler as saturated vapor at 230 °C. The section widths do not represent heat duties.',239,<>
    {rect(83,50,254,119,paper,ink,3)}
    {path('M210 50V169',1.2,gray,'none','5 4')}
    {label(145,36,'Boiler')}{label(275,36,'Preheater')}
    {label(10,51,'500 °C',red,'start')}{label(410,51,'Stack',red,'end')}
    {arrow(14,77,158,77,red)}{arrow(158,77,282,77,red)}{arrow(282,77,406,77,red)}
    {label(17,99,'Gas',red,'start')}
    {path('M95 106H198 M222 106H325 M95 112H198 M222 112H325',1,gray)}
    {arrow(406,141,260,141,ink)}{arrow(260,141,136,141,ink)}{arrow(136,141,14,141,ink)}
    {label(402,126,'Water',ink,'end')}
    {label(12,170,'Vapor',ink,'start')}{label(12,193,'230 °C',ink,'start')}
    {label(407,170,'Inlet',ink,'end')}{label(407,193,'80 °C',ink,'end')}
    {path('M210 148V191',1,gray)}
    {label(210,213,'Saturated liquid, 230 °C')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
