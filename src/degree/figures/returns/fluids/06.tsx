import {drawing,type PairDrawings,ink,wash,green,path,label,arrow} from '../../Ink'

export default {
  a:drawing('Three free-jet directions',
    'A jet flows to the right along positive x. A fixed splitter sends half of the mass upward and half downward along the y axis at equal exit speeds. The arrows represent flow only.',250,<>
      {path('M240 125 Q291 111 291 48 H308 V202 H291 Q291 139 240 125 Z',1.7,ink,wash)}
      {path('M31 112 H201 Q266 112 266 47 M31 138 H201 Q266 138 266 203',1.6,green,'none','6 4')}
      {arrow(39,125,179,125,green,true,2.4)}
      {arrow(266,70,266,17,green,true,2.4)}
      {arrow(266,180,266,233,green,true,2.4)}
      {label(111,97,'inlet  +x',green,'middle',18)}
      {label(248,38,'half  +y',green,'end',18)}
      {label(248,225,'half  −y',green,'end',18)}
      {label(360,130,'fixed',ink,'middle',17)}
    </>),
  b:drawing('Free jet at a fixed deflector',
    'The entering stream points right with velocity (+12, 0) m/s. The full 2.5 kg/s leaves up and to the left at (−8, +6) m/s. The arrows show velocities using one scale, with x right and y up.',238,<>
      {path('M253 201 Q370 201 370 126 Q370 79 299 45 L310 29 Q389 68 389 126 Q389 219 253 219 Z',1.6,ink,wash)}
      {path('M45 174 H261 Q339 174 339 128 Q339 99 294 71',1.3,green,'none','5 5')}
      {arrow(104,174,224,174,green,true,2.4)}
      {arrow(294,71,214,11,green,true,2.4)}
      {label(163,152,'(+12, 0) m/s',green,'middle',18)}
      {label(209,39,'(−8, +6) m/s',green,'end',18)}
      {label(154,207,'2.5 kg/s',ink,'middle',17)}
      {arrow(42,107,42,52,ink,true,1.4)}{arrow(42,107,99,107,ink,true,1.4)}
      {label(24,57,'y',ink,'middle',17)}{label(116,113,'x',ink,'middle',17)}
    </>)
} satisfies PairDrawings
