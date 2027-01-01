import {tx} from '../Plane'
import {wash,green,rect,axis,drawing,label,path,circle,arrow,hatch,paper,ink,gray,red,inside,type Figures} from '../Ink'

export const model={edition:'b323ece54ac5', ...drawing('Field readings through a charged layer',
  'The layer occupies x from zero to h. Three taps report signed electric field components a at the left face, b midway and c at the right face. The charge density varies linearly. No sign of density or external field is specified.',213,<>
  {rect(85,47,250,104,wash,gray)}
  {path('M85 39V157M335 39V157',2)}
  {axis(210,46,210,158)}
  {[85,210,335].map((x,i)=><g key={x}>
    {label(x,25,['a','b','c'][i],red)}
    {path(`M${x} 34V99`,1.5,red)}{circle(x,99,5,paper,red,2)}
  </g>)}
  {label(210,132,'permittivity p')}
  {arrow(38,171,392,171,ink,true,1.4)}{label(397,194,'x')}
  {tx(85,171,'0')}{tx(210,171,'h/2')}{tx(335,171,'h')}
</>)}

export default {
  assignment:drawing('Core and isolated sleeve',
    'A cross section shows a conducting core of radius 1 mm carrying +3 nC/m. A separate conducting sleeve with net −2 nC/m occupies radii 4 to 5 mm. The gap and exterior are vacuum. No charge split between sleeve faces is shown.',241,<>
    {circle(156,117,95,wash,ink,1.8)}{circle(156,117,76,paper,ink)}
    {circle(156,117,19,wash,ink,1.8)}
    {axis(156,11,156,223)}{axis(42,117,263,117)}
    {circle(156,117,2.5,ink)}
    {path('M165 107L259 53H279',1.2)}{label(286,58,'1 mm',ink,'start')}
    {path('M230.6 102.5L265 95H279',1.2)}{label(286,100,'4 mm',ink,'start')}
    {path('M249.67 132.83L265 139H279',1.2)}{label(286,144,'5 mm',ink,'start')}
    {label(129,81,'+3 nC/m',red)}{label(155,165,'vacuum',gray)}
    {path('M218 176L257 195H273',1.2,green)}
    {label(280,200,'−2 nC/m',green,'start')}{label(279,224,'sleeve total',green,'start')}
  </>),
  'example-1':drawing('The chosen normal sets the sign',
    'Edge view of a flat aperture. The chosen area normal points straight up. The field points down and right, making 120 degrees with the chosen normal. Aperture area is 30 square centimeters.',254,<>
    {path('M40 147H368',3,ink)}
    {path('M40 137V157M368 137V157',2)}
    {arrow(178,147,178,21,gray,true,1.7)}{label(161,33,'n',gray)}
    {arrow(178,147,316.564,227,inside,true)}
    {path('M178 87A60 60 0 0 1 229.962 177',1.45,gray)}
    {label(265,108,'120°')}
    {label(313,188,'800 N/C',inside,'start')}
    {label(56,173,'30 cm²',ink,'start')}
    {circle(178,147,3,ink)}
  </>),
  'example-3':drawing('A charge in a closed cavity',
    'A cross-section through an isolated conductor. Its net charge before insertion is −2 nC. An additional +7 nC charge sits in the empty cavity without touching the metal. Inner and outer surfaces are shown without any charge distribution.',254,<>
    {hatch(46,40,288,174,11)}
    {circle(168,125,60)}
    {circle(153,119,12,paper,red,1.8)}
    {path('M147 119H159M153 113V125',1.8,red)}
    {label(168,156,'+7 nC',red)}
    {path('M228 125H293L355 70H383',1.2,ink)}
    {label(369,53,'Inner')}
    {path('M307 214L337 233H353',1,ink)}
    {label(378,239,'Outer')}
    {label(167,23,'Metal total −2 nC')}
  </>)
} satisfies Figures
