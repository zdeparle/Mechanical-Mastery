import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

const thermal=(a:number,b:number,y:number,s:string,color=ink)=><g>{path('M'+a+' '+y+'H'+b,1.6)}{rect((a+b)/2-23,y-6,46,12,paper,color)}{label((a+b)/2,y-15,s,color)}</g>
const node=(x:number,y:number)=><g>{circle(x,y,4,ink)}</g>
const fin=(x:number,y:number,w:number)=><g>{hatch(x-14,y-32,14,64)}{rect(x,y-8,w,16,wash)}{hatch(x+w,y-8,8,16,4)}</g>

export default {
  1:drawing("Temperature stations along a cooled tube",
    "The bulk liquid cools from 95.0 to 60.0 °C over 3.60 m. The extension to the 40.0 °C station has unknown length. The entire wall remains at 25.0 °C. Spacing past the break is schematic.", 225, <>
    {path('M38 50H269L276 42L281 58L289 50H384 M38 119H269L276 111L281 127L289 119H384',2)}
    {axis(57,39,57,132)}{axis(218,39,218,132)}{axis(361,39,361,132)}
    {arrow(96,84,170,84,green,true)}
    {label(57,28,'95.0 °C')}{label(218,28,'60.0 °C')}{label(361,28,'40.0 °C')}
    {label(210,208,'Entire wall 25.0 °C',inside)}
    {span(57,218,170,135,'3.60 m')}{span(218,361,170,135,'Unknown')}
  </>),
  3:drawing("Coating trial across a radiative gap",
    "The facing surfaces are held at 550 and 350 K. The hot emissivity changes from 0.50 to 0.80. The opposite face stays at 0.40. The view factor across the gap is one.", 183, <>
    {rect(119,24,14,129,wash)}{rect(287,24,14,129,wash)}
    {path('M133 24V153',3,red)}{path('M287 24V153',3,inside)}
    {label(66,47,'550 K',red)}{label(65,79,'0.50')}{label(65,104,'to 0.80')}
    {label(353,47,'350 K',inside)}{label(353,79,'0.40')}
    {label(210,86,'Radiation')}{label(210,112,'F = 1',gray)}
  </>),
  4:drawing("Solid to the right of the surface",
    "The interface is at x = 0. Cooler fluid lies on its negative-x side and the solid extends to positive x. Only the positive coordinate direction is marked.", 170, <>
    {rect(180,24,214,91,wash)}{path('M180 24V115',2.5,inside)}
    {label(86,72,'Fluid')}{label(282,72,'Solid')}
    {label(180,144,'x = 0',inside)}{arrow(233,139,338,139,ink,true)}{label(363,145,'+x')}
  </>),
  5:drawing("Two sides of a condenser",
    "The process stream enters as saturated vapor at 95 °C and leaves as liquid at 85 °C. The coolant warms by 12 K. These are separate stream records and do not specify exchanger arrangement.", 197, <>
    {label(69,38,'Vapor')}{label(351,38,'Liquid')}{label(206,38,'0.030 kg/s',red)}
    {arrow(44,62,374,62)}{label(65,92,'95 °C')}{label(354,92,'85 °C')}
    {path('M25 113H395',1,gray,'none','6 5')}
    {label(210,143,'Cooling water +12 K',green)}{label(210,176,'Separate stream records',gray)}
  </>),
  7:drawing("Two mounting paths",
    "Heat from the instrument can cross a pad and its unknown contact resistance or a separate 6.0 K/W metal mount. Both paths reach the same frame. The steady drop is 36 K.", 221, <>
    {path('M83 75V160 M342 75V160 M342 118H398')}
    {thermal(83,199,75,'1.25')}{thermal(199,342,75,'Unknown',inside)}{thermal(83,342,160,'6.0')}
    {label(141,33,'Pad')}{label(266,33,'Interface',inside)}{label(211,118,'Metal')}
    {node(83,118)}{node(342,118)}{arrow(20,118,77,118)}{label(44,99,'18 W',red)}{label(372,98,'Frame')}
    {label(210,198,'Drop 36 K · Resistances in K/W',gray)}
  </>),
  8:drawing("Coating and external film",
    "The coating is 0.40 mm thick. The film is described by its mass transfer coefficient of 0.010 m/s. A 3.0 mol/m³ concentration difference spans both regions. The film thickness is schematic.", 198, <>
    {rect(78,63,123,77,wash)}{rect(201,63,142,77,paper,green)}
    {span(78,201,42,56,'0.40 mm')}{label(139,107,'Coating')}{label(273,95,'Film',green)}{label(273,120,'0.010 m/s',green)}
    {span(78,343,179,145,'3.0 mol/m³ drop')}
  </>),
  9:drawing("Reported wall fluxes",
    "Reported face fluxes point away from the wall, 1.2 and 1.8 kW/m². The specified integrated source is 3.5 kW/m². These are the values under review. Arrow lengths are schematic.", 175, <>
    {rect(139,43,143,82,wash)}{hatch(139,31,143,12)}{hatch(139,125,143,12)}
    {label(210,76,'Source')}{label(211,101,'3.5 kW/m²',inside)}
    {arrow(139,84,23,84)}{arrow(282,84,398,84)}
    {label(80,70,'1.2 kW/m²',red)}{label(341,70,'1.8 kW/m²',red)}
    {label(210,157,'Arrow lengths NTS',gray)}
  </>),
  10:drawing("Case storage and junction path",
    "The 120 W source sends heat through 0.15 K/W to a case with capacity 1200 J/K. Only the case exchanges heat with the 25 °C surroundings through 4.0 W/K. The target is at the junction.", 185, <>
    {arrow(66,17,66,87)}{label(114,42,'120 W',red)}
    {thermal(66,216,91,'R = 0.15 K/W')}{thermal(216,367,91,'G = 4.0 W/K',green)}
    {node(66,91)}{node(216,91)}{node(367,91)}
    {label(66,124,'Junction')}{label(66,149,'65 °C ?',inside)}{label(216,124,'Case')}{label(216,149,'1200 J/K',inside)}
    {label(367,124,'Ambient')}{label(367,149,'25 °C',green)}
  </>),
  11:drawing("Insulated-tip reading",
    "The base at x = 0 is at 100 °C. The tip is measured at 60 °C in air at 20 °C. The length and profile are unknown. End hatching denotes negligible tip loss.", 191, <>
    {fin(83,87,256)}
    {label(62,38,'100 °C',red)}{label(345,38,'60 °C',inside)}{label(207,54,'Air 20 °C',green)}
    {label(71,146,'x = 0')}{label(337,146,'x = L')}{span(83,339,177,155,'Unknown')}
  </>),
  15:drawing("A reading inside a deep solid",
    "The surface undergoes an unknown upward temperature step. The probe is 18.0 mm inside material initially at 23.0 °C. At 36.0 s the probe reads 38.0 °C. The solid continues to the right.", 202, <>
    {path('M383 66H88V163H383',1.5,ink,wash)}{path('M88 66V163',2.7,red)}
    {span(88,246,42,64,'18.0 mm')}
    {circle(246,114,5,paper,inside,2)}
    {label(42,100,'Step',red)}{label(42,125,'to ?',red)}
    {label(246,98,'38.0 °C',inside)}{label(246,142,'at 36.0 s',inside)}
    {label(217,189,'Initially 23.0 °C')}
  </>),
  16:drawing("Height measured from the top",
    "Two equal-width plates start at the same upper reference. One is 0.40 m high and removes 6.0 kW. The other is 1.20 m high. Each has its own local distance x, positive downward.", 231, <>
    {rect(84,44,78,54,wash)}{rect(252,44,78,162,wash)}
    {axis(57,44,382,44)}{label(210,29,'x = 0')}
    {label(124,123,'0.40 m')}{label(124,148,'6.0 kW',red)}{label(291,125,'1.20 m')}
    {arrow(202,45,202,192,ink,true)}{label(202,215,'x')}
  </>),
  18:drawing("Outlet surface and flowing liquid",
    "Liquid enters at 18 °C and flows to the right. The inside diameter is 25 mm. Heat flux enters uniformly for 1.20 m. The marked outlet wall point is the unknown. Axial and radial scales differ.", 251, <>
    {rect(83,89,252,10,wash)}{rect(83,157,252,10,wash)}
    {[107,176,245,314].map(x=><g key={x}>{arrow(x,56,x,99)}{arrow(x,200,x,157)}</g>)}
    {label(169,41,'12 kW/m²',red)}
    {arrow(23,127,298,127,green,true)}{label(46,111,'18 °C',green)}
    {circle(335,99,5,paper,inside,2)}{path('M335 94L364 67',1,inside)}{label(353,47,'Wall ?',inside)}
    {path('M345 99H377V157H345',1,gray)}{label(377,134,'25 mm')}
    {span(83,335,235,177,'1.20 m')}
  </>),
  20:drawing("Power through one internal path",
    "The source sends its full indicated power through one unknown resistance. Temperature is measured on the case and the limit applies at the junction. The stated measurement bounds are shown separately.", 206, <>
    {arrow(22,99,111,99)}{node(115,99)}{thermal(115,318,99,'Unknown')}{node(318,99)}
    {label(66,41,'30.0 W',red)}{label(66,66,'±2.0 W',red)}
    {label(115,130,'Junction')}{label(115,155,'85 °C limit',inside)}{label(318,130,'Case')}
    {label(318,155,'61.0 °C',green)}{label(318,179,'±1.0 K',green)}
  </>),
} satisfies Record<number,Drawing>
