import {drawing, ink, wash, red, gray, path, rect, label, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("Mass share before volume share",
    "The 1.00 kg mass is represented by a strip. Liquid occupies 99% of its length. The thin portion at the right is vapor at quality x = 0.010. The scale represents mass alone. Pressure is 100 kPa.", 166, <>
    {span(46,366,34,61,'Total mass 1.00 kg')}
    {rect(46,68,320,32,wash,ink)}
    {path('M362.8 68H366V100H362.8Z',0,red,red)}
    {label(174,90,'Liquid')}
    {path('M364 103V122H336',1,red)}
    {label(326,128,'Vapor   x = 0.010',red,'end')}
    {label(50,151,'100 kPa',gray,'start')}
  </>),
} satisfies Figures
