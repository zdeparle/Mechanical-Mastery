import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

export default {
  2:drawing("Inverted tube over an open pool",
    "Liquid is continuous from the pool into the open lower end of the tube. The enclosed gas is at 29 kPa absolute and the surrounding air is at 96 kPa absolute. The rise h is unknown.", 227, <>
    {path('M35 115V193H388V115',1.8)}
    {path('M36 145H154V70H260V145H387V192H36Z',.8,green,wash)}
    {path('M154 172V24H260V172',2)}
    {path('M260 70H317V145',1,gray)}
    {label(207,54,'29 kPa')}{label(317,113,'h',red)}{label(89,121,'96 kPa')}
    {label(215,211,'Absolute pressures · NTS',gray)}
  </>),
  3:drawing("Upper edge below the surface",
    "Water covers the inclined hatch. The upper edge is 0.50 m vertically below the free surface. The hatch extends 1.50 m down a slope at 30° to horizontal. Its resultant is unmarked.", 242, <>
    {path('M37 36H387',2,green)}{path('M95 81L344 224',2)}
    {path('M121 96L276.8846 186',9)}{path('M121 96L276.8846 186',5,wash)}
    {path('M121 96H355M121 96H58V36M178 96A57 57 0 0 1 170.36 124.5',1,gray)}
    {label(58,73,'0.50 m')}{label(203,121,'30°')}
    <g transform="translate(121 96) rotate(30)">{span(0,180,46,8,'1.50 m')}</g>
    {label(282,26,'Free surface',green)}
  </>),
  5:drawing("Ports beside a moving piston",
    "The chamber volume increases at 0.018 m³/s. The fixed inlet supplies 0.050 kg/s. The other port discharges an unknown mass rate. The moving face is impermeable. Port positions are schematic.", 200, <>
    {path('M47 86H136V48H322 M47 103H136V119H47 M47 136H136V161H322',2)}
    {rect(264,49,18,111,wash,ink)}{hatch(264,49,18,111)}
    {rect(282,99,107,10,wash)}
    {arrow(47,94,120,94,green)}{label(73,70,'0.050 kg/s',green)}
    {arrow(120,127,47,127,green)}{label(89,161,'Exit ?',red)}
    {arrow(286,74,380,74,motion)}{label(333,33,'0.018 m³/s',motion)}
    {label(200,111,'0.30 m³')}{label(343,184,'NTS',gray)}
  </>),
  6:drawing("Impeller stations in plan",
    "The inlet radius is 0.10 m and the outlet radius 0.24 m. At the right-hand stations the inlet tangential velocity points down at 3.0 m/s while the outlet component points up at 8.0 m/s. Positive rotation is counterclockwise.", 240, <>
    {circle(146,116,96,wash)}{circle(146,116,40,paper)}
    {axis(32,116,272,116)}{circle(146,116,4,ink)}
    {path('M146 116L78.12 48.12 M146 116L117.72 144.28',1,gray)}
    {label(87,42,'0.24 m')}{label(101,166,'0.10 m')}
    {circle(186,116,4)}{circle(242,116,4)}
    {arrow(186,116,186,146,green)}{arrow(242,116,242,36,green)}
    {label(258,53,'+8.0 m/s',green,'start')}{label(242,177,'−3.0 m/s',green,'start')}
    {path('M313 115A32 32 0 1 0 349 83',1.7,motion,'none','6 4')}{arrow(349,83,334,82,motion)}
    {label(339,123,'+ω',motion)}{label(211,231,'Absolute tangential components',gray)}
  </>),
  8:drawing("Oil under a rotating disk",
    "A disk of radius 0.12 m runs above a fixed plane. Oil fills only the 0.40 mm gap under the disk. The section magnifies the gap and omits rim effects.", 197, <>
    {rect(70,86,244,21,wash)}{rect(174,40,36,46,wash)}{hatch(43,137,295,13)}
    {rect(70,107,244,30,paper,green)}{label(199,128,'Oil',green)}
    {axis(192,15,192,151)}{span(192,314,38,83,'0.12 m')}
    {path('M314 107H365V137H335',1,gray)}{label(365,128,'0.40 mm')}
    {label(96,60,'50 rad/s',motion)}{label(195,178,'Gap enlarged',gray)}
  </>),
  9:drawing("Vertical datums on the platform",
    "Both configurations share a keel datum. B is 0.50 m and the initial G is 1.10 m above it. A 0.20 m upward shift of G is prescribed. No metacenter is shown.", 235, <>
    {axis(195,14,195,193)}{path('M26 189H394',2)}
    {circle(195,129,5,green,green)}{circle(195,57,5,ink,ink)}
    {label(211,134,'B',green,'start')}{label(211,62,'G',ink,'start')}
    {path('M190 129H138V189 M190 57H50V189 M201 57H313V33H195',1,gray)}
    {label(49,112,'1.10 m')}{label(137,164,'0.50 m')}{label(358,52,'0.20 m',motion)}
    {arrow(195,53,195,33,motion)}{label(195,217,'Keel datum',gray)}
  </>),
  11:drawing("Jet and retreating plate",
    "A 16 m/s water jet meets the plate head-on. The plate moves away at 6 m/s in the same direction. The normal direction is horizontal and the transverse discharge is left unquantified.", 191, <>
    {path('M20 64H76L109 77 M20 128H76L109 115',3)}
    {path('M109 77H205Q249 77 249 24 M109 115H205Q249 115 249 168',2,green)}
    {rect(263,15,14,162,wash)}
    {arrow(93,96,221,96,green)}{label(153,59,'16 m/s',green)}{label(154,142,'600 mm²')}
    {arrow(295,96,343,96,motion)}{label(325,77,'6 m/s',motion)}{label(345,162,'NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
