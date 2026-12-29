import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Displacement data at three vertices",
    "Node 1 is at the origin, node 2 is 40 mm to the right and node 3 is 20 mm up. Pairs of horizontal and vertical motions in mm are shown beside the undeformed triangle.",259,<>
    {path('M78 176H318L78 56Z',1.8,ink,wash)}
    {[ [78,176], [318,176], [78,56] ].map(([x,y],i)=><g key={i}>{circle(x,y,4,ink,ink)}</g>)}
    {label(61,183,'1')}{label(334,182,'2')}{label(63,51,'3')}
    {label(104,198,'(0, 0)',inside)}
    {label(351,157,'(0.040, 0)',inside)}
    {label(165,43,'(0.010, −0.005)',inside)}
    {span(78,318,226,208,'40 mm')}
    {path('M34 56H53 M34 176H53 M39 56V176 M36 64L39 56L42 64 M36 168L39 176L42 168',1,gray)}
    <g transform="translate(23 116) rotate(-90)">{label(0,0,'20 mm')}</g>
    {label(340,56,'(u, v) in mm',inside)}
    {arrow(301,110,348,110,gray,true,1.2)}{arrow(301,110,301,89,gray,true,1.2)}
    {label(362,116,'x',gray)}{label(289,101,'y',gray)}
  </>),
  'problem-1':drawing("Numbering on an oblique triangle",
    "At equal scales on both axes, vertex 1 is at (1,1), vertex 2 at (7,3) and vertex 3 at (3,7) mm. The order follows the node numbers.",256,<>
    {Array.from({length:7},(_,i)=><g key={i}>
     {path(`M${93+26*i} 21V224 M67 ${198-26*i}H275`,.8,gray,'none','2 6')}
    </g>)}
    {arrow(67,224,298,224,gray,true,1.3)}{arrow(67,224,67,14,gray,true,1.3)}
    {label(314,229,'x, mm',gray,'start')}{label(53,22,'y',gray)}{label(51,238,'0',gray)}
    {path('M93 198L249 146L145 42Z',1.7,ink,wash)}
    {[[93,198],[249,146],[145,42]].map(([x,y],i)=><g key={i}>{circle(x,y,4,ink,ink)}</g>)}
    {label(112,188,'1',inside)}{label(223,142,'2',inside)}{label(150,73,'3',inside)}
    {label(146,215,'(1, 1)')}{label(271,150,'(7, 3)',ink,'start')}{label(165,33,'(3, 7)',ink,'start')}
  </>),
  'problem-2':drawing("A sample point inside the triangle",
    "A right triangle has vertices at (0,0), (20,0) and (0,10) mm. The point lies 5 mm to the right and 4 mm above the first vertex, measured along the coordinate axes.",222,<>
    {path('M77 151H337L77 21Z',1.65,ink,wash)}
    {[[77,151],[337,151],[77,21]].map(([x,y],i)=><g key={i}>{circle(x,y,4,ink,ink)}</g>)}
    {path('M77 99H142V151',1,inside,'none','5 4')}{circle(142,99,4,inside,inside)}
    {path('M146 99L217 42H246',1.1,inside)}
    {label(256,47,'(5, 4) mm',inside,'start')}
    {label(77,176,'1')}{label(337,176,'2')}{label(60,24,'3')}
    {span(77,337,206,180,'20 mm')}
    {path('M34 21H49 M34 151H66 M39 21V151 M36 29L39 21L42 29 M36 143L39 151L42 143',1,gray)}
    <g transform="translate(23 86) rotate(-90)">{label(0,0,'10 mm')}</g>
  </>),
  'assignment':drawing("Interior node in a four-element patch",
    "A rectangle spans 60 mm in x and 40 mm in y. Lines join each corner to the free interior node at (24,15) mm. The four corner motions are prescribed.",253,<>
    {rect(83,31,252,168)}
    {path('M83 31L183.8 136L335 31 M83 199L183.8 136L335 199',1.4)}
    {[[83,31],[335,31],[335,199],[83,199]].map(([x,y],i)=><g key={i}>{rect(x-4,y-4,8,8,ink)}</g>)}
    {circle(183.8,136,4.5,paper,inside,2)}
    {path('M191 136H233',1.2,inside)}
    {label(240,141,'(24, 15)',inside,'start')}
    {label(210,22,'Corners prescribed',gray,'middle',15)}
    {label(69,218,'O')}
    {span(83,335,242,208,'60 mm')}
    {path('M39 31H72 M39 199H72 M44 31V199 M41 39L44 31L47 39 M41 191L44 199L47 191',1,gray)}
    <g transform="translate(29 115) rotate(-90)">{label(0,0,'40 mm')}</g>
    {arrow(364,182,364,145,gray,true,1.2)}{arrow(364,182,399,182,gray,true,1.2)}
    {label(364,134,'y',gray)}{label(404,202,'x',gray)}
  </>),
} satisfies Figures
