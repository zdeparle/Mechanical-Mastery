import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Offset pilot inside the finish bore",
    "A section normal to the parallel axes. The finish circle is centered at F. The pilot center P can sit 0.35 mm to its right. The pilot diameter is 48.4 ± 0.4 mm, against a finished diameter of 50.00 to 50.03 mm. Stock and offset are exaggerated.", 246, <>
    {circle(128,117,101,wash,ink,2)}
    {circle(153,117,63,paper,red,2)}
    {axis(19,117,241,117)}
    {path('M128 107V127 M153 107V127 M123 117H133 M148 117H158',1.5)}
    {label(122,99,'F')}{label(157,99,'P',red)}
    {path('M191 38H242 M210 90L235 78H246 M140.5 139V159L203 187H240',1,gray)}
    {path('M128 132V145 M153 132V145 M128 139H153',1)}
    {label(253,30,'Finish',ink,'start')}{label(253,51,'50.00 to 50.03 mm',ink,'start',15)}
    {label(253,86,'Pilot',red,'start')}{label(253,108,'48.4 ± 0.4 mm',ink,'start')}
    {label(253,174,'Offset up to',ink,'start')}{label(253,196,'0.35 mm',ink,'start')}
    {label(357,232,'NTS',gray)}
  </>),
  'example-3': drawing("Build on both working faces",
    "The nominal bare width x runs between two uncoated faces. Plating adds a layer of 0.009 to 0.015 mm on each side. The 14.990 to 15.030 mm finished width includes both layers. Coating thickness is exaggerated.", 220, <>
    {rect(89,70,242,75,wash,ink)}
    {hatch(67,70,22,75)}{hatch(331,70,22,75)}
    {path('M67 70V145M353 70V145',2.7,red)}
    {path('M78 60V25H104 M342 60V25H316',1,gray)}
    {label(210,29,'0.009 to 0.015 mm')}{label(210,51,'on each face',red)}
    {span(89,331,118,81,'Bare width x')}
    {span(67,353,190,149,'14.990 to 15.030 mm')}
    {label(388,210,'NTS',gray)}
  </>),
} satisfies Figures
