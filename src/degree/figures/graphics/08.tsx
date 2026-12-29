import {drawing,label,path,circle,span,axis,arrow,ink,gray,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('The two measured offsets',
    'In a plane normal to the axis, a center mark gives the basic position. The measured axis is 0.03 mm to the right and 0.04 mm below it. The position requirement is given as a diameter of 0.12 mm. No radial distance has been marked.',287,<>
    {axis(38,67,365,67)}{axis(141,31,141,228)}
    {circle(141,67,7,'none',ink)}
    {label(48,48,'Basic',ink,'start')}
    {circle(237,195,5,red,red)}
    {label(247,227,'Actual',red,'start')}
    {path('M237 63V184M152 195H345',1,gray,'none','4 4')}
    {span(141,237,36,59,'+0.03 mm')}
    {path('M331 67V195M327 77L331 67L335 77M327 185L331 195L335 185',1,gray)}
    <g transform="translate(311 131) rotate(-90)">{label(0,5,'−0.04 mm')}</g>
    {label(380,72,'x',gray)}{label(124,31,'y',gray)}
    {label(211,266,'Position limit Ø0.12 mm',gray)}
  </>),
  'problem-1':drawing('A parallel axis behind its target',
    'In plan, the positive depth direction runs up the page. The hole axis appears 0.05 mm to the right and 0.12 mm behind its target. The same offset applies at both ends.',274,<>
    {axis(61,208,357,208)}
    {axis(151,19,151,239)}
    {circle(151,208,6,'none',ink)}
    {path('M151 40H221V208',1.2,gray,'none','5 4')}
    {circle(221,40,5,red,red)}
    {label(234,45,'Axis',red,'start')}
    {label(77,233,'Target')}
    {path('M70 40H139M82 40V208M78 50L82 40L86 50M78 198L82 208L86 198',1,gray)}
    <g transform="translate(82 124) rotate(-90)">{label(0,5,'0.12 mm')}</g>
    {span(151,221,252,215,'0.05 mm')}
    {arrow(301,167,301,91,gray,true,1.25)}
    {label(301,77,'Rear',gray)}
  </>)
} satisfies Figures
