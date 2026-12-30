import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, label, axis, arrow, hatch, coil, type Drawing} from '../../Ink'

const damper=(a:number,x:number,b:number)=><g transform={'translate('+(a+b)/2+' '+x+')'}>{path('M'+(a-b)/2+' 0H-17V-11H16 M-17 0V11H16',1.7)}{path('M3 -8V8M3 0H'+(b-a)/2,2)}</g>
const mount=(x:number,y:number,h:number)=><g transform={'translate('+x+' '+y+') rotate(90)'}>{coil(0,42,h,5,10)}{damper(0,-42,h)}</g>

export default {
  1:drawing("Pad under a steady load",
    "A guided mass of 3.0 kg compresses the pad against a wall. Compression increases to the right. The guide is shown at the loaded equilibrium of 0.010 m compression.", 182, <>
    {hatch(339,48,16,83)}
    {path('M57 52H320 M57 125H320',1.5)}
    {path('M231 62H339V115H231Q251 89 231 62Z',1.7,ink,wash)}
    {rect(115,53,129,71,paper,ink,3)}{label(179,95,'3.0 kg')}
    {label(291,95,'Pad')}{arrow(32,89,115,89)}{label(69,77,'Load',red)}
    {arrow(122,28,235,28,motion)}{label(255,33,'+x',motion)}{label(221,161,'x = 0.010 m at rest')}
  </>),
  4:drawing("Peak phasors at one frequency",
    "Using positive counterclockwise phase, the force points right and displacement lies 30° clockwise from it. Arrow lengths use separate scales.", 207, <>
    {axis(39,64,384,64)}{axis(89,17,89,164)}
    {arrow(89,64,345,64)}{arrow(89,64,244.885,154,motion)}
    {path('M166 64A77 77 0 0 1 155.684 102.5',1,gray)}
    {label(323,46,'80 N',red)}{label(198,99,'30°')}{label(262,158,'4.0 mm',motion,'start')}
    {label(91,191,'50 rad/s',gray)}{label(322,191,'Separate scales',gray)}
  </>),
  5:drawing("Two probe references",
    "The mass is supported by a spring and viscous damper on a moving base. One probe is fixed to the room and the other follows the base. Their tips face different points on the same translating mass.", 246, <>
    {rect(125,64,161,50,wash,ink,3)}{label(206,95,'Mass')}
    {mount(205,114,79)}{rect(105,193,205,16,paper)}
    {hatch(45,17,115,10)}
    {rect(137,27,15,21,paper)}{path('M144.5 48V59',2,green)}
    {label(82,51,'Fixed',green)}
    {path('M307 201H356V20H274V28',2,green)}{rect(267,28,14,21,paper,green)}{path('M274 49V59',2,green)}
    {label(237,46,'Riding',green,'end')}
    {arrow(77,210,77,148,motion)}{label(203,232,'Base',motion)}
  </>),
  6:drawing("Baseline and trial readings",
    "On equal axes in micrometers, the baseline reading ends at (6, 2). After adding 2.0 g at the reference angle the reading ends at (8, 6). The axes use one common phase reference.", 231, <>
    {path('M75 17V181H391',1.4)}
    {arrow(75,181,207,137,inside,true)}{arrow(75,181,251,49,green,true)}
    {label(221,141,'6 + 2i',inside,'start')}{label(262,45,'8 + 6i',green,'start')}{label(262,69,'2.0 g trial',green,'start')}
    {label(51,31,'Im')}{label(387,203,'Re')}{label(144,214,'Scale in μm',gray)}
  </>),
  7:drawing("Release and force interval",
    "The slider center starts at rest left of its unloaded equilibrium. A rightward 20.0 N force begins at release and stops after Tₙ divided by four. The lower plot shows applied force only.", 243, <>
    {hatch(31,39,12,53)}{coil(43,66,162)}
    {rect(162,39,104,53,wash)}{label(214,72,'2.50 kg')}{path('M124 94H322')}
    {axis(290,23,290,101)}{label(290,20,'x = 0',gray)}{arrow(266,66,376,66)}
    {label(104,34,'1000 N/m')}{label(214,118,'−10.0 mm')}{label(359,49,'+x',red)}
    {path('M47 199H394M91 139V210',1,gray)}{path('M47 199H91V158H263V199H392',2.2,red)}
    {label(180,148,'20.0 N',red)}{label(91,229,'0')}{label(263,229,'Tₙ / 4')}{label(391,222,'t')}
  </>),
  8:drawing("Linked translations",
    "The mass m travels right a distance x while the mass 3m travels left half that distance. Arrows represent motion only. The ideal constraint itself is omitted.", 172, <>
    {rect(97,39,66,47,paper)}{rect(247,39,72,47,wash)}
    {label(130,68,'m')}{label(283,68,'3m')}{path('M35 87H382',1.5)}
    {arrow(67,116,193,116,motion)}{arrow(315,116,252,116,motion)}
    {label(130,147,'+x',motion)}{label(284,147,'−x/2',motion)}
  </>),
  12:drawing("Three planes of unbalance",
    "The first and last unbalances are aligned and the middle one points oppositely. Their g·mm magnitudes are shown at 0, 80 and 240 mm on the shaft. The view captures one instant of rotation.", 244, <>
    {rect(31,113,360,14,wash)}{axis(13,120,407,120)}
    {[59,159,359].map(x=><g key={x}>{rect(x-4,96,8,48,paper)}</g>)}
    {arrow(59,120,59,80,inside)}{arrow(159,120,159,220,inside)}{arrow(359,120,359,60,inside)}
    {label(59,65,'80 g·mm',inside)}{label(177,218,'200 g·mm',inside,'start')}{label(359,46,'120 g·mm',inside)}
    {label(59,167,'0')}{label(159,83,'80 mm')}{label(359,167,'240 mm')}{label(206,26,'400 rad/s',motion)}
  </>),
} satisfies Record<number,Drawing>
