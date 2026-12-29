import {drawing,arrow,axis,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("A pin through three lugs",
    "A transverse pin passes through an inner lug between two outer lugs. Dashed lines identify the two possible shear planes, each 50 mm². A single 14 kN force is applied to the central lug. Sharing remains unknown.",228,<>
    {path('M63 48H243V84H113V146H243V182H63Z',1.65,ink,wash)}
    {hatch(155,91,179,48)}
    {rect(182,35,36,160,paper)}
    {rect(173,23,54,12,wash)}
    {axis(200,13,200,205)}
    {[87.5,142.5].map(y=><g key={y}>{path(`M130 ${y}H278`,1.9,inside,'none','5 4')}</g>)}
    {arrow(335,115,408,115)}
    {label(371,99,'14 kN',red)}
    {arrow(62,115,11,115)}
    {label(96,34,'Fork',gray)}
    {label(328,56,'Plane 1',inside)}
    {label(328,185,'Plane 2',inside)}
    {path('M278 87.5L301 64 M278 142.5L301 166',1,inside)}
    {label(210,217,'Pin section · schematic',gray,'middle',14)}
  </>),
  'example-3':drawing("A ligament cut oblique to the load",
    "The cut through a tension member is shown in side view. The normal to the ligament is inclined 30° above the tensile axis. The measured 80 mm² belongs to the inclined face. Opposite axial forces are each 18 kN.",221,<>
    {rect(78,57,264,114)}
    {axis(15,114,405,114)}
    {path('M177.091 57L242.909 171',2.6,inside)}
    {arrow(78,114,11,114)}{arrow(342,114,409,114)}
    {label(42,98,'18 kN',red)}{label(379,98,'18 kN',red)}
    {arrow(210,114,313.923,54,inside,true,1.8)}
    {label(327,40,'Normal',inside)}
    {path('M253 114A43 43 0 0 0 247.24 92.5',1.25,inside)}
    {label(274,105,'30°',inside)}
    {path('M145 145H174L210 114',1,inside)}
    {label(139,151,'Cut',inside,'end')}
    {label(210,203,'Actual ligament area 80 mm²')}
  </>),
  'assignment':drawing("Reconstructing the final ligament",
    "The section is 30 mm wide by 5 mm thick. A progressive region extends across 18 to 21 mm of width. The hatched band marks the uncertainty in its extent through the full thickness. The remaining face is dimpled.",205,<>
    {rect(36,74,312,52,paper)}
    {rect(36,74,187.2,52,wash)}
    {hatch(223.2,74,31.2,52)}
    {label(126,106,'Progressive')}{label(301,106,'Dimpled',ink,'middle',15)}
    {path('M36 66V38H223.2V66 M223.2 38H254.4V66',1,inside)}
    {label(147,28,'18 to 21 mm',inside)}
    {span(36,348,175,133,'30 mm')}
    {path('M355 74H377 M355 126H377 M370 74V126 M367 82L370 74L373 82 M367 118L370 126L373 118',1,gray)}
    <g transform="translate(394 100) rotate(-90)">{label(0,0,'5 mm')}</g>
    {label(210,197,'Front position schematic',gray,'middle',14)}
  </>),
} satisfies Figures
