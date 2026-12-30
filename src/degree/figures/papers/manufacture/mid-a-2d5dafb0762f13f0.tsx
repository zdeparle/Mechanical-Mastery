import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

export default {
  1:drawing("Outside turning about the pilot axis",
    "In an exaggerated end view the forging center is to the left of the pilot axis. The final diameter is centered on the pilot. The offset is at most 0.45 mm. The largest finished diameter is 64.10 mm. Neither radius is to scale.", 244, <>
    {circle(151,114,97,wash)}{circle(177,114,62,paper,inside,2)}
    {axis(24,114,265,114)}{axis(151,9,151,219)}{axis(177,38,177,192)}
    {circle(151,114,4,ink)}{circle(177,114,4,inside,inside)}
    {path('M151 112L121 75H52V36',1,gray)}{label(52,28,'Raw axis')}
    {path('M177 114L231 153H281',1,inside)}{label(290,159,'Pilot axis',inside,'start')}
    {path('M221 70L251 39H275',1,inside)}{label(285,44,'Ø64.10 mm',inside,'start')}
    {label(291,201,'Offset ≤ 0.45 mm')}{label(210,231,'Offset exaggerated',gray)}
  </>),
  2:drawing("Web, junction and feed reservoir",
    "The only connection from the reservoir to the junction passes through the neck. The thin web extends from the junction. Labels are predicted freezing-completion times and shapes are schematic.", 214, <>
    {path('M26 157H197V125H215V91H177V22H310V91H271V125H292V193H197V177H26Z',1.7,ink,wash)}
    {path('M215 91H271 M215 125H271 M197 157V177',1,gray,'none','5 4')}
    {label(244,49,'Reservoir')}{label(244,74,'126 s')}
    {label(243,152,'Junction')}{label(243,177,'95 s')}
    {path('M271 108H315',1,gray)}{label(358,101,'Neck')}{label(358,125,'72 s')}
    {label(97,145,'Thin web')}{label(97,200,'30 s')}
  </>),
  3:drawing("Compression between flat dies",
    "An initial billet of area 500 mm² stands 60 mm high between parallel dies. The dashed guide marks the final contact plane at 40 mm height. No final diameter is shown.", 229, <>
    {rect(112,55,194,132,wash)}
    {hatch(86,42,246,13)}{hatch(86,187,246,13)}
    {path('M94 99H328',1.5,inside,'none','5 4')}
    {arrow(209,13,209,41)}{label(210,150,'500 mm²')}{label(209,83,'Initial')}
    {path('M104 55H53V187H83 M317 99H367V187H337',1,gray)}
    {label(53,128,'60 mm')}{label(365,147,'40 mm',inside)}
    {label(210,220,'Dashed line at end of stroke',inside)}
  </>),
  4:drawing("Through-bend angle and tangent lengths",
    "The first 42 mm straight leads into a 120° turn, followed by a 28 mm straight. The metal is 2.0 mm thick around the 3.0 mm inside radius. Short transverse ticks separate the curved portion from each straight.", 267, <>
    {path('M43 196H232A22.5 22.5 0 0 0 251.486 162.25L188.486 53.131L180.691 57.631L243.691 166.75A13.5 13.5 0 0 1 232 187H43Z',1.7,ink,wash)}
    {path('M232 181V202 M238.495 169.75L256.68 159.25',1,inside)}
    {span(43,232,236,206,'42 mm')}
    <g transform="translate(188.486 53.131) rotate(60)">{span(0,126,-30,-1,'28 mm')}</g>
    {path('M71 197V163H96 M238.75 185.191L207 128H146',1,gray)}
    {label(106,168,'2.0 mm',ink,'start')}{label(139,133,'R 3.0 mm',ink,'end')}
    {arrow(336,134,397,134,ink,true)}{arrow(336,134,305.5,81.172,ink,true)}
    {path('M372 134A36 36 0 0 0 318 102.823',1,inside)}{label(353,77,'120°',inside)}{label(348,161,'Turn',gray)}
  </>),
  5:drawing("Incoming layer and outgoing chip",
    "Each rectangular section is viewed along the local motion. Widths are 5.0 and 6.0 mm. Thicknesses are 0.20 and 0.40 mm respectively. Thickness is enlarged in both views.", 210, <>
    {rect(27,91,150,14,wash)}{rect(216,84,180,28,wash)}
    {span(27,177,62,85,'5.0 mm')}{span(216,396,62,78,'6.0 mm')}
    {label(102,138,'0.20 mm')}{label(306,138,'0.40 mm')}
    {label(102,27,'In · 3.0 m/s',green)}{label(306,27,'Out · ?',inside)}
    {label(210,188,'Thickness enlarged',gray)}
  </>),
  6:drawing("Drill point and cutting corners",
    "The point starts 2.0 mm above an 18 mm plate. At exit both full-diameter corners are 1.0 mm below the plate. The included angle between lips is 120° and the diameter is 10 mm. Section views share a scale.", 304, <>
    {rect(21,110,141,108,wash)}{rect(257,110,37,108,wash)}{rect(354,110,44,108,wash)}
    {path('M62 43V80.679L92 98L122 80.679V43',1.9)}
    {path('M294 64V224L324 241.321L354 224V64',1.8)}
    {axis(92,38,92,226)}{axis(324,45,324,259)}
    {span(62,122,34,42,'10 mm')}
    {path('M76.412 89A18 18 0 0 1 107.588 89',1,inside)}
    {label(92,71,'120°',inside)}
    {path('M95 98H163V110 M355 224H385V218',1.2,gray)}
    {label(177,89,'2.0 mm')}{label(381,249,'1.0 mm')}
    {path('M166 110H208V218H166',1,gray)}{label(208,170,'18 mm')}
    {label(92,276,'Start')}{label(324,276,'End')}
  </>),
  9:drawing("Reservoir in axial section",
    "A cylindrical reservoir is as tall as it is wide. Both sides in this axial cut and the top face touch the mold. The bottom joins the casting. The diameter D is unknown.", 230, <>
    {hatch(76,51,234,12)}{hatch(76,63,57,120)}{hatch(253,63,57,120)}
    {path('M76 207V183H133V63H253V183H310V207',1.5,ink,wash)}
    {path('M133 183H253',1.2,inside,'none','5 4')}
    {axis(193,51,193,185)}
    {span(133,253,32,48,'D')}
    {path('M314 63H359V183H314',1,gray)}{label(359,129,'D')}
    {label(194,116,'Reservoir')}{label(193,205,'Casting',inside)}{label(57,39,'Mold')}
  </>),
  11:drawing("Projection axes for the shear model",
    "With the cutting force to the right and the thrust upward, the positive shear direction lies 30° below the cutting axis. Arrow lengths for the two forces are proportional. The slanted line marks direction only.", 221, <>
    {arrow(87,98,297,98)}{arrow(87,98,87,28)}
    {arrow(87,98,258.473,197,inside,true,1.8)}
    {path('M164 98A77 77 0 0 1 153.684 136.5',1,gray)}
    {label(194,132,'30°')}{label(40,53,'240 N',red)}{label(284,80,'720 N',red)}
    {label(262,186,'Shear direction',inside,'start')}
  </>),
  12:drawing("Feed travel and engaged length",
    "The cutting interval spans 160 mm along the feed line. Approach and overtravel together contribute another 20 mm. The split between them is illustrative. Return and indexing take a separate 12 s.", 177, <>
    {rect(53,58,312,44,wash)}{arrow(33.5,80,384.5,80,motion)}{label(205,46,'160 mm cut')}
    {path('M33.5 59V116H53V107 M365 107V116H384.5V59',1,gray)}
    {label(206,138,'Approach + overtravel 20 mm')}
    {label(205,160,'Return and index 12 s',gray)}{label(59,30,'Feed',motion)}
  </>),
} satisfies Record<number,Drawing>
