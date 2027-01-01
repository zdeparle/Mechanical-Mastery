import {drawing,axis,inside,green,ink,wash,gray,red,circle,arrow,label,path,type Figures} from '../Ink'
import {trace,guide,tx,axes} from '../Plane'

const {PI,cos,sin}=Math
function polar(x:number,y:number,s:number,r:(angle:number)=>number){
  return (angle:number)=>{
    const scaled=s*r(angle)
    return [x+scaled*cos(angle),y-scaled*sin(angle)] as const
  }
}
const petal=polar(188,150,74,a=>2*cos(3*a))
const right=polar(210,145,85,a=>1+cos(a))
const left=polar(210,145,85,a=>1-cos(a))
const sweep=polar(279,183,38,a=>2*a)
const conic=polar(191,183,2.43,a=>24/(1+1.5*cos(a)))
const heart=polar(141,150,30,a=>3*(1+cos(a)))
const spiral=polar(158,213,56,a=>2*a)
const outer=polar(278,211,4.55,a=>20+10*a)
const inner=polar(278,211,4.55,()=>12)
export const model={edition:'d9e39ac0966e', ...drawing('Distances measured from the right focus',
  'An ellipse has its major axis horizontal. The right focus is the origin O. The two horizontal rays to the vertices have lengths b to the left and a to the right. The associated directrix x = d lies beyond the right vertex.',244,<>
  <ellipse cx="155" cy="112" rx="120" ry="96" fill={wash} stroke={ink} strokeWidth="1.8"/>
  {axis(16,112,401,112)}{axis(227,18,227,217)}
  {path('M355 12V217',2.1,green)}{label(355,39,'x = d',green)}
  {arrow(227,112,35,112,red)}{arrow(227,112,275,112,red)}
  {circle(227,112,4,ink)}{label(226,135,'O')}{label(132,102,'b',red)}{label(250,102,'a',red)}
  {label(395,100,'x')}{label(356,235,'directrix',green)}
</>)}

export default {
  'example-1':drawing('A single petal of the rose',
    'Three equal petals meet at the origin. The highlighted petal is centered on the positive x-axis. Its tip has radius 2.',305,<>
      {path(trace(petal,-PI/6,PI/6)+'Z',2.1,green,wash)}
      {[2*PI/3,-2*PI/3].map(a=><g key={a}>{path(trace(petal,a-PI/6,a+PI/6)+'Z',1.65,ink)}</g>)}
      {axes(188,150,12,395,39,289)}
      {tx(336,150,'2')}{label(395,173,'x')}{label(206,22,'y')}
      {label(290,90,'First petal',green)}
      {path('M284 96l-30 30',1.2,gray)}
    </>),
  'example-2':drawing('Two radial boundaries',
    'Two oppositely oriented cardioids share the pole. The solid outline opens toward positive x and the dashed one toward negative x. Both are plotted on equal scales.',294,<>
      {axes(210,145,8,406,15,284)}
      {path(trace(right,0,2*PI,240),2.15,green)}
      {path(trace(left,0,2*PI,240),2.1,red,'none','6 4')}
      {label(19,171,'−2')}{label(395,178,'2')}
      {label(128,21,'1 − cos θ',red)}{label(292,21,'1 + cos θ',green)}
      {circle(210,145,3,ink)}{label(404,134,'x')}{label(228,18,'y')}
    </>),
  'example-3':drawing('One outward half turn',
    'A spiral starts at the origin and winds counterclockwise to the negative x-axis. Its point at angle π/2 is marked. Both axes use centimeters.',237,<>
      {axes(279,183,9,391,18,220)}
      {path(trace(sweep,0,PI,160),2.5,green)}
      {circle(279,183,3.4,ink,ink)}{circle(279,183-38*PI,4,red,red)}
      {label(341,62,'θ = π/2',red)}
      {label(82,208,'θ = π',green)}
      {label(295,22,'y')}{label(398,207,'x')}
      {label(136,33,'r = 2θ cm',green)}
    </>),
  'example-4':drawing('A conic with an offset directrix',
    'Detail of the start of the sweep. The focus is at the origin and the vertical directrix is at x = 16 mm. The probe is shown at θ = π/2 with its two reference distances. The full travel limit lies outside this detail.',246,<>
      {axes(191,183,11,370,42,224)}
      {path('M229.88 16V224',1.75,red,'none','6 4')}
      {path(trace(conic,0,1.92,155),2.5,green)}
      {guide('M191 124.68H229.88')}
      {path('M222 124.68v-8h8',1,gray)}
      {circle(191,183,3.8,ink,ink)}{circle(191,124.68,4,green,green)}
      {label(153,205,'Focus')}{label(296,159,'Start',green)}
      {path('M266 157L215 183',1,gray)}
      {label(123,130,'θ = π/2',green)}{path('M156 124.68H184',1,gray)}
      {label(304,40,'x = 16 mm',red)}{path('M235 35h16',1,red)}
      {label(208,22,'y')}{label(386,188,'x')}
      {label(77,32,'Detail',gray)}
    </>),
  'problem-2':drawing('A quarter of an annulus',
    'Two concentric circular arcs subtend 90 degrees. The outer radius is 6 cm, the inner radius 2 cm. Radial line segments close the area between the arcs.',254,<>
      {path('M111 36A174 174 0 0 1 285 210H169A58 58 0 0 0 111 152Z',2,green,wash)}
      {guide('M111 210V152M111 210H169')}
      {path('M111 194h16v16',1)}
      {arrow(111,210,234.04,86.96,ink,false,1.5)}
      {arrow(111,210,167.02,194.99,ink,false,1.4)}
      {label(193,102,'6 cm')}
      {path('M164 196l52-12h83',1,gray)}{label(335,188,'2 cm')}
      {label(96,228,'O')}{label(166,235,'90°',gray)}
    </>),
  'problem-3':drawing('The complete cardioid',
    'The curve is symmetric about the horizontal polar axis and has a cusp at the pole. The farthest point on the positive x-axis is 6 cm from the pole.',298,<>
      {path(trace(heart,0,2*PI,256),2.3,green)}
      {axes(141,150,12,383,66,289)}
      {circle(141,150,3,ink)}
      {path('M66 133H98L141 150',1,gray)}
      {label(61,124,'Pole')}
      {label(351,177,'6 cm')}
      {tx(321,150,'')}{label(382,138,'x')}{label(158,21,'y')}
    </>),
  'problem-5':drawing('The area swept out by the spiral',
    'The spiral starts at the pole, turns counterclockwise through a right angle and ends on the positive y-axis. Its final radius closes the shaded region.',252,<>
      {path(trace(spiral,0,PI/2)+'Z',1.9,green,wash)}
      {axes(158,213,12,356,68,230)}
      {path('M158 213V37.07',2.4,red)}
      {circle(158,213,3.3,ink)}
      {label(81,72,'Final ray',red)}
      {path('M104 79L158 103',1,gray)}
      {label(314,162,'r = 2θ mm',green)}
      {path('M262 157l-42-9',1,gray)}
      {label(144,235,'O')}{label(358,236,'x')}{label(177,22,'y')}
    </>),
  assignment:drawing('The cutter’s closed path',
    'A spiral forms the outer edge over a half turn. A circular arc of radius 12 mm forms the inside. Two straight cuts along the horizontal diameter close the insert at the left and right.',267,<>
      {path(trace(outer,0,PI,180)+'L223.4 211'+trace(inner,PI,0).replace(/^M/,'L')+'Z',2,green,wash)}
      {axis(15,211,401,211)}
      {circle(278,211,3.2,ink)}
      {arrow(278,211,250.7,163.71,ink,false,1.3)}
      {label(191,157,'R12')}{path('M212 153L251 164',1,gray)}
      {label(201,106,'r = 20 + 10θ',green)}
      {path('M202 87L205 45',1,gray)}
      {label(53,235,'θ = π')}{label(368,235,'θ = 0')}
      {label(280,241,'O')}{label(110,256,'Lengths in mm',gray)}
    </>)
} satisfies Figures
