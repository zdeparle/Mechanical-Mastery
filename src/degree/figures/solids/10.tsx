import {drawing,label,path,rect,circle,axis,arrow,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A face specified by its normal',
    'The tie is in 80 MPa tension along x. The inclined face is marked by a solid line. Its unit normal n points 30 degrees counterclockwise from +x. The tangent m points 90 degrees counterclockwise from n.',274,<>
    {rect(73,65,274,144,wash,ink)}
    {axis(31,137,388,137)}
    {path('M168.431 65L251.569 209',2.4,inside)}
    {arrow(210,137,322.583,72,gray,true,1.8)}
    {arrow(210,137,157,45.2,gray,true,1.8)}
    {circle(210,137,3,ink)}
    {path('M265 137A55 55 0 0 0 257.63 109.5',1.3,gray)}
    {label(285,120,'30°')}
    {label(330,58,'n',gray)}{label(146,32,'m',gray)}
    {arrow(71,137,20,137)}{arrow(349,137,400,137)}
    {label(376,119,'x')}
    {label(210,246,'80 MPa tension',red)}
  </>),
  'example-2':drawing('A plane stress element',
    'The two x faces are pushed inward by 10 MPa. The two y faces are pulled outward by 50 MPa. Complementary shear stresses of 40 MPa act upward on the positive x face and rightward on the positive y face, with opposite arrows on the opposite faces.',331,<>
    {rect(146,103,128,128,wash,ink)}
    {arrow(86,167,145,167)}{arrow(334,167,275,167)}
    {arrow(210,102,210,25)}{arrow(210,232,210,309)}
    {arrow(226,84,268,84)}{arrow(194,250,152,250)}
    {arrow(294,157,294,115)}{arrow(126,177,126,219)}
    {label(229,40,'50 MPa',red,'start')}
    {label(322,199,'10 MPa',red,'start')}
    {label(315,120,'40 MPa',red,'start')}
    {arrow(45,71,94,71,gray,true,1.15)}{arrow(45,71,45,22,gray,true,1.15)}
    {label(109,76,'x',gray)}{label(30,30,'y',gray)}
    {label(44,292,'NTS',gray,'start')}
  </>),
  'problem-1':drawing('A face specified by the seam line',
    'A flat bar is loaded along the x-axis in 100 MPa tension. The bonded seam itself climbs to the right at 30 degrees measured from +x. No normal direction has been added.',225,<>
    {rect(72,47,276,122,wash,ink)}
    {axis(63,108,365,108)}
    {path('M104.345 169L315.655 47',2.4,inside)}
    {path('M268 108A58 58 0 0 0 260.23 79',1.2,gray)}
    {label(290,91,'30°')}
    {label(365,90,'x',gray)}
    {label(239,25,'Seam',inside)}
    {path('M249 30L271 66',1,inside)}
    {arrow(71,108,18,108)}{arrow(349,108,402,108)}
    {label(210,204,'100 MPa tension',red)}
  </>)
} satisfies Figures
