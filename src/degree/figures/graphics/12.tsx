import {drawing,label,path,rect,circle,span,axis,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'section-4':drawing('One part and two machine origins',
    'Two fixed bore centers are 18 mm and 66 mm from the left face. The original machining origin lies at that face. A second reference is 8 mm to the right. The bore positions remain unchanged.',269,<>
    {rect(55,89,319,76,wash,ink)}
    {[127,319].map(x=><g key={x}>{circle(x,127,19)}{axis(x,83,x,174)}</g>)}
    {axis(33,127,397,127)}
    {path('M55 43V219M87 135V226',1.8,inside,'none','10 5 2 5')}
    {span(55,319,37,77,'66 mm')}
    {span(55,127,75,84,'18 mm')}
    {path('M55 198H87M47 195L55 198L47 201M95 195L87 198L95 201M32 198H47M95 198H117',1,gray)}
    {label(129,203,'8 mm',ink,'start')}
    {label(32,243,'Old',inside)}{label(114,243,'New',inside)}
    {label(284,227,'Origins',gray)}
  </>)
} satisfies Figures
