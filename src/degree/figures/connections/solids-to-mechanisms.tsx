import {drawing,ink,wash,red,gray,inside,path,rect,circle,label,axis,arrow,hatch,type PairDrawings} from '../Ink'

export default {
  a:drawing('Cutter beyond the radial bearings',
    'A and B carry the shaft 300 mm apart. The blade center C lies 100 mm past B. The 600 N radial blade load acts vertically down at C.',199,<>
      {rect(20,92,364,20,wash)}
      {[48,288].map(x=><g key={x}>
      {hatch(x-14,75,28,15)}
      {hatch(x-14,114,28,15)}
      {path('M'+(x-16)+' 90h32 M'+(x-16)+' 114h32',2)}
      {path('M'+(x-18)+' 129h36v7h-36Z',1.5,ink,wash)}
      </g>)}
      {hatch(362,73,12,58)}
      {axis(10,102,401,102)}
      {label(48,62,'A')}
      {label(288,62,'B')}
      {label(391,86,'C')}
      {path('M48 142 V187 M288 142 V187 M368 137 V187 M48 180 H368',1,gray)}
      {path('M56 177 L48 180 L56 183 Z M280 177 L288 180 L280 183 Z M296 177 L288 180 L296 183 Z M360 177 L368 180 L360 183 Z',1,gray,gray)}
      {label(168,170,'300 mm')}
      {label(328,170,'100 mm')}
      {arrow(368,13,368,70,red)}

      {label(351,32,'600 N',red,'end')}
      {label(169,58,'Radial bearings')}
    </>),
  b:drawing('Indicator station on the shaft',
    'Bearing A is 300 mm to the left of B, where the indicator reads a slope of −1.50 mrad. The 450 N cutting force acts down at C, 100 mm to the right of B. The sketch shows the unloaded geometry.',199,<>
      {rect(20,92,364,20,wash)}
      {[48,288].map(x=><g key={x}>
      {hatch(x-14,75,28,15)}
      {hatch(x-14,114,28,15)}
      {path('M'+(x-16)+' 90h32 M'+(x-16)+' 114h32',2)}
      {path('M'+(x-18)+' 129h36v7h-36Z',1.5,ink,wash)}
      </g>)}
      {hatch(362,73,12,58)}
      {axis(10,102,401,102)}
      {label(48,62,'A')}
      {label(288,62,'B')}
      {label(391,86,'C')}
      {path('M48 142 V187 M288 142 V187 M368 137 V187 M48 180 H368',1,gray)}
      {path('M56 177 L48 180 L56 183 Z M280 177 L288 180 L280 183 Z M296 177 L288 180 L296 183 Z M360 177 L368 180 L360 183 Z',1,gray,gray)}
      {label(168,170,'300 mm')}
      {label(328,170,'100 mm')}
      {arrow(368,13,368,70,red)}

      {label(351,32,'450 N',red,'end')}
      {path('M218 37 H255 L274 73',1.2,inside)}
      {circle(274,73,2,inside,inside)}
      {label(209,42,'−1.50 mrad at B',inside,'end')}
    </>),
} satisfies PairDrawings
