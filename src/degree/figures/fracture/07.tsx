import {drawing,arrow,label,path,rect,span,gray,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Edge depth and the stress cycle",
    "A crack runs 2 mm inward from a free edge. Tension acts across it. The separate cycle sketch shows a minimum of 30 MPa and maximum of 150 MPa. Opening and timing are schematic.",219,<>
    {rect(34,54,134,106,wash)}
    {path('M33 102L94 107L33 112',1.7,inside,paper)}
    {path('M33 103V111',3,paper)}
    {span(34,94,84,98,'2 mm')}
    {[54,102,150].map(x=><g key={x}>{arrow(x,54,x,24,red,false,1.5)}{arrow(x,160,x,190,red,false,1.5)}</g>)}
    {path('M197 14V195 M222 49V164H402',1,gray)}
    {path('M222 59H392 M222 143H392',1,gray,'none','4 4')}
    {path('M235 143L274 59L313 143L352 59L391 143',1.9,red)}
    {label(295,41,'150 MPa',red)}{label(312,184,'30 MPa',red)}
    {label(210,209,'Opening and timing schematic',gray,'middle',14)}
  </>),
  'problem-2':drawing("Cyclic opening of a central crack",
    "The crack spans 8 mm between internal tips, normal to the remote tensile axis. Stress rises from 20 to 120 MPa over each loading part of the cycle. Crack opening is exaggerated.",203,<>
    {rect(55,56,310,90,wash)}
    {[84,147,210,273,336].map(x=><g key={x}>
     {arrow(x,56,x,30,red,false,1.5)}{arrow(x,146,x,172,red,false,1.5)}
    </g>)}
    {label(210,20,'20 to 120 MPa',red)}
    {path('M143 111Q210 103 277 111Q210 119 143 111Z',1.6,inside,paper)}
    {span(143,277,86,106,'8 mm')}
    {label(210,195,'Crack opening exaggerated',gray,'middle',14)}
  </>),
} satisfies Figures
