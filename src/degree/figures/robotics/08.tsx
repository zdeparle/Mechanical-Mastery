import {drawing,arrow,axis,circle,hub,label,path,rect,span,gray,ink,inside,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Tool force resolved in the base frame",
    "The elbow is 0.4 m right of the shoulder. The tool is 0.3 m above the elbow. The arm exerts a 20 N force to the right and a 10 N force downward at the tool, with no local couple.",261,<>
    {path('M64 185H232V59',14)}{path('M64 185H232V59',10,wash)}
    {hub(64,185,13)}{hub(232,185,12)}
    {circle(232,59,6)}
    {arrow(239,59,365,59)}
    {arrow(232,66,232,129)}
    {label(303,44,'20 N',red)}{label(248,114,'10 N',red,'start')}
    {label(186,118,'0.3 m')}
    {span(64,232,228,204,'0.4 m')}
    {label(309,250,'Force on workpiece',gray,'middle',15)}
    {arrow(54,110,103,110,gray,true,1.2)}{arrow(54,110,54,61,gray,true,1.2)}
    {label(116,115,'x',gray)}{label(54,49,'y',gray)}
  </>),
  'example-3':drawing("Two pads and a required wrench",
    "The two pads contact the plate at x equal to −30 and +30 mm. Opposing inward normals are shown separately from the required 40 N upward and 20 N horizontal components and 0.600 N·m counterclockwise moment. The second trial reverses the horizontal component.",261,<>
    {rect(43,45,122,100,wash,ink,4)}
    {rect(22,72,21,46)}{rect(165,72,21,46)}
    {axis(104,28,104,174)}
    {circle(104,95,3.5,inside,inside)}
    {arrow(18,95,43,95)}{arrow(190,95,165,95)}
    {label(34,57,'Nₗ',red)}{label(178,57,'Nᵣ',red)}
    {span(43,104,184,150,'30')}{span(104,165,184,150,'30')}
    {label(104,214,'Pads · mm',gray,'middle',15)}
    {path('M208 15V225',1,gray,'none','4 5')}
    {circle(303,125,4,ink,ink)}
    {arrow(303,120,303,20)}{arrow(308,125,358,125)}
    {label(318,49,'40 N',red,'start')}{label(361,112,'20 N',red)}
    {path('M254 125A49 49 0 0 0 349 141.9',1.9,red)}{arrow(344,152,349,141.9)}
    {label(313,199,'+0.600 N·m',red)}
    {label(313,222,'First trial',gray,'middle',15)}
    {label(210,251,'Second trial reverses only the 20 N',gray,'middle',14)}
  </>),
  'assignment':drawing("Tool-center load and the gripper contacts",
    "An arm with 0.30 m horizontal and 0.20 m vertical links applies 50 N upward and a counterclockwise couple of 0.80 N·m at the tool. Gripper contacts are 0.040 m to either side of that center.",257,<>
    {path('M30 183H150V103',13)}{path('M30 183H150V103',9,wash)}
    {hub(30,183,10)}{hub(150,183,10)}
    {circle(150,103,5)}{arrow(150,96,150,16)}
    {label(111,32,'50 N',red)}
    {path('M185 103A35 35 0 0 0 115 103',1.8,red)}
    {arrow(117,92,115,103)}{label(105,66,'0.80 N·m',red,'end',15)}
    {label(101,149,'0.20 m')}
    {span(30,150,232,202,'0.30 m')}
    {path('M215 13V241',1,gray,'none','4 5')}
    {label(320,43,'Gripper detail',gray,'middle',15)}
    {rect(264,77,108,72,wash,ink,3)}
    {rect(244,90,20,46)}{rect(372,90,20,46)}
    {axis(318,65,318,172)}{circle(318,113,4,inside,inside)}
    {circle(264,113,3,inside,inside)}{circle(372,113,3,inside,inside)}
    {span(264,318,192,155,'40')}{span(318,372,192,155,'40')}
    {label(319,221,'Offsets in mm',gray,'middle',15)}
  </>),
} satisfies Figures
