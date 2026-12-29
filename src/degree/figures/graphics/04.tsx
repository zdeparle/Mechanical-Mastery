import {drawing,label,path,rect,circle,span,axis,hatch,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('What fills the housing width?',
    'Across the housing opening, the 38.00 mm block and 2.00 mm pad are arranged in series. A single gap is shown at the right. Arrows measure between corresponding faces. The pad and gap are enlarged. All dimensions are in millimeters.',258,<>
    {hatch(30,69,18,105)}{hatch(367,69,18,105)}
    {rect(48,86,203,71,wash,ink)}{hatch(251,86,58,71,11)}
    {span(48,367,37,63,'40.20 ± 0.06')}
    {label(149,126,'Block')}
    {label(281,126,'Pad')}
    {label(338,126,'Gap',inside)}
    {span(48,251,198,165,'38.00 ± 0.05')}
    {path('M251 169V198H309V169M280 198V214',1,gray)}
    {label(282,232,'2.00 ± 0.03')}
    {label(43,240,'mm · NTS',gray,'start',15)}
  </>),
  'example-2':drawing('Two centers from the same origin',
    'Along the rail, the nominal bore stations are 45 and 80 mm to the right of one reference O. Their individual coordinate tolerances are 0.10 and 0.15 mm either way. The same origin shift affects both stations.',237,<>
    {rect(26,66,370,80,wash,ink,3)}
    {axis(12,106,407,106)}
    {axis(66,38,66,208)}
    {[228,354].map(x=><g key={x}>{circle(x,106,21)}{axis(x,52,x,156)}</g>)}
    {label(66,29,'O')}
    {span(66,228,184,158,'45 ± 0.10 mm')}
    {span(66,354,220,157,'80 ± 0.15 mm')}
  </>),
  'problem-4':drawing('Coordinates chained from the first face',
    'The first center lies 12.00 ± 0.05 mm from the left face. The dimension to the second center starts at the first center, extending another 30.00 ± 0.08 mm in the same direction.',208,<>
    {rect(47,71,331,90,wash,ink)}
    {axis(36,116,392,116)}
    {[131,341].map(x=><g key={x}>{circle(x,116,23)}{axis(x,55,x,177)}</g>)}
    {path('M47 46V68M131 46V55M341 46V55',1,gray)}
    {span(47,131,43,58,'12 ± 0.05')}{span(131,341,43,58,'30 ± 0.08')}
    {label(206,193,'Millimeters',gray)}
  </>)
} satisfies Figures
