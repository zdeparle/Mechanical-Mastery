import {drawing,axis,green,paper,motion,ink,wash,gray,red,circle,rect,arrow,span,label,hatch,path,type Figures} from '../Ink'
import {guide,tx,axes,rise} from '../Plane'

// One heavy horizontal stroke and two fine strokes mark a free surface.
function surface(x:number,y:number,end:number){
  const mid=(x+end)/2
  return <g>{path('M'+x+' '+y+'H'+end,1.8,green)}
    {path('M'+(mid-11)+' '+(y+5)+'h22m-15 4h8',1.2,green)}</g>
}
export const model={edition:'d4ed674e590d', ...drawing('Triangular window in elevation and section',
  'In elevation the horizontal top edge of width b is at the free surface. The sides converge to a tip h below it. A side section shows liquid on the left and gas at one pressure on the right. No resultant or line of action is shown.',239,<>
  {span(30,200,34,60,'b')}
  {path('M30 66H200L115 195Z',2,ink,wash)}
  {path('M65 119H165L159 128H71Z',1.2,gray,paper)}
  {rise(222,66,195,202,'h')}
  {path('M253 66H335V195H253Z',1.2,gray,wash)}
  {path('M25 66H206M250 66H335',2,green)}
  {path('M256 75h30M262 81h18M268 87h6',1.3,green)}
  {rect(335,66,8,129,paper,ink)}
  {label(290,127,'liquid')}{label(376,127,'gas')}{label(289,38,'surface',green)}
  {path('M289 44V62',1.2,green)}
  {label(115,226,'elevation')}{label(325,226,'section')}
</>)}

export default {
  'example-1':drawing('Lift to a fixed outlet',
    'Elevation of an open tank. The original depth is 2 m and the final depth is 0.50 m. The atmospheric discharge is 3 m above the floor. The cylinder has diameter 1 m.',315,<>
      {path('M151 105H223V249H151Z',0,green,wash)}
      {path('M151 83V249H223V83',2.6)}
      {surface(151,105,223)}
      {path('M151 213H223',2,green,'none','6 4')}
      {path('M209 231V54Q209 33 230 33H312',8)}
      {path('M209 231V54Q209 33 230 33H312',4,paper)}
      {arrow(318,33,381,33,motion)}
      {label(350,63,'Outlet')}
      {path('M144 33H216',1,gray)}{rise(66,33,249,144,'3.0 m')}{rise(134,105,249,144,'2.0 m')}
      {rise(274,213,249,230,'0.50 m')}
      {label(290,104,'Initial',green)}{path('M231 105h19',1.2,green)}
      {label(331,195,'Final',green)}{path('M224 213H273L301 190',1.2,green,'none','5 4')}
      {span(151,223,298,256,'Ø1.0 m')}
    </>),
  'example-2':drawing('Submerged rectangular panel',
    'Front elevation. The horizontal upper edge is 1 m below the free surface. The lower edge is 3 m below it. The width into the water face is 1.2 m. The dry back sees atmospheric pressure.',292,<>
      {surface(45,30,380)}
      {label(211,20,'Atmospheric surface',green)}
      {rect(174,102,86.4,144,wash)}
      {path('M174 102h86.4',3,green)}
      {rise(124,30,102,168,'1 m')}{rise(306,30,246,267,'3 m')}
      {label(218,178,'Panel')}
      {span(174,260.4,283,252,'1.2 m')}
      {path('M217 100V80H242',1,gray)}{label(245,74,'Top edge')}
    </>),
  'example-3':drawing('Profile of the uniform sheet',
    'The sheet lies between the x-axis and the parabola y = 4 − x². The ends lie at x = −2 cm and x = 2 cm. The vertical symmetry axis passes through the vertex.',258,<>
      {path('M118 215Q210 -153 302 215Z',2,green,wash)}
      {axes(210,215,8,377,32)}
      {tx(118,215,'−2')}{tx(210,215,'0')}{tx(302,215,'2')}
      {guide('M210 31H150')}{label(139,36,'4')}{label(226,20,'y (cm)',ink,'start')}
      {label(364,239,'x (cm)')}
      {path('M262 89.8L289 77H306',1,gray)}
      {label(333,66,'y = 4 − x²',green)}
    </>),
  'problem-2':drawing('Gate at the free surface',
    'A side section shows water on the left of a vertical gate. Its top edge coincides with the water surface and its lower edge is at depth H. Atmospheric air is on the right.',243,<>
      {path('M46 52H218V206H46Z',0,green,wash)}
      {surface(46,52,218)}
      {rect(218,52,12,154,paper,ink)}
      {path('M218 52v154',3,green)}
      {rise(349,52,206,237,'H')}
      {label(131,135,'Water',green)}
      {label(286,135,'Air')}
      {label(222,26,'Top edge')}{path('M224 32V48',1,gray)}
      {path('M45 206H218 M230 206H315',1.8)}
      {label(131,42,'Surface',green)}
    </>),
  'problem-3':drawing('Two water levels against the same wall',
    'The section is 1 m wide into the page. Left and right free surfaces are 2 m and 1 m above one horizontal floor. Both sides are vented. The positive horizontal direction is to the right.',270,<>
      {path('M87 58H201V220H87Z M219 139H333V220H219Z',0,green,wash)}
      {hatch(201,32,18,188)}{hatch(83,220,254,12)}
      {surface(87,58,201)}{surface(219,139,333)}
      {rise(68,58,220,82,'2 m')}{rise(352,139,220,338,'1 m')}
      {label(140,45,'Air')}{label(277,125,'Air')}
      {label(143,177,'Water',green)}{label(276,177,'Water',green)}
      {arrow(257,63,332,63,ink,true,1.5)}{label(296,50,'+x')}
      {label(210,258,'Width into page · 1 m')}
    </>),
  assignment:drawing('A pressurized tank with a hinged hatch',
    'Side section. The hatch is 0.90 m wide into the page, with its hinge 0.40 m below the water surface. Its latch 1.20 m lower resists opening to the right. Internal air pressure is 8.0 kPa gauge.',288,<>
      {path('M96 75H235V256H96Z',0,green,wash)}
      {path('M96 256V17H235V115 M235 235V256H96',3)}
      {surface(97,75,235)}
      {rect(231,115,8,120,paper)}
      {circle(235,115,6,ink)}{circle(235,115,2,paper)}
      {label(165,39,'8.0 kPa')}{label(165,59,'gauge')}
      {label(165,186,'Water',green)}
      {label(319,47,'Outside air')}
      {rise(72,75,115,91,'0.40 m')}{rise(72,115,235,91,'1.20 m')}
      {path('M243 115l30-24h29',1.25,gray)}{label(340,95,'Hinge')}
      {arrow(355,235,242,235,red)}{label(321,219,'Latch force',red)}
      {label(245,279,'Width into page · 0.90 m')}
    </>)
} satisfies Figures
