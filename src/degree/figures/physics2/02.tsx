import {drawing,label,path,circle,arrow,hatch,paper,ink,gray,red,inside,type Figures} from '../Ink'

export default {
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
