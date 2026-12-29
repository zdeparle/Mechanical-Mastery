import {drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('External ties between the end caps',
    'Longitudinal section through two of the four ties and an end section through the barrel. Four straight external ties connect the end caps and carry the axial thrust. The barrel can change length. Mean radius is 80 mm, thickness is 2 mm, and pressure difference is 0.60 MPa. Wall thickness is enlarged.',276,<>
    {rect(37,50,15,160,wash,ink)}
    {rect(199,50,15,160,wash,ink)}
    {rect(31,62,189,6,paper,ink)}
    {rect(31,192,189,6,paper,ink)}
    {rect(53,76,145,8,wash,ink)}
    {rect(53,176,145,8,wash,ink)}
    {axis(25,130,228,130)}
    {arrow(82,107,55,107)}{arrow(169,107,196,107)}
    {label(125,158,'0.60 MPa',red)}
    {circle(321,130,65,'none',gray,1)}
    {circle(321,130,54,wash)}{circle(321,130,46)}
    {axis(230,130,411,130)}{axis(321,46,321,213)}
    {[[256,130],[386,130],[321,65],[321,195]].map(([x,y])=><g key={x+'_'+y}>{circle(x,y,4,wash)}</g>)}
    {path('M322 59L310 46V24H317',1,gray)}
    {label(325,29,'4 ties',ink,'start')}
    {label(124,25,'Side section',gray)}
    {label(322,233,'End section',gray)}
    {label(125,250,'Wall enlarged',gray)}
  </>),
  'example-3':drawing('Two seam normals on the unrolled wall',
    'In the developed wall x is axial and points right. The positive circumferential direction points up. The upper normal has components (0.8, 0.6) and the lower normal (0.8, −0.6). The short seam lines are perpendicular to their own normals.',311,<>
    {rect(25,42,368,228,wash,ink,3)}
    {arrow(47,239,100,239,gray,true,1.2)}
    {arrow(47,239,47,164,gray,true,1.2)}
    {label(115,244,'x',gray)}{label(44,149,'θ',gray)}
    {path('M131 55L197 143M131 255L197 167',2.5,inside)}
    {arrow(164,99,252,33,gray,true,1.9)}
    {arrow(164,211,252,277,gray,true,1.9)}
    {circle(164,99,3,ink)}{circle(164,211,3,ink)}
    {label(321,29,'(0.8, +0.6)',ink)}
    {label(321,295,'(0.8, −0.6)',ink)}
    {label(296,150,'Seam lines',inside)}
    {path('M205 143L221 150H238M205 167L221 150',1,inside)}
  </>)
} satisfies Figures
