import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'problem-3':drawing('Radial wall thickness in a sleeve',
    'End view of a sleeve with an inner radius of 40 mm and an exaggerated radial wall thickness. The enlarged local section at right dimensions 0.03 mm from the bore surface to the outer surface. Both views exaggerate the wall.',277,<>
    {circle(121,127,94,wash)}
    {circle(121,127,81,paper)}
    {axis(121,21,121,230)}
    {axis(12,127,229,127)}
    {arrow(121,127,72.4,62.2,gray,false,1.15)}
    {circle(121,127,2,ink,ink)}
    {label(117,153,'R 40 mm')}
    {rect(198,108,21,38,'none',inside,1)}
    {path('M219 108L273 77M219 146L273 183',1,inside,'none','4 4')}
    {hatch(278,72,103,116)}
    {span(278,381,45,68,'0.03 mm')}
    {label(274,212,'Bore',inside)}{label(368,212,'Outer',inside)}
    {label(207,257,'Wall enlarged in both views',gray,'middle',15)}
  </>)
} satisfies Figures
