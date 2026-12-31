import {drawing,arrow,circle,label,path,rect,span,ink,inside,paper} from '../../Ink'

export default drawing("Fiducial tracks on the chart",
  "Two outer tracks run parallel to the midline of a rectangular chart. Their positions are at Y equal to plus and minus a. Positive X points right and positive Y points up. The reference grid is shown without translation or yaw.",267,<>
    {rect(55,43,270,180,paper)}
    {span(55,325,29,40,'600 mm')}
    <g transform="translate(0 266) rotate(-90)">
      {span(43,223,33,52,'400 mm')}
    </g>
    {[73,193].map((y,i)=><g key={y} transform={'translate(0 '+y+')'}>
      {path('M66 0 H335',1.6,inside,'none','9 5')}
      {label(374,5,i?'−a':'+a',inside,'middle',19)}
    </g>)}
    {arrow(87,133,394,133,ink,true,1.55)}
    {arrow(87,171,87,49,ink,true,1.55)}
    {label(109,65,'+Y',ink,'middle',17)}
    {label(369,123,'+X',ink,'middle',17)}
    {label(204,123,'midline',ink,'middle',17)}
    {circle(87,133,3,ink)}
    {label(197,252,'outer tracks',inside,'middle',18)}
  </>)
