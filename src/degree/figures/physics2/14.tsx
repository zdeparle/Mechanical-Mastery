import {rise} from '../Plane'
import {paper,wash,green,motion,rect,drawing,label,path,circle,span,axis,arrow,hatch,ink,gray,red,inside,type Figures} from '../Ink'

export const model={edition:'f2ccc38dd85b', ...drawing('Normal incidence and the first-order spot',
  'Light of vacuum wavelength w strikes a grating of pitch d at normal incidence. The screen is parallel to the grating at distance L. The first positive order and the central spot have separation x along the screen. The angle is measured from the grating normal.',232,<>
  {hatch(334,22,10,157)}
  {Array.from({length:7},(_,i)=><g key={i}>{rect(105,22+24*i,8,12,ink,ink)}</g>)}
  {rise(78,28,52,101,'d')}
  {axis(27,112,334,112)}
  {arrow(22,112,100,112,green)}{label(48,98,'w',green)}
  {path('M109 112H334M109 112L334 48',2,red)}
  {path('M170 112A61 61 0 0 0 167.69 95.31',1.6)}
  {label(184,106,'θ')}{circle(334,112,4,ink)}{circle(334,48,4,red)}
  {rise(373,48,112,345,'x')}
  {label(286,43,'+1',red)}{label(289,139,'0')}
  {span(109,334,211,181,'L')}{label(107,16,'grating')}
</>)}

export default {
  assignment:drawing('Scale, exit pupil and detector',
    'Three details at independent scales show a grating with 40 µm period, a circular exit pupil 3 mm across located 30 mm from the image, and a detector with 4 µm sampling pitch. Magnification magnitude is 0.50.',231,<>
    {[21,61,101].map(x=><g key={x}>{rect(x,66,20,74,wash,ink)}</g>)}
    {span(21,61,48,62,'40 µm')}
    {arrow(20,161,110,161,motion)}{label(67,182,'0.30 m/s',motion)}
    {path('M168 46V83M168 123V160M151 46H168M151 160H168',3)}
    {rise(185,83,123,169,'3 mm',6)}
    {path('M261 46V160',2,ink)}
    {span(168,261,179,162,'30 mm')}
    {Array.from({length:4},(_,i)=><g key={i}>{rect(291+i*25,66,25,74,i%2?wash:paper,ink)}</g>)}
    {span(316,341,48,62,'4 µm')}
    {label(68,216,'scale')}{label(211,216,'pupil to image')}{label(341,216,'detector')}
  </>),
  'example-1':drawing('Single slit and observation plane',
    'Plane illumination of wavelength 500 nm travels toward a slit 0.10 mm wide. The screen stands 2 m beyond the slit. An arbitrary observation point P is shown off axis, with no diffraction pattern or minimum marked. The width is exaggerated.',251,<>
    {hatch(122,20,12,75)}{hatch(122,157,12,52)}
    {path('M365 20V209',3)}
    {axis(23,126,382,126)}
    {[29,52,75].map(x=><g key={x}>{path('M'+x+' 58V191',1.7,inside)}</g>)}
    {arrow(25,126,115,126,inside)}
    {path('M131 95H172M131 157H172M165 95V157M162 104L165 95L168 104M162 148L165 157L168 148',1.1,gray)}
    {label(177,116,'0.10 mm',ink,'start')}
    {label(64,34,'500 nm',inside)}
    {circle(365,59,4,inside,inside)}
    {label(379,64,'P',inside,'start')}
    {label(349,40,'Screen',ink,'end')}
    {span(128,365,234,214,'2 m')}
    {label(61,224,'NTS',gray)}
  </>),
  'example-2':drawing('A short length of a many-slit mask',
    'Viewed face-on, the mask has parallel clear apertures, each 2 μm wide. Dotted centerlines in two adjacent apertures stand 4 μm apart. Hatch marks show opaque material. Light arrives normal to the page.',260,<>
    {[17,101,185,269,353].map(x=><g key={x}>{hatch(x,86,42,115,9)}</g>)}
    {[164,248].map(x=><g key={x}>{axis(x,56,x,210)}</g>)}
    {span(164,248,43,59,'4 μm')}
    {span(143,185,236,206,'2 μm')}
    {label(305,233,'Opaque',gray)}
    {path('M290 200V210L301 215',1,gray)}
  </>),
  'example-3':drawing('An ideal decoder cycle',
    'Two ideal square channels in quadrature are plotted against scale position over one 20 μm cycle and a little on either side. In this illustrative forward convention the A channel leads B. The traces are a reference pattern, separate from the measured run.',235,<>
    {label(210,28,'Forward reference pattern')}
    {path('M49 88H90V53H222V88H354',2.3,inside)}
    {path('M49 153H156V118H288V153H393',2.3,red)}
    {path('M354 88V53H393',2.3,inside)}
    {label(26,76,'A',inside)}{label(26,141,'B',red)}
    {path('M90 88V173M354 88V173',1,gray,'none','4 4')}
    {span(90,354,209,173,'20 μm')}
  </>)
} satisfies Figures
