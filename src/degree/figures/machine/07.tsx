import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Four fasteners and an offset pull",
    "The origin O is at the center of a rectangular pattern, with four equal fasteners at x = ±30 mm and y = ±40 mm. The vertical load of 4 kN acts downward on the line x = +75 mm.",265,<>
    {path('M77 39H232Q244 39 244 51V89L361 119V165L244 195V230Q244 242 232 242H77Q65 242 65 230V51Q65 39 77 39Z',1.6,ink,wash)}
    {axis(43,141,377,141)}{axis(155,17,155,253)}
    {[95,215].flatMap(x=>[61,221].map(y=><g key={x+y}>
      {circle(x,y,13)}{circle(x,y,7,wash)}{path(`M${x-17} ${y}h34 M${x} ${y-17}v34`,1,gray)}
    </g>))}
    {path('M44 61V221 M38 61H76 M38 221H76 M41 69L44 61L47 69 M41 213L44 221L47 213',1,gray)}
    <g transform="translate(29 141) rotate(-90)">{label(0,0,'80 mm')}</g>
    {span(95,215,30,44,'60 mm')}
    {circle(305,141,5,paper)}{arrow(305,146,305,221)}
    {label(316,197,'4 kN',red,'start')}{label(137,133,'O')}
    {span(155,305,126,134,'75 mm')}
  </>),
  'example-2':drawing("Weld throat in the plane of loading",
    "A vertical line weld at x = 0 extends from y = −50 to +50 mm. The horizontal 2 kN pull points right on the line y = +25 mm. Weld thickness is indicated schematically.",248,<>
    {path('M136 28H317V221H136Z',1.5,ink,wash)}
    {axis(46,125,397,125)}
    {axis(136,10,136,236)}
    {hatch(132,30,8,190)}
    {path('M122 30H100 M122 220H100 M122 125H100 M140 186L188 201H202',1,gray)}
    {label(94,35,'+50 mm',ink,'end')}{label(94,130,'0',ink,'end')}{label(94,225,'−50 mm',ink,'end')}
    {label(207,206,'4 mm throat',ink,'start')}
    {path('M143 77.5H296',1,gray,'none','5 4')}
    {arrow(296,77.5,401,77.5)}
    {label(359,62,'2 kN',red)}
    {path('M244 77.5V125 M241 85.5L244 77.5L247 85.5 M241 117L244 125L247 117',1,gray)}
    {label(235,107,'25 mm',ink,'end')}
  </>),
  'problem-1':drawing("Resolve the pull at its attachment",
    "Cartesian axes pass through the group center O. The pull is applied 80 mm right and 20 mm above O. Its two components point right at 600 N and down at 900 N.",244,<>
    {axis(29,111,389,111)}{axis(80,20,80,213)}
    {label(391,134,'+x',gray)}{label(52,28,'+y',gray)}
    {circle(80,111,4,ink)}{label(62,134,'O')}
    {path('M80 71H240V111',1,gray,'none','5 3')}
    {circle(240,71,4,paper)}
    {arrow(244,71,324,71)}{label(334,76,'600 N',red,'start')}
    {arrow(240,75,240,195)}{label(252,169,'900 N',red,'start')}
    {span(80,240,40,64,'80 mm')}
    {path('M145 71V111 M142 79L145 71L148 79 M142 103L145 111L148 103',1,gray)}
    {label(154,97,'20 mm',ink,'start')}
    {label(210,233,'Counterclockwise positive',gray,'middle',14)}
  </>),
  'problem-2':drawing("Load and couple at the group center",
    "Two identical fastener centers lie 40 mm above and below O. The transmitted loading is 2000 N downward through O and a separate counterclockwise couple of 60 N·m.",245,<>
    {rect(110,15,217,212,wash,ink,18)}
    {axis(157,5,157,238)}{axis(86,121,347,121)}
    {[41,201].map(y=><g key={y}>
      {circle(157,y,16)}{circle(157,y,10,wash)}
      {path(`M131 ${y}h52 M157 ${y-21}v42`,1,gray)}
    </g>)}
    {path('M72 41V201 M65 41H126 M65 201H126 M65 121H126 M69 49L72 41L75 49 M69 113L72 121L75 113 M69 129L72 121L75 129 M69 193L72 201L75 193',1,gray)}
    {label(40,86,'40 mm')}{label(40,166,'40 mm')}
    {circle(157,121,3,ink)}{label(140,109,'O')}
    {arrow(157,126,157,175)}{label(174,163,'2000 N',red,'start')}
    {path('M228 47A38 38 0 1 0 280 47',2,red)}
    {arrow(287,55,279,46)}
    {label(254,81,'60 N·m',red)}
  </>),
} satisfies Figures
