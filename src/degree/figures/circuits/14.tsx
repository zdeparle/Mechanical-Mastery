import {drawing, red, path, label, type Figures} from '../Ink'

export default {
  'problem-2': drawing("Two ends of a load-cell range",
    "The full differential input interval runs from −10 to +10 mV, including errors. At zero differential input, the output is 1.50 V. The usable output extends from 0.15 to 3.10 V. Separate scales are shown.", 222, <>
    {label(210,28,'Differential input · mV')}
    {path('M68 52H352 M68 43V61 M210 43V61 M352 43V61',1.9)}
    {label(68,85,'−10')}{label(210,85,'0')}{label(352,85,'+10')}
    {label(210,129,'Usable output · V')}
    {path('M68 154H352 M68 145V163 M352 145V163',1.9)}
    {path('M197.97 142V166',2.3,red)}
    {label(68,189,'0.15')}{label(198,189,'1.50',red)}{label(352,189,'3.10')}
    {label(198,211,'Reference',red)}
  </>),
} satisfies Figures
