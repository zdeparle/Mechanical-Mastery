import {drawing,label,path,rect,circle,span,axis,arrow,paper,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Intercepts across two cubic cells',
    'A cubic lattice with cell length a in an axonometric view. The indicated plane meets the x-axis at one cell edge and the y-axis at two. Its upright edges are parallel to z. The second y interval is marked at the same scale as the first.',341,<>
    {path('M153 174L69 210M153 174L321 246M153 174V66.669M153 66.669L69 102.669M153 66.669L321 138.669',1.2,gray,'none','6 4')}
    {path('M69 210V102.669L321 138.669V246Z',1.8,inside,wash)}
    {path('M153 174L69 210M153 174L321 246M153 174V66.669M237 210V102.669',1,gray,'none','6 4')}
    {arrow(69,210,23.5,229.5,gray,true,1.4)}
    {arrow(321,246,390.3,275.7,gray,true,1.4)}
    {arrow(153,66.669,153,21,gray,true,1.4)}
    {circle(69,210,4,red,red)}{circle(321,246,4,red,red)}{circle(237,210,3,paper,gray)}
    {label(58,196,'a',red)}{label(245,204,'a',gray)}{label(333,234,'2a',red)}
    {label(18,250,'x',gray)}{label(396,296,'y',gray)}{label(173,29,'z',gray)}
    {label(135,170,'O',gray)}
    {path('M279 135L305 69H370',1.1,inside)}
    {label(326,50,'Plane',inside)}
    {label(194,319,'Cubic edge a')}
  </>),
  'problem-1':drawing('Opposite corners of one face',
    'The square shown is one face of a cubic cell. Its edge is 0.400 nm. The required length is the diagonal between opposite corners of this face. The far corner through the cube is not involved.',271,<>
    {rect(119,24,182,182,wash)}
    {path('M119 206L301 24',2.2,inside)}
    {circle(119,206,4,inside,inside)}{circle(301,24,4,inside,inside)}
    {label(102,209,'A',inside)}{label(322,30,'B',inside)}
    {span(119,301,250,215,'0.400 nm')}
    {path('M119 192H133V206',1,gray)}
  </>),
  'problem-4':drawing('Angle read by the detector',
    'The incident ray travels horizontally to the right. A straight dashed line continues this direction. The detector is 44.0° above this line. Short parallel segments show the reflecting planes. The glancing angle is unmarked.',275,<>
    {path('M50 244.165L368 115.685M50 263.165L368 134.685',1.6,gray)}
    {axis(168,196.49,397,196.49)}
    {arrow(24,196.49,168,196.49,inside)}
    {arrow(168,196.49,335.606,34.634,inside)}
    {path('M244 196.49A76 76 0 0 0 222.67 143.698M231.7 155L290 116',1.3,red)}
    {label(331,110,'2θ = 44.0°',red)}
    {label(88,174,'Incident',inside)}
    {label(266,31,'Detector',inside,'end')}
    <g transform="translate(342 28.45) rotate(-44)">{rect(-6,-19,12,38,wash)}</g>
    {label(298,247,'Crystal planes',gray)}
    {path('M321 153.65L369 222H338',1.1,gray)}
  </>)
} satisfies Figures
