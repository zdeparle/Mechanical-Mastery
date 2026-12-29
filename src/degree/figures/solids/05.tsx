import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-2':drawing('Two shafts resist one disk',
    'The rigid disk lies between two coaxial shafts anchored at the walls. A positive 200 N·m couple is applied directly to it. The shaft stiffnesses are 4 and 6 kN·m per radian. A separate view from the positive axis shows the couple direction.',312,<>
    {hatch(25,34,16,93)}
    {hatch(379,34,16,93)}
    {rect(41,72,161,18,paper,ink)}
    {rect(218,72,161,18,paper,ink)}
    {rect(202,28,16,106,wash,ink,2)}
    {axis(33,81,388,81)}
    {label(120,51,'4 kN·m/rad')}{label(300,51,'6 kN·m/rad')}
    {label(210,20,'Disk')}
    {arrow(238,118,340,118,gray,true,1.2)}{label(356,123,'x',gray)}
    {circle(115,224,53,wash)}{circle(115,224,9,paper)}
    {path('M150 163.4A70 70 0 1 0 185 224',2,red)}
    {path('M180 236L185 224L190 236Z',1.2,red,red)}
    {label(205,211,'+200 N·m',red,'start')}
    {label(205,239,'From the +x end',gray,'start',15)}
  </>),
  'example-3':drawing('Distributed drive and end brake',
    'A one-meter shaft is fixed on the left and enclosed in a test sleeve. The sleeve applies a positive 120 N·m per meter across the full length. The end brake applies negative 40 N·m. The enlarged rotation key is viewed from the right.',313,<>
    {hatch(35,52,14,97)}
    {rect(49,81,302,32,wash,ink)}
    {rect(49,68,302,13,paper,ink)}
    {rect(49,113,302,13,paper,ink)}
    {axis(43,97,390,97)}
    {path('M56 75H343M56 119H343',2,red,'none','5 4')}
    {rect(351,58,17,78,wash,ink)}
    {label(175,26,'Sleeve +120 N·m/m',red)}
    {path('M150 36V65',1,red)}
    {arrow(277,151,369,151,gray,true,1.2)}{label(383,156,'x',gray)}
    {span(49,351,195,160,'1.00 m')}
    {circle(87,257,28,wash)}{circle(87,257,4,ink)}
    {path('M107 222.36A40 40 0 1 0 127 257',2,red)}
    {path('M122 269L127 257L132 269Z',1.3,red,red)}
    {label(155,238,'+ sense from +x',ink,'start')}
    {label(155,269,'Brake −40 N·m',red,'start')}
    {path('M370 108L401 131V264H302',1,gray)}
  </>),
  assignment:drawing('Shaft sections at one scale',
    'The three circular sections are drawn with identical scales. The solid shaft has diameter 24 mm. The first hollow shaft has diameters 26 and 16 mm. The second has diameters 28 and 18 mm. All transmit the same torque.',198,<>
    {[24,26,28].map((d,i)=><g key={d} transform={'translate('+(76+134*i)+' 83)'}>
      {circle(0,0,d*2,wash)}
      {i>0&&circle(0,0,(14+2*i)*2,paper)}
      {axis(-59,0,59,0)}{axis(0,-62,0,61)}
      {label(0,83,i?'Ø'+d+' / Ø'+(14+2*i):'Ø24')}
    </g>)}
    {label(210,189,'Millimeters',gray,'middle',14)}
  </>)
} satisfies Figures
