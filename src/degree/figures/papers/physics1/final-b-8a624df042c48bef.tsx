import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, coil, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const beam=(x:number,b:number,y:number)=><g>{rect(x-6,y-13,b-x+12,13,wash,ink,1)}{axis(x-15,y-6.5,b+15,y-6.5)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const cartAxes=(x:number,y:number,a='x',b='y')=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,36,0,gray,true,1.25)}{arrow(0,0,0,-36,gray,true,1.25)}{label(47,6,a,gray)}{label(0,-48,b,gray)}</g>
const wood=(x:number,y:number)=> <g>{rect(x-30,y-13,60,26,wash,ink,2)}{circle(x-16,y+14,6)}{circle(x+16,y+14,6)}</g>

export default {
  1:drawing("Annular rotor at the start",
    "In an end view, the hole radius is 0.100 m and the outer radius is 0.300 m. Rotation is about the common center. The angular speed starts at 4.00 rad/s.", 226, <>
    {circle(122,112,96,wash)}{circle(122,112,32,paper)}{path('M90 112H154 M122 80V144',1,gray,'none','4 4')}{path('M122 112L149.713 96L247 44H271 M122 112L212.21 144.834L246 164H271',1.4,inside)}
    {circle(149.713,96,2.5,inside,inside)}{circle(212.21,144.834,2.5,inside,inside)}{label(279,50,'0.100 m',inside,'start')}{label(279,170,'0.300 m',inside,'start')}{label(301,110,'+4.00 rad/s')}
  </>),
  2:drawing("Platform and test load",
    "Supports touch the underside at x = 0 and 3.00 m. The platform’s 240 N weight acts at x = 1.50 m. Load P acts downward at x = 4.50 m beyond the second support.", 195, <>
    {beam(45,369,98)}{[45,261].map(x=><g key={x}>{circle(x,109,11,wash)}{hatch(x-23,120,46,9)}</g>)}{arrow(153,22,153,84)}{arrow(369,22,369,84)}
    {label(113,47,'240 N',red)}{label(351,37,'P',red)}{[45,153,261,369].map((x,i)=><g key={x}>{path('M'+x+' 137v7',1,gray)}{label(x,166,['0','1.50 m','3.00 m','4.50 m'][i])}</g>)}
  </>),
  5:drawing("Wheel at entry and at rest",
    "Two views on the same ramp show the wheel center rising by 0.700 m. The wheel enters at 3.00 m/s along the ramp. The slope here is illustrative.", 244, <>
    {path('M37 221.249L358 60.749',2.1)}{[ [79,160],[289,55] ].map(([x,y])=><g key={x}>{circle(x,y,36,'none')}{node(x,y)}</g>)}
    {arrow(79,160,174,112.5,motion)}{path('M85 160H333 M293 55H333',1,gray,'none','5 4')}{height(365,55,160,333,'0.700 m')}
    {label(114,97,'3.00 m/s',motion)}{label(289,41,'Rest')}{label(247,218,'Slope NTS',gray)}
  </>),
  6:drawing("Before a brief impulse",
    "A horizontal spring carries a 2.00 kg mass. Its center is 30.0 mm right of equilibrium. Velocity before the impulse points left. The 0.840 N·s impulse points right.", 217, <>
    {hatch(24,71,17,81)}{coil(41,121,197,6,11)}{rect(197,96,86,50,wash,ink,4)}{path('M40 147H395',1.7)}{axis(151,46,151,167)}{axis(240,145,240,167)}
    {arrow(240,75,169,75,motion)}{arrow(283,121,380,121)}{label(211,54,'0.100 m/s',motion)}{label(335,103,'0.840 N·s',red)}{label(240,126,'2.00 kg')}{label(151,23,'Equilibrium',gray)}
    {span(151,240,188,167,'30.0 mm')}{label(89,95,'128 N/m')}
  </>),
  7:drawing("Launch at the foot of a slope",
    "Two initial velocity components point 10.0 m/s right and 20.0 m/s up. The incline rises one meter per two horizontally. The landing location is unknown.", 239, <>
    {path('M58 189L374 31',2.1)}{path('M212 112H332V52',1.3,gray)}
    {arrow(58,189,142,189,motion)}{arrow(58,189,58,21,motion)}{node(58,189)}
    {label(109,84,'20.0 m/s',motion)}{label(107,216,'10.0 m/s',motion)}{label(272,133,'2 m')}{label(359,89,'1 m')}
  </>),
  8:drawing("Incident pulse before arrival",
    "One upward pulse moves right on a string toward a rigid clamp. The clamp holds the end at the equilibrium height. Only the incoming pulse is shown.", 155, <>
    {axis(27,100,380,100)}{path('M27 100H93C130 100 129 42 165 42S200 100 237 100H376',2.3,inside)}{hatch(376,52,16,85)}{node(376,100)}
    {arrow(241,68,336,68,motion)}{label(160,24,'Incoming',motion)}{label(360,32,'Clamp')}
  </>),
  9:drawing("Chain at release",
    "The uniform 8.00 kg chain runs right along a smooth table and then vertically downward. The free vertical part is one quarter of the length. A right angle stands for a guide of negligible radius.", 187, <>
    {path('M27 72H294V161',5,inside)}{path('M25 76H290V169',2.3)}{path('M37 77V151 M47 77V151 M192 77V151 M202 77V151',1.3,gray)}
    {node(294,72)}{height(361,72,161,300,'L/4')}{label(144,53,'Chain 8.00 kg')}{label(124,122,'Table',gray)}{label(311,33,'Guide')}{path('M307 42L294 66',1.2,gray)}
  </>),
  10:drawing("Source passing one microphone",
    "A stationary microphone records 720 Hz during approach and 600 Hz after passage. A source is shown at two different times traveling right at one constant speed.", 178, <>
    {axis(24,93,399,93)}{[56,303].map(x=><g key={x}>{rect(x-17,76,34,34,wash,ink,5)}{arrow(x+19,93,x+83,93,motion)}</g>)}{rect(198,76,24,34,paper,ink,10)}{path('M193 96Q193 115 210 115Q227 115 227 96 M210 115V129 M193 129H227',1.7)}
    {label(88,31,'Approach')}{label(88,57,'720 Hz')}{label(337,31,'Recede')}{label(337,57,'600 Hz')}{label(210,151,'Fixed mic')}{label(78,150,'c = 330 m/s',gray)}
  </>),
  11:drawing("Oblique push toward a wall",
    "The force points right and up at 30° above the horizontal toward a vertical wall. The 10.0 kg block is at rest against that wall. The coefficient of static friction is 0.400.", 224, <>
    {hatch(326,18,19,189)}{rect(234,42,92,93,wash)}{path('M89 194H237',1.2,gray,'none','4 3')}{arrow(89,194,270.865,89)}{path('M166 194A77 77 0 0 0 155.684 155.5',1.25,inside)}
    {label(279,70,'10.0 kg')}{label(184,178,'30°',inside)}{label(150,132,'F',red)}{label(275,157,'μ = 0.400')}
  </>),
  12:drawing("Rim mark in the end view",
    "The wheel turns counterclockwise at 6 rad/s and slows. A mark sits 0.250 m to the right of the center. Positive coordinates point right and up.", 236, <>
    {circle(167,118,91,wash)}{node(167,118)}{path('M167 118H258',1.4,inside)}{circle(258,118,5,red,red)}
    {path('M232 118A65 65 0 0 0 156 53.938',2,motion)}{path('M156 53.938L165 47L167 56Z',1,motion,motion)}
    {label(315,110,'Mark',red)}{label(206,141,'0.250 m',inside)}{label(169,86,'6 rad/s',motion)}{label(152,180,'CCW',motion)}{cartAxes(321,199)}
  </>),
  13:drawing("Cable before and after winding",
    "Aligned drum heights show the free cable length changing from 12.0 m to 4.00 m. The same 20.0 kg load hangs from the lower end. Drum sizes are schematic.", 258, <>
    {axis(20,40,399,40)}{hub(114,40,20)}{hub(270,40,20)}
    {path('M134 40V196 M290 40V92',2.7,inside)}{rect(93,196,82,32,wash,ink,3)}{rect(249,92,82,32,wash,ink,3)}
    {height(49,40,196,84,'12.0 m')}{height(368,40,92,334,'4.00 m')}
    {label(134,219,'20.0 kg')}{label(290,115,'20.0 kg')}{label(134,250,'Before')}{label(290,147,'After')}
  </>),
  14:drawing("String through a fixed hole",
    "In a side view the puck travels on the horizontal table and the string runs from it to a hole. Below the hole the string is pulled downward. Motion out of the viewing plane is omitted.", 188, <>
    {rect(29,84,107,11,wash)}{rect(149,84,247,11,wash)}{rect(288,59,68,25,wash,ink,6)}{path('M288 79H142.5V141',2.1,inside)}{arrow(142.5,141,142.5,168,motion)}{path('M118 49L141 72',1.1,gray)}
    {label(110,38,'Hole')}{label(322,40,'Puck')}{label(218,152,'Pull down',motion)}
  </>),
  16:drawing("Suspended bar in its required attitude",
    "A level bar hangs from equal initial wire lengths. The left stiffness is 6.00 MN/m and the right stiffness is 4.00 MN/m. The 100 N bar weight acts centrally. The 400 N carriage position x is measured from the left. Its illustrative position does not set a direction of adjustment.", 276, <>
    {hatch(32,14,352,14)}{path('M63 28V157 M351 28V157',2.1,inside)}{beam(63,351,164)}{node(63,157)}{node(351,157)}
    {arrow(207,164,207,216)}{wood(262,131)}{arrow(262,58,262,114)}
    {label(122,58,'6.00 MN/m',inside)}{label(293,48,'4.00 MN/m',inside)}{label(304,87,'400 N',red)}{label(170,201,'100 N',red)}
    {span(63,262,116,136,'x')}{span(63,351,251,169,'2.00 m')}{label(317,214,'x varies',gray)}
  </>),
  19:drawing("Force histories in two trials",
    "Both positive force pulses begin at the origin on separate axes. The force levels are the same. The upper pulse lasts half a natural period and the lower pulse one full period.", 209, <>
    {[ [84,197],[174,325] ].map(([y,x])=><g key={x}>{arrow(39,y,392,y,gray,true,1.2)}{arrow(69,y+3,69,y-62,gray,true,1.2)}{path('M69 '+y+'v-43H'+x+'v43h38',2.2,red)}{label(51,y-38,'F',red)}{label(402,y+5,'t',gray)}</g>)}
    {label(197,108,'T/2')}{label(325,197,'T')}{label(292,38,'T = period',gray)}
  </>),
} satisfies Record<number,Drawing>
