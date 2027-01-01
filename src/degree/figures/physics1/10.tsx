import {coil,drawing,label,path,rect,circle,span,arrow,hatch,support,paper,ink,gray,wash,red,axis,inside,type Figures} from '../Ink'

export const model={edition:'d4a295f6ea7c', ...drawing('Tapered tie and compliant fixture in series',
  'At the left the tie begins with section area a. The axial coordinate increases rightward over length L and the section grows with x. A fixture of stiffness k joins the wide end to the applied pull. The elevation represents the changing area schematically.',203,<>
  {hatch(39,28,14,126)}{path('M53 73L251 54V126L53 107Z',1.9,ink,wash)}
  {rect(251,42,12,96,paper,ink)}
  {coil(263,90,351,6,10)}{arrow(351,90,400,90,red)}
  {axis(53,90,249,90)}
  {label(93,58,'area a')}{path('M83 61L55 73',1.2)}
  {label(163,45,'tie E')}{label(307,63,'k')}
  {span(53,251,169,137,'L')}{label(53,194,'x = 0')}{label(251,194,'x = L')}
</>)}

export default {
  'problem-2':drawing('A rigid beam on three taut hangers',
    'Three taut vertical ties run from fixed anchors to the left end, midpoint and right end of a rigid beam. Their axial stiffnesses are k₁, k₂ and k₃. A small additional load ΔP acts downward at the midpoint. The beam is drawn before the increment.',236,<>
    {hatch(38,17,344,13,10)}
    {span(73,210,64,39,'L/2')}{span(210,347,64,39,'L/2')}
    {[73,210,347].map((x,i)=><g key={x}>
      {rect(x-3,30,6,116,paper)}
      {circle(x,34,4)}
      {label(x+18,109,['k₁','k₂','k₃'][i],inside,'start')}
    </g>)}
    {rect(65,136,290,19,wash,ink,5)}
    {[73,210,347].map(x=><g key={x}>{circle(x,145.5,4)}</g>)}
    {label(140,151,'Rigid beam',ink,'middle',15)}
    {arrow(210,155,210,220,red)}{label(224,207,'ΔP',red,'start')}
  </>),
  'problem-3':drawing('Shear in a bonded pad',
    'The bottom of the 8.00 mm pad is fixed. The top plate moves 0.240 mm to the right under a horizontal force F. The dashed outline marks the original position of the pad. The shift is enlarged. The area bonded to each plate is 1200 square millimeters.',254,<>
    {path('M95 174H265L308 79H138Z',1.5,ink,wash)}
    {path('M95 174V79H265V174',1.2,gray,'none','6 4')}
    {rect(130,65,186,14,paper,ink,1)}
    {hatch(83,174,194,14,9)}
    {arrow(316,72,398,72,red)}{label(357,60,'F',red)}
    {path('M95 72V24 M138 60V24 M65 32H240 M83 28L95 32L83 36 M150 28L138 32L150 36',1,gray)}
    {label(158,25,'0.240 mm',ink,'start',15)}
    {path('M270 174H376 M315 79H376 M352 79V174 M348 91L352 79L356 91 M348 162L352 174L356 162',1,gray)}
    {label(352,131,'8.00 mm',ink,'middle',15)}
    {label(202,118,'Bond 1200 mm²',inside)}
    {label(202,145,'G = 3.00 MPa',inside)}
    {label(180,211,'Fixed base',ink)}
    {label(210,241,'Dashed outline at rest · shift enlarged',gray,'middle',14)}
  </>),
  'problem-5':drawing('Extension of a straight tie',
    'Two equal outward forces of 5.00 kN act through the centroid of a uniform 600 mm tie. Its cross-sectional area A is unknown. The allowed increase in length is 0.200 mm.',183,<>
    {span(82,338,42,71,'600 mm')}
    {rect(82,72,256,38,wash)}
    {axis(9,91,148,91)}{axis(306,91,409,91)}
    {arrow(82,91,16,91)}{arrow(338,91,404,91)}
    {label(47,72,'5.00 kN',red,'middle',15)}{label(373,72,'5.00 kN',red,'middle',15)}
    {label(229,97,'E = 200 GPa')}
    {path('M145 72L145 110',2,inside)}
    {path('M145 110L168 134H119',1,gray)}
    {label(111,139,'Area A',inside,'end')}
    {label(210,171,'Allowable extension 0.200 mm',gray)}
  </>),
  'example-1':drawing('Loaded bracket and diagonal cable',
    'The two-meter horizontal bracket has a pin on the left. Its uniform 100 N weight acts at midspan and another 300 N acts 1.50 m from the pin. The cable at the right end rises 30 degrees toward the left.',301,<>
    {hatch(31,14,18,218)}
    {path('M49 19L76 29L49 39Z M49 182L76 201L49 220Z',1.5,ink,wash)}
    {rect(67,193,316,16,wash,ink,5)}
    {path('M76 29L374 201',2.4)}
    {circle(76,29,5)}{circle(76,201,6)}{circle(374,201,5)}
    {label(113,25,'Cable',ink,'start')}
    {path('M313.38 166A70 70 0 0 0 304 200',1,gray)}
    {path('M315 156L348 125H377',1,gray)}
    {label(359,111,'30°')}
    {arrow(225,146,225,192)}{label(208,153,'100 N',red,'end')}
    {arrow(299.5,35,299.5,192)}{label(241,31,'300 N',red)}
    {path('M76 215V224M299.5 215V224M374 215V224',1,gray)}
    {span(76,299.5,246,224,'1.50 m')}{span(76,374,282,226,'2.00 m')}
  </>),
  'example-4':drawing('An adjustable weight on a leaning bar',
    'A one-meter uniform bar leans 60 degrees above a rough horizontal floor. Its upper end touches a smooth vertical stop. Its weight is 100 N. An additional 80 N weight is fixed at an adjustable point along the bar. The position shown is illustrative.',326,<>
    {hatch(27,262,248,13)}{hatch(275,28,12,247)}
    {path('M149 262L150 248.27L265.5 48.22L275 43.76L274 57.49L158.5 257.54Z',1.8,ink,wash)}
    {path('M149 262H232M206 262A57 57 0 0 0 177.5 212.64',1.2,gray)}
    {label(229,225,'60°')}
    {circle(212,152.88,3,red,red)}
    {arrow(212,153,212,195)}{label(185,177,'100 N',red,'end')}
    <g transform="translate(243.5 98.32) rotate(-60)">{rect(-15,-13,30,26,wash,ink,2)}</g>
    {path('M251 53L278 24H297M193 172H209',1,red)}
    {arrow(243.5,49,243.5,83)}{label(306,29,'80 N',red,'start')}
    {label(344,78,'Smooth',gray)}
    {label(154,304,'μₛ = 0.300',gray)}
    <g transform="translate(149 262) rotate(-60)">{span(0,252,-70,-24,'1.00 m')}</g>
    {label(340,215,'Trial',gray)}{label(340,240,'position',gray)}
  </>),
  'problem-1':drawing('A ramp load and a point force',
    'The left end is pinned and the right rolls on a level face. Across three meters the downward intensity rises linearly from zero to 400 N per meter. A separate 180 N force acts half a meter right of the left pin.',283,<>
    {rect(41,152,339,12,wash,ink,2)}
    {support(48,158)}{support(372,158,true)}
    {path('M48 151L372 43',1.6,red)}
    {Array.from({length:9},(_,i)=><g key={i}>{arrow(132+30*i,123-10*i,132+30*i,151,red,false,1.4)}</g>)}
    {arrow(102,47,102,151,red,false,2.6)}
    {label(104,32,'180 N',red)}{label(348,26,'400 N/m',red)}
    {path('M48 203V227H102V171M56 224L48 227L56 230M94 224L102 227L94 230M102 227H142',1,gray)}
    {label(151,232,'0.500 m',ink,'start',15)}
    {span(48,372,267,198,'3.00 m')}
  </>),
  assignment:drawing('Three hangers before loading',
    'The identical outer hangers connect directly to the ends of a level spreader. The fixed center hanger passes through a clearance hole and has a collar below the spreader. The gap g above that collar is exaggerated. A yoke transfers a centered load up to 3.20 kN to the spreader, clear of the collar.',330,<>
    {hatch(36,22,345,13,10)}
    {[73,347].map(x=><g key={x}>
      {rect(x-4,35,8,145)}
    </g>)}
    {rect(205,35,10,196,paper,ink)}
    {rect(56,176,308,20,wash,ink,1)}
    {path('M198 176V196M222 176V196M205 176V196M215 176V196',1,gray,'none','4 3')}
    {rect(191,228,38,11,paper,ink,2)}
    {path('M232 228H296M274 196V228M270 206L274 196L278 206M270 218L274 228L278 218',1,gray)}
    {label(293,218,'g')}
    {circle(73,186,4)}{circle(347,186,4)}
    {label(141,94,'Outer')}{label(141,119,'50 mm²',gray)}
    {label(278,94,'Center')}{label(278,119,'60 mm²',gray)}
    {path('M80 89H107M218 89H240',1,gray)}
    {path('M164 196V254H256V196',2)}{circle(210,254,4)}
    {arrow(210,259,210,314)}{label(229,305,'3.20 kN',red,'start')}
    {label(30,267,'Clearance',gray,'start')}{label(30,289,'enlarged',gray,'start')}
  </>)
} satisfies Figures
