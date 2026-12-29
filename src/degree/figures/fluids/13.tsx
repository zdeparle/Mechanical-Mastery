import {drawing, red, gray, motion, path, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Two back pressures at one nozzle",
    "Air enters the converging section from a reservoir at 300 kPa absolute stagnation pressure. The smallest area is the exit. The downstream back pressures are 200 kPa and 120 kPa absolute in separate cases.", 199, <>
    {path('M26 43H130C198 43 206 81 262 81 M26 147H130C198 147 206 109 262 109',2.5)}
    {path('M262 65V125',1.4,gray,'none','4 4')}
    {label(105,88,'Stagnation')}{label(105,111,'300 kPa')}
    {arrow(183,95,244,95,motion)}
    {label(262,54,'Exit',gray)}
    {label(341,80,'200 kPa')}{label(341,115,'120 kPa')}{label(341,147,'Back pressure',red)}
    {label(156,181,'Absolute pressures',gray)}{label(367,181,'NTS',gray)}
  </>),
} satisfies Figures
