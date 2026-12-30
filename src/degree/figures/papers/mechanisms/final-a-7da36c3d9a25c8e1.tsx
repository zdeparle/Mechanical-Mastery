import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, support, hub, type Drawing} from '../../Ink'

const link=(x:number,y:number,u:number,v:number)=><g>{path('M'+x+' '+y+'L'+u+' '+v,16,ink)}{path('M'+x+' '+y+'L'+u+' '+v,12,wash)}{circle(x,y,5)}{circle(u,v,5)}</g>
const planetary=(s:number,p:number)=><g>{circle(153,123,s+2*p+9,wash)}{circle(153,123,s+2*p,paper)}{circle(153,123,s,wash)}{circle(153+s+p,123,p,paper,inside,1.8)}{axis(28,123,278,123)}{link(153,123,153+s+p,123)}{path('M153 70V88 M238 66L277 39H294 M182 131L207 171H283',1,gray)}{label(287,177,'Carrier',ink,'start')}</g>

export default {
  1:drawing("Two spans on a pulley",
    "Parallel belt spans leave tangentially to the right at the top and bottom of the pulley. Both pull to the right. The 80 mm radius is shown. Arrow lengths are schematic.", 211, <>
    {circle(132,107,69,wash,ink,2)}{hub(132,107,11)}
    {path('M322 38H132A69 69 0 0 0 132 176H322',3)}
    {arrow(286,38,379,38)}{arrow(286,176,379,176)}
    {label(344,26,'T₁',red)}{label(344,161,'T₂',red)}
    {path('M132 107L83.21 58.21',1.2,gray)}{label(144,78,'80 mm')}{label(310,112,'Forces NTS',gray)}
  </>),
  4:drawing("Longitudinal section of a fit",
    "The shaft diameter at the marked contact is 40 mm. The hub overlaps it by 30 mm. Both contact traces denote the same cylindrical surface. Shaft and hub extensions are schematic.", 221, <>
    {rect(45,66,313,104,paper)}
    {hatch(157,41,78,25)}{hatch(157,170,78,25)}
    {path('M157 66H235 M157 170H235',3,red)}{axis(20,118,387,118)}
    {path('M361 66H392V170H361',1,gray)}{label(373,108,'40 mm')}
    {span(157,235,27,42,'30 mm')}{label(107,105,'Shaft')}
    {path('M235 67L275 44H320',1,gray)}{label(329,49,'12 MPa',red,'start')}
  </>),
  7:drawing("Coupler and output rocker",
    "AB is 60 mm, DB is 80 mm and the measured diagonal AD is 100 mm. D is fixed. The line AD represents a distance measurement. No coupler force is shown.", 236, <>
    {link(82,178,172,58)}{link(172,58,332,178)}
    {support(332,178)}
    {path('M89 178H323',1.2,gray,'none','5 4')}
    {label(66,194,'A')}{label(172,36,'B')}{label(357,184,'D')}
    {label(87,109,'60 mm')}{label(290,103,'80 mm')}{label(196,202,'100 mm',gray)}
  </>),
  9:drawing("Rod across the crank datum",
    "The crank pin lies 18 mm above the crank-center level. Its 50 mm rod descends to the right to a slider 12 mm below that level. The known horizontal component of the rod force is 480 N right.", 224, <>
    {axis(22,125,394,125)}{label(294,114,'Crank level',gray)}
    {path('M210 154H392 M210 192H392',1.7)}
    {rect(226,154,66,38,wash,ink,5)}{link(99,53,259,173)}
    {path('M94 53H42V125 M202 125V173H220',1,gray)}
    {label(44,89,'18 mm')}{label(169,165,'12 mm')}{label(193,87,'50 mm')}
    {arrow(259,173,386,173)}{label(347,212,'480 N',red)}
  </>),
  13:drawing("Fixed-axis idler between equal gears",
    "The equal end gears mesh externally with the central idler on a common centerline. The idler axle is fixed to the housing. The idler diameter is illustrative.", 187, <>
    {circle(92,81,61,wash)}{circle(210,81,57,paper)}{circle(328,81,61,wash)}
    {axis(15,81,405,81)}{hub(92,81,15)}{hub(328,81,15)}{support(210,81)}
    {label(210,57,'Idler')}{label(92,166,'Equal')}{label(328,166,'Equal')}{label(210,166,'NTS',gray)}
  </>),
  14:drawing("Torque along the shaft",
    "Internal torque is +64 N·m from 0 to 0.30 m and −24 N·m from 0.30 to 0.80 m in one section convention. The section change is marked without assigning its point value.", 182, <>
    {path('M69 21V148 M69 102H391',1.4)}
    {path('M189 38V141 M69 126H189 M389 126V144',1,gray,'none','4 4')}
    {path('M69 38H189 M189 126H389',2.6,inside)}
    {label(36,44,'+64',inside)}{label(36,132,'−24',inside)}{label(47,106,'0')}
    {label(118,23,'N·m')}{label(69,165,'0')}{label(189,165,'0.30')}{label(389,165,'0.80')}{label(283,165,'x (m)',gray)}
  </>),
  15:drawing("Planetary power ports",
    "The 36-tooth sun turns at +500 rpm and receives +9 N·m. The 72-tooth internal ring turns at +200 rpm. The carrier connects the central and planet axes.", 248, <>
    {planetary(48,24)}
    {label(153,46,'36 teeth')}{label(153,67,'+500 rpm',motion)}
    {label(299,44,'72 teeth',ink,'start')}{label(298,67,'+200 rpm',motion,'start')}
    {label(153,195,'Sun +9 N·m',red)}
  </>),
  17:drawing("Pressure strip across a tooth",
    "The transverse profile has a peak of 640 MPa at x = 0 and ends at x = ±0.080 mm. The face length extends 18 mm out of the page. Pressure and length scales are separate.", 224, <>
    {path('M36 144H386M210 40V157',1.2,gray)}
    {path('M70 144A140 98 0 0 1 350 144',2.5,inside)}
    {label(210,29,'640 MPa',inside)}{label(70,166,'−0.080')}{label(210,166,'0')}{label(350,166,'+0.080')}
    {label(376,130,'mm',gray)}{label(210,205,'Face length 18 mm',gray)}
  </>),
  20:drawing("Wheel offset from support A",
    "The wheel is 80 mm from bearing A on the 300 mm span to B. Its working diameter is 180 mm. The far connection carries torque only. Shaft thickness is schematic.", 268, <>
    {rect(114,55,18,162,wash,ink,2)}
    {rect(25,129,357,14,paper)}
    {axis(12,136,405,136)}{support(51,136)}{support(321,136,true)}
    {span(51,123,35,124,'80 mm')}{span(51,321,251,181,'300 mm')}
    {path('M133 55H203V217H133',1,gray)}{label(206,91,'180 mm')}
    {label(51,115,'A')}{label(321,115,'B')}{label(362,97,'Torque')}{path('M372 105V125',1,gray)}
  </>),
} satisfies Record<number,Drawing>
