import {drawing, ink, wash, red, gray, green, motion, path, rect, label, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Prescribed boundary-layer profile",
    "Moving away from the fixed wall along y, normalized speed u/U increases linearly from zero to one at y = δ. The profile is uniform beyond δ.", 220, <>
    {hatch(43,174,335,11)}
    {arrow(99,174,99,17,gray,true,1.4)}{label(77,27,'y')}
    {path('M99 174L293 65V16',2.2,red)}
    {path('M99 65H293V174',1,gray,'none','5 4')}
    {[.25,.5,.75,1].map(f=><g key={f}>
     {arrow(99,174-109*f,99+194*f,174-109*f,green,true,1.5)}
    </g>)}
    {arrow(99,34,293,34,green,true,1.5)}
    {label(75,71,'δ')}{label(98,207,'0')}{label(293,207,'1')}{label(364,207,'u/U',gray)}
  </>),
  'example-2': drawing("Length measured along the stream",
    "Plan view of one plate face. The stream at 8 m/s travels right along the 0.40 m dimension. The width perpendicular to flow is 0.50 m.", 263, <>
    {rect(144,47,152,190,wash,ink)}
    {path('M144 47V237',3,red)}
    {span(144,296,26,46,'0.40 m')}
    {path('M296 47H325M296 237H325M320 47V237',1,gray)}
    {path('M320 47l-3 9h6ZM320 237l-3 -9h6Z',1,gray,gray)}
    {label(329,147,'0.50 m',ink,'start',15)}
    {[94,142,190].map(y=><g key={y}>{arrow(29,y,128,y,motion)}</g>)}
    {label(78,75,'8 m/s',motion)}
    {label(220,148,'One face')}{label(87,226,'Flow',motion)}
  </>),
  'assignment': drawing("Four strips in the wake survey",
    "A two-dimensional wake is sampled across four adjacent strips each 0.020 m wide. Downstream mean speeds in order are 9, 7, 7 and 9 m/s. Outside the wake and upstream the speed is 10 m/s. The span into the page is 0.50 m.", 247, <>
    {rect(202,60,133,128,wash,wash)}
    {[60,92,124,156,188].map(y=><g key={y}>
     {path('M196 '+y+'H349',1,gray,'none','4 4')}
    </g>)}
    {[10,9,7,7,9,10].map((u,i)=><g key={i}>
     {arrow(203,44+32*i,203+12*u,44+32*i,green,true,1.6)}
     {label(364,50+32*i,String(u))}
    </g>)}
    {[60,124,188].map(y=><g key={y}>{arrow(15,y,135,y,motion)}</g>)}
    {label(76,37,'10 m/s',motion)}{label(364,23,'m/s',gray)}
    {path('M161 92H182 M161 124H182 M171 92V124',1.25,gray)}
    {label(115,113,'0.020 m')}
    {label(212,235,'Span into page 0.50 m',gray)}
  </>),
} satisfies Figures
