import {drawing,ink,wash,gray,inside,path,rect,circle,label,axis,span} from '../../Ink'

export default drawing('Inspected flexure section',
  'An end view locates the width of the rectangular section and its unknown thickness h. The dashed bending axis passes across the center and runs parallel to the width. Thickness is enlarged for clarity.',194,<>
    {rect(39,70,275,68,wash)}
    {axis(15,104,341,104)}
    {span(39,314,39,65,'20.000 mm')}
    {path('M322 70 H379 M322 138 H379 M367 70 V138',1.1,gray)}
    {path('M364 80 L367 70 L370 80 Z M364 128 L367 138 L370 128 Z',1,gray,gray)}
    {label(387,110,'h',ink,'middle',19)}
    {path('M249 104 L275 163 H296',1.25,inside)}
    {circle(249,104,2,inside,inside)}
    {label(303,169,'axis',inside,'start',17)}
    {label(106,169,'flexure',ink,'middle',17)}
  </>)
