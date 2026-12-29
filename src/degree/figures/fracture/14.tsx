import {drawing,arrow,axis,coil,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("A frame in series with the cracked link",
    "The observed crosshead recovery includes motion of both the compliant test frame and the specimen. An edge crack of depth a remains open while the force falls by 3.00 kN. The crack opening is exaggerated.",245,<>
    {rect(39,68,12,99)}{rect(373,68,12,99)}
    {coil(51,116,179,6)}
    {rect(179,70,194,92,wash)}
    {path('M261 69L268 113L275 69',1.8,inside,paper)}{path('M262 69H274',3,paper)}
    {axis(160,116,411,116)}
    {path('M279 70H310 M274 113H310 M303 70V113 M300 78L303 70L306 78 M300 105L303 113L306 105',1,gray)}
    {label(319,97,'a',inside)}
    {label(118,88,'Frame')}{label(276,145,'Link')}
    {path('M51 64V48H373V64',1,gray)}
    {label(212,34,'Recovery 0.225 ± 0.003 mm')}
    {label(208,193,'Unload by 3.00 kN',red)}
    {label(208,224,'Open crack · schematic',gray,'middle',14)}
  </>),
  'problem-1':drawing("Intact width in a section across the load",
    "A rectangular section starts 18 mm wide by 4 mm thick. The remaining intact material spans 12 mm of the original width. A hatched region identifies the through-thickness crack on the rest of the section.",188,<>
    {rect(48,62,288,64,wash)}
    {hatch(48,62,96,64)}
    {span(48,336,38,56,'18 mm')}
    {span(144,336,166,133,'12 mm')}
    {label(240,100,'Intact')}
    {path('M343 62H371 M343 126H371 M365 62V126 M362 70L365 62L368 70 M362 118L365 126L368 118',1,gray)}
    <g transform="translate(389 94) rotate(-90)">{label(0,0,'4 mm')}</g>
  </>),
  'assignment':drawing("Depth measured outward from the bore",
    "In a local view at the bore, the crack runs out into the link across the tensile section. The front crosses the full 5 mm thickness. A separate fracture-plane detail shows the 4.8 to 5.2 mm range of measured depth. Overall bore and link sizes are unspecified.",231,<>
    {label(99,22,'Plan view',gray)}
    {path('M32 63H182V170H32A53.5 53.5 0 0 0 32 63Z',1.65,ink,wash)}
    {path('M83 112L141 116.5L83 121',1.7,inside,paper)}
    {path('M83 113V120',4,paper)}
    {label(49,96,'Bore')}
    {arrow(130,63,130,33)}{arrow(130,170,130,200)}
    {label(97,222,'4 to 16 kN',red)}
    {path('M202 20V210',1,gray,'none','3 4')}
    {label(310,22,'Fracture plane',gray)}
    {rect(238,70,150,90,paper)}
    {rect(238,70,86.4,90,wash)}
    {hatch(324.4,70,7.2,90,4)}
    {label(282,120,'Growth',inside)}
    {path('M234 70H215 M234 160H215 M221 70V160 M218 78L221 70L224 78 M218 152L221 160L224 152',1,gray)}
    <g transform="translate(215 115) rotate(-90)">{label(0,0,'5 mm')}</g>
    {path('M238 165V181H324.4V165 M324.4 181H331.6V165',1,inside)}
    {label(303,202,'4.8 to 5.2 mm',inside)}
    {label(311,52,'Local detail',gray,'middle',14)}
  </>),
} satisfies Figures
