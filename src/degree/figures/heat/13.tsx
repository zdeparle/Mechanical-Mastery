import {drawing, ink, wash, gray, path, rect, label, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("A concentration gradient across a film",
    "The two plane faces are 0.50 mm apart. Concentration at the left is 6 mol/m³ and at the right 2 mol/m³. The area normal to diffusion is 0.20 m². The drawing does not prescribe a sign for the flux.", 194, <>
    {rect(126,56,168,92,wash,ink)}
    {path('M126 56V148 M294 56V148',2.6)}
    {span(126,294,36,54,'0.50 mm')}
    {label(65,106,'6 mol/m³')}{label(353,106,'2 mol/m³')}
    {label(210,107,'Film')}
    {label(204,177,'Face area 0.20 m²')}{label(373,177,'NTS',gray)}
  </>),
  'assignment': drawing("Two resistances in a coated panel",
    "A 0.20 mm coating separates a fixed source concentration from a gas film. Between two runs only the gas coefficient changes, from 0.010 to 0.020 m/s. The end concentration difference stays at 0.80 mol/m³.", 212, <>
    {rect(106,52,80,103,wash,ink)}
    {path('M186 52H329V155H186',1.4,gray,'none','5 4')}
    {label(54,110,'Source')}
    {label(146,108,'Coat')}
    {label(258,85,'Gas film')}{label(258,111,'0.010 or')}{label(258,135,'0.020 m/s')}
    {label(375,108,'Bulk')}
    {span(106,186,190,157,'0.20 mm')}
    {span(106,329,32,49,'Difference 0.80 mol/m³')}
    {label(358,187,'NTS',gray)}
  </>),
} satisfies Figures
