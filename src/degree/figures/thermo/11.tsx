import {drawing, ink, red, gray, green, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'problem-1': drawing("Two outlet states at one pressure",
    "On a schematic enthalpy versus entropy diagram, the inlet has h₁ = 1100 kJ/kg. The isentropic outlet is directly below at 700 kJ/kg. The actual outlet is farther right at 760 kJ/kg. The two exits lie on one pressure curve.", 236, <>
    {arrow(76,192,399,192,gray,true,1.6)}{arrow(76,192,76,15,gray,true,1.6)}
    {label(107,24,'h',gray,'end')}{label(381,215,'s',gray)}
    {path('M76 34H176V162H76 M76 142.8H292',1,gray,'none','5 5')}
    {path('M118 168Q146 165 176 162Q243 154 292 142.8L375 121',1.5,green)}
    {circle(176,34,4,ink,ink)}{circle(176,162,4,green,green)}{circle(292,142.8,4,red,red)}
    {label(61,40,'1100',ink,'end')}{label(61,142,'760',ink,'end')}{label(61,167,'700',ink,'end')}
    {label(192,40,'Inlet',ink,'start')}{label(187,99,'Isentropic',green,'start')}
    {label(292,128,'Actual',red)}
    {label(274,177,'Exit pressure',green)}
    {label(108,218,'h in kJ/kg · NTS',gray)}
  </>),
} satisfies Figures
