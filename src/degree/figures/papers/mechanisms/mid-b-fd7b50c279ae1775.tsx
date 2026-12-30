import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, support, hub, type Drawing} from '../../Ink'

const link=(x:number,y:number,u:number,v:number)=><g>{path('M'+x+' '+y+'L'+u+' '+v,16,ink)}{path('M'+x+' '+y+'L'+u+' '+v,12,wash)}{circle(x,y,5)}{circle(u,v,5)}</g>
const planetary=(s:number,p:number)=><g>{circle(153,123,s+2*p+9,wash)}{circle(153,123,s+2*p,paper)}{circle(153,123,s,wash)}{circle(153+s+p,123,p,paper,inside,1.8)}{axis(28,123,278,123)}{link(153,123,153+s+p,123)}{path('M153 70V88 M238 66L277 39H294 M182 131L207 171H283',1,gray)}{label(287,177,'Carrier',ink,'start')}</g>

export default {
  2:drawing("One assembled starting pose",
    "The 38 mm input stands perpendicular to an 82 mm ground span. A 90 mm coupler reaches the 40 mm rocker in one admissible assembly. No swept locus is shown.", 236, <>
    {link(100,180,100,92.6)}{link(100,92.6,306.9818,89.8551)}{link(306.9818,89.8551,288.6,180)}
    {support(100,180)}{support(288.6,180)}
    {path('M100 180H288.6',1,gray,'none','5 4')}
    {label(85,140,'38 mm',ink,'end')}{label(205,67,'90 mm')}{label(319,143,'40 mm',ink,'start')}{label(194,202,'82 mm')}
    {path('M100 166H114V180',1.2,gray)}
  </>),
  3:drawing("Crank at a right angle",
    "A 30 mm crank stands vertically above its center. The 50 mm rod runs down to the slider on the right along the horizontal axis. Positive spin and angular acceleration are counterclockwise.", 216, <>
    {path('M215 140H362M215 172H362',1.8)}
    {rect(255,140,50,32,wash,ink,3)}{axis(73,156,390,156)}
    {link(120,156,120,36)}{link(120,36,280,156)}{hub(120,156,14)}
    {label(140,116,'30 mm',ink,'start')}{label(226,77,'50 mm')}
    {path('M103 106A53 53 0 0 0 68 153',1.7,motion,'none','5 4')}{arrow(68,153,69,165,motion)}
    {label(59,39,'20 rad/s',motion)}{label(59,63,'80 rad/s²',motion)}
  </>),
  5:drawing("Pitch point of a spur pair",
    "The two working pitch circles belong to 24 and 72 teeth. Their centers are 124 mm apart. The action line is inclined 25° to the pitch tangent. The 420 N radial separating load acts left on the smaller member. One flank orientation is shown.", 248, <>
    {circle(133,112,31,wash)}{circle(257,112,93,paper)}
    {axis(40,112,371,112)}{axis(164,17,164,188)}
    {path('M199.501 35.87L128.5 188.13',1.6,green)}
    {path('M164 52A60 60 0 0 1 189.36 57.62',1,gray)}
    {label(173,39,'25°',green)}{circle(133,112,3)}{circle(257,112,3)}
    {arrow(164,112,33,112)}{label(62,96,'420 N',red)}
    {label(125,69,'24')}{label(264,83,'72')}
    {span(133,257,232,151,'124 mm')}
  </>),
  6:drawing("Fixed sun and driven ring",
    "The central 24-tooth sun is fixed. The 72-tooth internal ring receives +9 N·m and turns positively. The carrier connects the axis and the planet pin.", 251, <>
    {planetary(32,32)}
    {label(153,53,'Fixed sun')}{label(153,76,'24 teeth')}
    {label(298,43,'72 teeth',ink,'start')}{label(298,65,'+9 N·m',red,'start')}
    {label(298,87,'Ring input',red,'start')}
  </>),
  9:drawing("Survey of the shutter tip",
    "The three points have coordinates (40, 62), (1, 49) and (32, 18) mm. The drawing uses equal horizontal and vertical scales without a proposed pivot.", 231, <>
    {path('M93 13V199H367',1.4)}
    {circle(193,44,5,paper,red,2)}{circle(95.5,76.5,5,paper,red,2)}{circle(173,154,5,paper,red,2)}
    {label(208,48,'(40, 62)',ink,'start')}{label(110,81,'(1, 49)',ink,'start')}{label(188,159,'(32, 18)',ink,'start')}
    {label(72,25,'y')}{label(382,205,'x')}{label(246,220,'Coordinates in mm',gray)}
  </>),
  11:drawing("Sun and carrier drives",
    "A 40-tooth sun turns at +300 rpm. A 20-tooth planet touches it externally. The carrier turns at +120 rpm about the sun axis. The outer ring is free.", 249, <>
    {planetary(48,24)}
    {label(153,47,'40 teeth')}{label(153,70,'+300 rpm',motion)}
    {label(299,44,'Free ring',gray,'start')}{label(289,200,'+120 rpm',motion,'start')}
    {path('M225 98L261 79H291',1,gray)}{label(300,84,'20 teeth',ink,'start')}
  </>),
} satisfies Record<number,Drawing>
