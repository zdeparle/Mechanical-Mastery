import {drawing,label,path,rect,circle,span,axis,hatch,paper,ink,gray,red,type Figures} from '../Ink'

export default {
  'example-2':drawing('A square opening below the x-axis',
    'A rectangular section 100 mm wide and 80 mm high is centered on O. A 20 mm square opening is centered 20 mm right and 15 mm below O. The axes remain fixed at O.',313,<>
    {hatch(83,52,250,200,13)}
    {rect(233,164.5,50,50,paper,ink)}
    {axis(58,152,359,152)}{axis(208,46,208,277)}
    {circle(208,152,3,ink)}{label(193,143,'O')}
    {label(374,157,'x')}{label(223,77,'y')}
    {span(83,333,39,47,'100 mm')}
    {path('M78 52H28M78 252H28M39 52V252M35 62L39 52L43 62M35 242L39 252L43 242',1,gray)}
    <g transform="translate(39 152) rotate(-90)">{label(0,5,'80 mm')}</g>
    {path('M250 189.5H266M258 181.5V197.5',1.25,red)}
    {path('M262 193.5L364 265H384',1,red)}
    {label(397,286,'(20, −15) mm',red,'end',15)}
    {path('M282 165L359 103H372',1.25,ink)}
    {label(395,87,'20 mm square',ink,'end',15)}
  </>)
} satisfies Figures
