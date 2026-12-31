import {drawing,ink,paper,wash,gray,green,inside,path,circle,label,axis,arrow,type PairDrawings} from '../Ink'

export default {
  a:drawing('Face of the oval outlet',
    'An end view of the hood opening. The origin is its center. The horizontal semiaxis is 60 mm and the vertical semiaxis is 25 mm.',222,<>
      {path('M66 118 A144 60 0 1 1 354 118 A144 60 0 1 1 66 118 Z',2,ink,wash)}
      {axis(30,118,386,118)}
      {axis(210,198,210,19)}
      {arrow(363,118,390,118,ink,true,1.5)}
      {arrow(210,46,210,15,ink,true,1.5)}
      {label(401,124,'x')}
      {label(225,23,'y')}
      {circle(210,118,3,ink)}
      {label(194,141,'O')}
      {path('M220 58 H371 M362 118 H371 M365 58 V118',1,gray)}
      {path('M362 66 L365 58 L368 66 Z M362 110 L365 118 L368 110 Z',1,gray,gray)}
      {label(335,45,'25 mm',inside)}
      {path('M210 181 V208 M354 126 V208 M210 202 H354',1,gray)}
      {path('M218 199 L210 202 L218 205 Z M346 199 L354 202 L346 205 Z',1,gray,gray)}
      {label(282,193,'60 mm',inside)}
      {label(29,40,'Hood opening',ink,'start')}
    </>),
  b:drawing('Air paths through the drying hood',
    'Seen from in front of the oval outlet, a 24.0 g/s supply feeds the hood on the left. The oval discharges toward the viewer. A side vent also carries air out.',193,<>
      {path('M116 18 H284 V79 H365 V115 H284 V173 H116 V115 H34 V79 H116 Z',1.8,ink,wash)}
      {path('M116 79 V115 M284 79 V115',1,gray,'none','5 5')}
      {arrow(14,97,121,97,green)}
      {label(59,64,'24.0 g/s',green)}
      {path('M128 97 A72 30 0 1 1 272 97 A72 30 0 1 1 128 97 Z',2,ink,paper)}
      {circle(200,97,10,paper,green)}
      {circle(200,97,3,green,green)}
      {label(200,48,'Oval outlet')}
      {label(200,155,'Out of page',green)}
      {arrow(298,97,396,97,green)}
      {label(348,64,'Side vent',green)}
    </>),
} satisfies PairDrawings
