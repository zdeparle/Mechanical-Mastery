import {drawing,arrow,circle,coil,hatch,label,path,rect,support,gray,ink,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("A load at a prescribed end",
    "A 20 N/mm spring runs from the fixed left end to the free joint. A 30 N/mm spring continues right. The joint receives 40 N to the right. The right end shifts right by 2 mm and also receives 5 N.",204,<>
    {hatch(18,66,15,85)}{coil(33,111,172)}{coil(172,111,311)}
    {rect(305,74,12,75,paper)}
    {[33,172,311].map(x=><g key={x}>{circle(x,111,4.5,ink,ink)}</g>)}
    {label(101,82,'20 N/mm')}{label(240,82,'30 N/mm')}
    {path('M172 106V40',1,gray)}
    {arrow(172,44,249,44)}{label(210,31,'40 N',red)}
    {arrow(317,111,382,111)}{label(351,96,'5 N',red)}
    {path('M311 155V185',1,gray)}
    {arrow(311,173,384,173,motion)}{label(350,195,'+2 mm',motion)}
    {label(33,174,'Fixed',gray,'middle',14)}{label(172,150,'Free joint',gray)}
    {label(157,195,'Axial loads · arrows schematic',gray,'middle',14)}
  </>),
  'example-3':drawing("Kinematic link between two spring nodes",
    "A rigid lever pivots between A and B. A lies one arm length above the pivot and B lies two below it. The forces are 32 N right at A and 16 N left at B. Each node has its own horizontal spring to ground.",276,<>
    {hatch(22,16,13,62)}{hatch(385,187,13,62)}
    {coil(35,47,205)}{coil(205,218,385,7)}
    {rect(199,41,12,183,wash,ink,6)}
    <g transform="translate(205 104) rotate(90)">{support(0,0)}</g>
    {circle(205,47,4)}{circle(205,218,4)}
    {arrow(210,47,302,47)}{arrow(200,218,154,218)}
    {label(205,30,'A')}{label(205,244,'B')}
    {label(255,33,'32 N',red)}{label(165,203,'16 N',red)}
    {label(116,80,'40 N/mm')}{label(299,253,'30 N/mm')}
    {path('M311 47H382 M217 104H382 M377 47V218 M372 47h10 M372 104h10',1,gray)}
    {label(386,82,'a',ink,'start')}{label(386,161,'2a',ink,'start')}
    {label(97,120,'Ground pivot',gray)}
    {arrow(50,169,105,169,gray,true,1.2)}{label(121,174,'+x',gray)}
  </>),
  'assignment':drawing("Four nodes and two prescribed motions",
    "Three springs connect nodes 1 to 4 in order. Node 1 is fixed. Node 4 moves 1 mm right. At nodes 2 and 3 the applied forces point in opposite directions, toward each other.",219,<>
    {hatch(14,77,15,80)}{rect(353,80,12,72,paper)}
    {[29,139,249].map((x,i)=><g key={x}>{coil(x,117,x+110,5)}{label(x+55,154,i===1?'40':'20')}</g>)}
    {[29,139,249,359].map((x,i)=><g key={x}>{circle(x,117,4,ink,ink)}{label(i?x-16:29,i?88:64,String(i+1),inside)}</g>)}
    {path('M139 112V40 M249 112V40',1,gray)}
    {arrow(139,44,203,44)}{arrow(249,44,223.4,44)}
    {label(160,30,'100 N',red)}{label(248,30,'40 N',red)}
    {arrow(359,62,409,62,motion)}{label(376,46,'+1 mm',motion)}
    {label(199,193,'Spring rates in N/mm',gray)}
  </>),
} satisfies Figures
