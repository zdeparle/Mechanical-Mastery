import {drawing,axis,green,motion,ink,wash,gray,red,circle,rect,arrow,span,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes,rise} from '../Plane'

export const model={edition:'5ae5464d7fb4', ...drawing('Profile and end view of the reflector',
  'The side profile has x increasing to the right and radius r upward. Its ends have factors u and v. In the end view the curved face lies between concentric rim arcs and spans an angle f about the axis. Straight edges show the radial limits.',219,<>
  {axes(30,166,17,203,30,166)}{label(18,23,'r')}{label(201,187,'x')}
  {guide(trace(r=>[30+r*r/142,166-r],0,54))}
  {path(trace(r=>[30+r*r/142,166-r],54,140),3,red)}
  {path('M50.54 112V166M168.03 26V166',1,gray,'none','4 4')}
  {circle(50.54,112,3.5,ink)}{circle(168.03,26,3.5,ink)}
  {label(86,117,'z = u')}{label(127,24,'z = v')}
  {path('M391 114A83 83 0 1 0 249.31 172.69L285.37 136.63A32 32 0 1 1 340 114Z',1.8,ink,wash)}
  {path('M391 114A83 83 0 1 0 249.31 172.69M340 114A32 32 0 1 0 285.37 136.63',2,red)}
  {circle(308,114,3,ink)}{path('M308 114H340M308 114L285.37 136.63',1,gray)}
  {path('M359 114A51 51 0 1 0 271.94 150.06',1.4,ink)}{label(308,81,'f')}
  {label(107,207,'side profile')}{label(312,207,'end view')}
</>)}

export default {
  'example-1':drawing('Footprint and one transverse section',
    'In plan the circular base has radius 3 cm. A chord at a chosen x is drawn perpendicular to the x-axis. The separate section is an equilateral triangle with that same chord as its base.',243,<>
      {label(103,23,'Plan',gray)}{label(318,23,'Section A–A',gray)}
      {circle(104,126,81,wash)}
      {axis(12,126,202,126)}{label(202,117,'x')}
      {arrow(104,126,46.72,68.72,ink,false,1.3)}{label(58,116,'3 cm')}
      {circle(104,126,2,ink)}
      {path('M144.5 55.852V196.148',2.8,green)}
      {label(145,46,'A',green)}{label(145,217,'A',green)}
      {path('M250 184L320.15 62.5L390.3 184Z',1.9,ink,wash)}
      {path('M250 184H390.3',2.8,green)}
      {path('M278 120l13 7 M349 127l13-7 M320 177v14',1.35)}
      {label(320,212,'Chord',green)}
    </>),
  'example-2':drawing('A region next to the axis',
    'In the first quadrant the area between the x-axis and the parabola y = 1 − x² runs from x = 0 to x = 1. The y-axis is the rotation axis.',237,<>
      {path('M114 195V47Q188 47 262 195Z',1.9,green,wash)}
      {axes(114,195,14,355,72)}
      {ty(114,47,'1')}{tx(114,195,'0')}{tx(262,195,'1')}
      {label(125,23,'y',ink,'start')}{label(361,216,'x')}
      {path('M188 84l88-24h18',1,gray)}
      {label(272,49,'y = 1 − x²',green)}
      {path('M95 146C55 144 56 124 111 124C158 124 170 146 130 146',1.5,motion)}
      {arrow(137,146,124,146,motion,false,1.4)}
    </>),
  'example-3':drawing('Cable between two anchors',
    'The cable rises from the origin along y = (2/3)x to the power 3/2, with the second anchor above x = 3 m. Horizontal and vertical scales are equal.',256,<>
      {axes(110,216,13,330,83)}
      {path(trace(u=>[110+52*u,216-52*(2/3)*u**1.5],0,3),2.65,green)}
      {guide('M266 216V35.87')}
      {circle(110,216,4)}{circle(266,35.87,4)}
      {label(122,24,'y (m)',ink,'start')}{label(342,239,'x (m)')}
      {[1,2,3].map(n=><g key={n}>{tx(110+52*n,216,String(n))}{ty(110,216-52*n,String(n))}</g>)}
      {label(96,238,'0')}
    </>),
  'example-4':drawing('One region on both sides of the axis',
    'The region extends from x = −1 to 2 cm, above the x-axis and below y = 2 + x. The vertical rotation axis passes through the region at x = 0.',266,<>
      {path('M114 227V177L264 27V227Z',1.95,green,wash)}
      {axes(164,227,12,333,56)}
      {ty(164,177,'1')}{ty(164,127,'2')}{ty(164,27,'4')}
      {tx(114,227,'−1')}{tx(164,227,'0')}{tx(214,227,'1')}{tx(264,227,'2')}
      {label(176,21,'y (cm)',ink,'start')}{label(337,249,'x (cm)')}
      {label(332,71,'y = 2 + x',green)}
      {path('M284 73H250L233 58',1,gray)}
      {path('M146 204C110 203 111 187 164 187C209 187 217 204 185 204',1.6,motion)}
      {arrow(190,204,175,204,motion,false,1.4)}
    </>),
  'problem-1':drawing('Two lobes with opposite signs',
    'The line y = x and the cubic y = x³ meet at x = −1, 0 and 1. Both enclosed lobes are shaded. The straight line is dashed.',260,<>
      {path('M105 233L315 23C245 233 175 23 105 233Z',1,gray,wash)}
      {axes(210,128,10,380,37,245)}
      {path('M105 233C175 23 245 233 315 23',2.4,green)}
      {path('M105 233L315 23',2,red,'none','6 4')}
      {tx(105,128,'−1')}{tx(315,128,'1')}
      {ty(210,23,'1')}{ty(210,233,'−1')}
      {label(375,152,'x')}{label(229,21,'y')}
      {label(90,45,'y = x',red)}{path('M87 54h58',1.8,red,'none','6 4')}
      {label(328,206,'y = x³',green)}{path('M294 216h64',2.35,green)}
    </>),
  'problem-2':drawing('A segment crossing a rotation axis',
    'A vertical segment from y = −2 to y = 5 crosses a horizontal rotation axis at y = 1. The swept cross section is left for you to construct.',245,<>
      {axis(43,135,378,135)}
      {label(311,122,'y = 1',motion)}
      {path('M194 31V213',3,green)}
      {circle(194,31,4,green,green)}{circle(194,213,4,green,green)}
      {label(215,36,'y = 5',green,'start')}{label(215,219,'y = −2',green,'start')}
      {path('M97 118C97 83 117 85 117 135C117 185 97 187 97 152',1.7,motion)}
      {arrow(97,159,97,146,motion,false,1.4)}
    </>),
  'problem-3':drawing('Rectangle in the generating plane',
    'A filled rectangle spans x = −2 to 2 cm and y = 0 to 3 cm. Its vertical line of symmetry is the axis of rotation.',222,<>
      {rect(98,31,200,150,wash,green)}
      {axes(198,181,11,361,43)}
      {ty(198,31,'3')}
      {tx(98,181,'−2')}{tx(198,181,'0')}{tx(298,181,'2')}
      {label(215,24,'y (cm)',ink,'start')}{label(361,205,'x (cm)')}
      {path('M180 114C140 113 141 94 198 94C246 94 256 114 219 114',1.6,motion)}
      {arrow(223,114,208,114,motion,false,1.4)}
    </>),
  'problem-4':drawing('Tapered profile before rotation',
    'A straight sloping line rises from radius 1 cm at the left to radius 4 cm at the right over an axial run of 4 cm. It stays above the axis. Only the solid inclined line rotates.',258,<>
      {axis(16,194,398,194)}
      {path('M105 154L265 34',3,green)}
      {circle(105,154,3.6,green,green)}{circle(265,34,3.6,green,green)}
      {rise(83,154,194,99,'1 cm')}{rise(298,34,194,271,'4 cm')}
      {span(105,265,245,201,'4 cm')}{guide('M105 159V194M265 39V194')}
      {path('M357 181C357 146 376 147 376 194C376 239 357 242 357 208',1.65,motion)}
      {arrow(357,213,357,201,motion,false,1.4)}
    </>),
  'problem-5':drawing('Rotation above a parabolic segment',
    'The shaded region lies above y = x² and below y = 4. It extends from x = −2 to 2. A separate horizontal rotation axis passes through y = 5.',269,<>
      {path('M134 73Q210 377 286 73Z',1.8,green,wash)}
      {axes(210,225,9,377,44)}
      {axis(35,35,379,35)}
      {label(324,25,'y = 5',motion)}
      {guide('M134 73V225 M286 73V225')}
      {label(317,78,'y = 4',green)}
      {label(333,176,'y = x²',green)}
      {path('M300 180H251.35',1,gray)}
      {tx(134,225,'−2')}{tx(210,225,'0')}{tx(286,225,'2')}
      {label(228,22,'y')}{label(379,246,'x')}
    </>),
  assignment:drawing('Axial section through the sleeve',
    'A hollow, tapered sleeve is 80 mm long. Its bore has radius 10 mm throughout. The outer radius grows from 15 to 30 mm. Heavy lines mark the two annular faces and the outer taper for coating.',290,<>
      {path('M88 88L328 43V103H88Z M88 178L328 223V163H88Z',1.6,ink,wash)}
      {path('M88 103V88L328 43V103 M88 163V178L328 223V163',3,green)}
      {axis(28,133,397,133)}
      {rise(68,88,133,82,'15')}{rise(351,43,133,335,'30')}
      {rise(351,133,163,335,'10')}
      {label(202,123,'Masked bore')}
      {label(110,34,'Coating',green)}{path('M147 39L177 71',1,gray)}
      {span(88,328,268,231,'80 mm')}
      {path('M88 184V230',1,gray)}
      {label(360,271,'mm',gray)}
    </>)
} satisfies Figures
