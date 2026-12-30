import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'problem-4':drawing('Error along the locating edge',
    'The reference edge rotates about the first pad. The second pad is a distance s away with a transverse error of 0.012 mm. The allowable shift is 0.03 mm at the station 150 mm from the first pad. The inclination is exaggerated.',232,<>
    {span(45,355,39,137,'150 mm')}
    {path('M24 147H396',1.2,gray,'none','9 4')}
    {path('M45 147L370 70',2)}
    {circle(45,147,5,paper)}{circle(161,119.52,5,paper)}
    {label(45,127,'A')}{label(148,96,'B')}
    {path('M161 147V125M355 147V74',1,inside)}
    {path('M161 133H203M355 109L314 125V162',1,gray)}
    {label(210,137,'0.012 mm',inside,'start',15)}
    {label(314,179,'0.03 mm max.',inside,'middle',15)}
    {span(45,161,187,155,'s')}
    {label(210,218,'Schematic · rotation enlarged',gray,'middle',15)}
  </>),
  'example-1':drawing('A plate seated against five pads',
    'Plan looking down on the base. Three noncollinear contacts support the bottom face. Two separated side pads touch one long edge parallel to x. No clamp direction is used as an extra locating contact.',276,<>
    {rect(54,57,312,151,wash,ink)}
    {[[111,94],[310,94],[210,171]].map(([x,y])=><g key={x}>
      <circle cx={x} cy={y} r={13} fill={paper} stroke={inside} strokeWidth={1.65} strokeDasharray="4 3"/>
      {path('M'+(x-5)+' '+y+'h10 M'+x+' '+(y-5)+'v10',1.3,inside)}
    </g>)}
    {[119,303].map(x=><g key={x}>
      {path('M'+(x-15)+' 225l15 -17 15 17Z',1.7,ink,wash)}
      {hatch(x-22,225,44,10)}
    </g>)}
    {label(210,31,'Three contacts below',inside)}
    {path('M112 40V77M309 40V77',1,inside)}
    {label(209,262,'Side pads')}
    {arrow(331,246,382,246,gray,true,1.3)}{label(396,251,'x',gray)}
  </>),
  'example-2':drawing('A raised pad and a distant feature',
    'Plan view along a straight fence. One pad is fixed at zero. The other, 60 mm to its right, projects 0.03 mm past the original contact line. A feature is 180 mm from the fixed pad. The transverse scale is enlarged.',258,<>
    {hatch(32,168,356,11)}
    {path('M51 168V148L62 137L73 148V168Z',1.6,ink,wash)}
    {path('M147 168V115L158 104L169 115V168Z',1.6,ink,wash)}
    {axis(28,137,386,137)}
    {path('M62 137L350 38',1.9,ink)}
    {circle(62,137,4)}{circle(158,104,4)}
    {circle(350,38,5,red,red)}{label(308,23,'Feature',red)}
    {path('M176 104H249M213 104V137M209 112L213 104L217 112M209 129L213 137L217 129',1,gray)}
    {label(262,126,'0.03 mm')}
    {label(69,110,'Fixed')}
    {span(62,158,207,184,'60 mm')}
    {span(62,350,243,183,'180 mm')}
    {path('M350 50V165',1,gray,'none','4 4')}
    {label(283,204,'Offset enlarged',gray,'middle',15)}
  </>)
} satisfies Figures
