import {drawing,ink,paper,wash,red,gray,green,inside,path,rect,circle,label,arrow,type PairDrawings} from '../Ink'

export default {
  a:drawing('Water through the driven pump',
    'An inlet and an outlet of equal area share a centerline. The shaft delivers 400 W. The water flows at 2.00 L/s and leaves with its specific enthalpy 150 J/kg higher.',211,<>
      {path('M65 104 H354 V142 H65 Z',1.6,ink,wash)}
      {circle(209,123,57,wash)}
      {rect(201,42,16,45,paper)}
      {path('M194 55 H224 V66 H194 Z',1.6,ink,wash)}
      {circle(209,123,37,paper,gray)}
      {circle(209,123,10,wash)}
      {[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+' 209 123)'}>{path('M219 123 Q236 120 229 93',2,ink)}</g>)}
      {arrow(209,11,209,38,red)}
      {label(227,29,'400 W',red,'start')}
      {label(193,29,'Shaft',ink,'end')}
      {arrow(16,123,136,123,green)}
      {arrow(283,123,403,123,green)}
      {label(83,90,'2.00 L/s',green)}
      {label(84,166,'Inlet')}
      {label(334,90,'Outlet')}
      {label(338,166,'+150 J/kg',inside)}
      {label(335,191,'Enthalpy rise',inside)}
    </>),
  b:drawing('Two sections of the rising pipe',
    'Water rises 2.00 m between measurement sections. The speed increases from 1.00 to 4.00 m/s. The static pressure at the upper section is 48.0 kPa lower.',220,<>
      {path('M33 132 H124 Q136 132 148 120 L210 52 Q225 35 242 35 H333 V55 H245 Q238 55 226 69 L166 145 Q145 172 124 172 H33 Z',1.8,ink,wash)}
      {path('M33 132 V172 M333 35 V55',2.5)}
      {arrow(14,152,114,152,green)}
      {arrow(251,45,355,45,green)}
      {label(68,105,'1.00 m/s',green)}
      {label(290,24,'4.00 m/s',green)}
      {path('M68 152 V125 M298 45 V83 H267',1.6)}
      {circle(68,152,3,paper)}
      {circle(298,45,3,paper)}
      {label(68,80,'Inlet')}
      {label(288,107,'Outlet')}
      {path('M365 45 H396 M179 152 H396 M388 45 V152',1,gray)}
      {path('M385 54 L388 45 L391 54 Z M385 143 L388 152 L391 143 Z',1,gray,gray)}
      {label(374,137,'2.00 m',ink,'end')}
      {label(210,203,'Static pressure fall 48.0 kPa',inside)}
    </>),
} satisfies PairDrawings
