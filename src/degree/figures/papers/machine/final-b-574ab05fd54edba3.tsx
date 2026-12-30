import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Clutch stack and annular contact",
    "An axial cut shows three active interfaces between four friction elements under equal axial loading. The end view shows an inner contact radius of 45 mm and an outer radius of 85 mm.",224,<>
    {[0,1,2,3].map(i=><g key={i}>
      {[41,145].map(y=><g key={y}>{rect(53+i*22,y,22,32,i%2?paper:wash)}</g>)}
    </g>)}
    {[75,97,119].map((x,i)=><g key={x}>
      {path(`M${x} 41V73M${x} 145V177`,2.5,inside)}
      {label(x,33,String(i+1),inside)}
    </g>)}
    {axis(17,109,181,109)}
    {[57,161].map(y=><g key={y}>{arrow(12,y,49,y)}{arrow(182,y,145,y)}</g>)}
    {circle(306,109,68,wash)}{circle(306,109,36)}
    {axis(214,109,398,109)}{axis(306,29,306,188)}
    {circle(306,109,2,ink)}
    {arrow(306,109,354.08,60.92,ink,false,1.2)}
    {arrow(306,109,280.54,134.46,ink,false,1.2)}
    {label(374,49,'R85')}{label(239,156,'R45')}
    {label(97,207,'Axial section',gray,'middle',15)}{label(305,207,'Radii in mm',gray,'middle',15)}
  </>),
  5:drawing("Opposed seats at assembly",
    "The unloaded seat paths of 40 and 120 N/μm face each other with 10 μm total free play. The unconstrained thermal closure is 25 μm in total. The sketch shows only the initial state.",188,<>
    {hatch(20,47,11,78)}{hatch(389,47,11,78)}
    {axis(10,86,410,86)}
    {coil(31,86,153,7)}{coil(267,86,389,7)}
    {rect(153,56,15,60)}{rect(252,56,15,60)}
    {span(168,252,37,52,'10 μm')}
    {label(93,57,'40 N/μm',inside)}{label(327,57,'120 N/μm',inside)}
    {arrow(33,144,94,144,motion,true)}{arrow(387,144,326,144,motion,true)}
    {label(210,149,'25 μm free closure',motion)}
    {label(210,180,'Total play enlarged',gray,'middle',14)}
  </>),
  12:drawing("Strip and groove at 20 °C",
    "An aluminum groove is 40.00 mm wide at 20 °C, around a polymer strip of width 39.94 mm. The cold clearance is exaggerated. Their respective expansion coefficients are 23 and 80 μm/(m·K).",210,<>
    {path('M21 68H72V134H348V68H399V175H21Z',1.6,ink,wash)}
    {rect(92,72,236,62,paper,ink,3)}
    {span(72,348,33,65,'Groove 40.00 mm')}
    {span(92,328,61,69,'Strip 39.94 mm')}
    {label(210,109,'Polymer · 80 μm/(m·K)',inside)}
    {label(210,160,'Aluminum · 23 μm/(m·K)')}
    {label(210,201,'Clearance exaggerated',gray,'middle',14)}
  </>),
  16:drawing("Housing width and insert",
    "Dimension D spans two equal wall thicknesses t, an insert of width d and a remaining clearance g. The sketch is schematic with the full available gap collected at one side.",186,<>
    {rect(39,60,54,59)}{rect(327,60,54,59)}
    {rect(93,72,179,47,paper)}
    {span(39,381,36,56,'D')}
    {span(39,93,148,121,'t')}{span(93,272,148,121,'d')}
    {span(272,327,148,121,'g')}{span(327,381,148,121,'t')}
    {label(182,101,'Insert')}
    {label(210,171,'Schematic',gray,'middle',14)}
  </>),
  17:drawing("Three fasteners and a vertical load",
    "The fasteners are at (−40, −20), (+40, −20) and (0, +40) mm. A 3.0 kN downward load acts at x = +60 mm. O marks the centroid and +y points up.",251,<>
    {path('M55 184V128L154 21H213L339 100V184Z',1.5,ink,wash)}
    {axis(20,125,395,125)}{axis(184,8,184,220)}
    {[[104,165],[264,165],[184,45]].map(([x,y])=><g key={x}>
      {circle(x,y,11)}{circle(x,y,6,wash)}{path(`M${x-16} ${y}h32 M${x} ${y-16}v32`,1,gray)}
    </g>)}
    {circle(184,125,3,ink)}{label(167,114,'O')}{label(130,23,'+y',gray,'end',14)}
    {label(95,68,'(0, +40)',ink,'end',14)}
    {label(104,207,'(−40, −20)',ink,'middle',14)}{label(257,207,'(+40, −20)',ink,'middle',14)}
    {arrow(304,65,304,149)}{label(327,76,'3.0 kN',red,'start')}
    {label(318,48,'x = +60',ink,'start',14)}
    {label(210,239,'Coordinates in mm',gray,'middle',14)}
  </>),
  20:drawing("Scanner and two belt spans",
    "Two belt tensions pull opposite ends of a 25 kg translating sled. For positive acceleration to the right, a 50 N drag force points left. Tensions are identified only by their side of the sled.",207,<>
    {path('M69 128H351',1.6)}{hatch(122,128,176,8)}
    {rect(150,53,120,75,wash,ink,3)}
    {label(210,97,'25 kg')}
    {arrow(145,72,39,72)}{arrow(275,72,381,72)}
    {label(90,57,'Left pull',red)}{label(329,57,'Right pull',red)}
    {arrow(145,111,67,111)}{label(56,116,'50 N',red,'end')}
    {arrow(167,27,253,27,motion,true)}{label(266,32,'+a',motion,'start')}
    {label(210,166,'Combined tension 520 N')}
    {label(210,193,'Arrows show directions only',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
