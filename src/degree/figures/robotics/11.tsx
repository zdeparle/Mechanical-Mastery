import {drawing,arrow,axis,circle,label,path,span,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("A disk translating past a smaller disk",
    "The moving tool has radius 20 mm and its center follows y = 0 from x = 0 to 200 mm. The stationary disk has radius 10 mm. Its center is 90 mm from the start and 25 mm above the center path.",214,<>
    {circle(58,123,30,wash)}
    {path('M328 123A30 30 0 1 1 388 123A30 30 0 1 1 328 123',1.25,gray,'none','5 4')}
    {axis(16,123,406,123)}
    {arrow(58,123,358,123,motion)}
    {circle(58,123,3,ink,ink)}{circle(358,123,3,ink,ink)}
    {circle(193,85.5,15,wash,ink)}
    {path('M187 85.5h12 M193 79.5v12 M193 101V122 M214 85.5H267 M262 85.5V123 M259 93.5L262 85.5L265 93.5 M259 115L262 123L265 115',1,gray)}
    {label(282,109,'25')}
    {label(193,59,'R10')}
    {label(58,76,'R20')}
    {span(58,193,172,154,'90')}
    {label(355,171,'x = 200',gray)}
    {label(227,201,'Center path · mm',motion,'middle',14)}
  </>),
  'example-3':drawing("Two disk tracks with separate start times",
    "Disk A begins 0.60 m left of the crossing and moves right. Disk B begins 0.60 m below it and moves up after delay d. The end positions are marked with open circles. Both move at 0.500 m/s.",313,<>
    {arrow(90,151,312,151,motion)}{arrow(210,271,210,43,motion)}
    {circle(90,151,16,wash)}{circle(210,271,10,wash)}
    {circle(330,151,16,paper,gray)}{circle(210,31,10,paper,gray)}
    {circle(90,151,3,ink,ink)}{circle(210,271,3,ink,ink)}
    {label(90,123,'A · 0 s')}{label(141,276,'B · d s')}
    {label(90,192,'R 80 mm',gray)}{label(268,276,'R 50 mm',gray)}
    {label(330,126,'+0.60 m',motion)}{label(271,36,'+0.60 m',motion)}
    {label(268,302,'−0.60 m',motion)}{label(90,214,'−0.60 m',motion)}
    {label(306,101,'Both 0.500 m/s',gray,'middle',14)}
  </>),
  'problem-2':drawing("A finite segment below an obstacle",
    "The point travels along the x-axis from 0 to 100 mm. The obstacle center lies 130 mm right and 40 mm up from the starting point. The segment endpoints are shown without a distance construction.",193,<>
    {arrow(46,132,399,132,gray,true,1.25)}{arrow(46,132,46,16,gray,true,1.25)}
    {label(395,151,'x',gray)}{label(26,24,'y',gray)}
    {path('M46 132H276',2.5,motion)}
    {circle(46,132,4,motion,motion)}{circle(276,132,4,motion,motion)}
    {label(46,157,'0')}{label(276,157,'100')}
    {circle(345,40,5,ink,ink)}
    {label(324,25,'(130, 40)')}
    {label(145,184,'Coordinates in mm',gray,'middle',14)}
  </>),
  'assignment':drawing("Four routes for a circular carrier",
    "The carrier starts at S and ends at G. Its center paths pass directly, via A, via B, or via C then D. The stationary disk is centered midway along the direct path. Its drawn radius excludes any margin or tool radius.",249,<>
    {circle(210,150,41,wash)}
    {circle(46,150,24.6,paper,ink)}
    {path('M46 150H374 M46 150L210 51.6L374 150 M46 150L210 76.2L374 150 M46 150L144.4 59.8H275.6L374 150',1.6,inside,'none','6 4')}
    {[[46,150],[374,150],[210,51.6],[210,76.2],[144.4,59.8],[275.6,59.8]].map(([x,y],i)=><g key={i}>{circle(x,y,3.6,inside,inside)}</g>)}
    {label(46,197,'S')}{label(374,176,'G')}
    {label(210,36,'A')}{label(210,99,'B')}{label(134,46,'C')}{label(286,46,'D')}
    {path('M206 150h8 M210 146v8',1.4,ink)}
    {path('M238 180L263 199H277',1,gray)}{label(285,204,'R25',ink,'start')}
    {label(45,106,'R15')}
    {label(210,236,'Nominal center paths · mm',gray,'middle',14)}
  </>),
} satisfies Figures
