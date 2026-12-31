import {drawing,rect,path,arrow,label,gray,red,ink} from '../Ink'

// Equal horizontal spacing. Arrow lengths encode local load intensity.
export default drawing(
  'Load along the beam',
  'The horizontal beam extends 2 m to the right. The downward load intensity is 300x N/m, where x is measured in metres from the left end. No hanger has been placed.',
  209,<>
    {rect(37,119,324,13)}
    {[1,2,3,4,5,6,7,8,9].map(i=><g key={i}>
      {arrow(37+36*i,118-12*i,37+36*i,118,red,false,1.8)}
    </g>)}
    {label(40,34,'300x N/m',red,'start',22)}
    {arrow(37,79,118,79,ink,true,1.4)}
    {label(81,70,'x',ink,'middle',22)}
    {path('M37 86V113 M37 140V197 M361 140V197 M37 190H361',1,gray)}
    {path('M46 187l-9 3 9 3Z M352 187l9 3 -9 3Z',1,gray,gray)}
    {label(199,181,'2 m',ink,'middle',22)}
  </>
)
