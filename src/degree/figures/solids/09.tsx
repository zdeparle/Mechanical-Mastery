import {drawing,label,path,rect,circle,span,arrow,hatch,coil,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('A prop at the free end',
    'The cantilever is clamped on the left and carries uniform downward intensity w along length L. A rigid vertical prop contacts the right end without an initial gap. The prop supplies no bending couple.',251,<>
    {hatch(34,45,17,127,9)}
    {rect(51,111,324,16,wash,ink)}
    {path('M51 56H366',1.6,red)}
    {Array.from({length:10},(_,i)=><g key={i}>{arrow(51+35*i,56,51+35*i,110,red,false,1.4)}</g>)}
    {label(268,50,'w',red)}
    {rect(358,135,16,79,paper,ink)}
    {circle(366,131,4)}
    {hatch(328,214,75,12)}
    {label(307,186,'Prop',ink,'end')}{path('M318 181H355',1,gray)}
    {span(51,366,29,47,'L')}
  </>),
  'example-3':drawing('A probe on the opposite side of the beam',
    'An isometric view. The beam extends 0.50 m from its clamp along +x. A rigid arm crosses its end along y. A downward 100 N force acts 0.30 m along +y from the beam axis. A probe sits on the same arm at y = −0.20 m.',344,<>
    {path('M282 12L365 59.9V129L282 81.1Z',1.5,ink,wash)}
    {path('M286 29L311 29.5M286 40L330 40.5M286 51L349 51.5M286 62L360 62.5M286 73L360 73.5M297 84L360 84.5M314 96L360 96.5M332 107L360 107.5M351 118L360 118.5',.9,gray)}
    {path('M321 64L143.465 166.5',20,ink)}
    {path('M321 64L143.465 166.5',16,wash)}
    {path('M72.451 125.5L249.986 228',14,ink)}
    {path('M72.451 125.5L249.986 228',10,paper)}
    {circle(143.465,166.5,5,wash)}
    {circle(72.451,125.5,5,inside,inside)}
    {label(66,86,'Probe',inside)}
    {path('M72.45 97V115',1.25,inside)}
    {circle(249.986,228,4,red,red)}
    {arrow(249.986,140,249.986,224)}
    {label(263,160,'100 N',red,'start')}
    <g transform="translate(143.465 166.5) rotate(-30)">{span(0,205,-49,-14,'0.50 m')}</g>
    <g transform="translate(72.451 125.5) rotate(30)">{span(0,82,53,15,'0.20 m')}{span(82,205,53,15,'0.30 m')}</g>
    {arrow(334,260,297.63,281,gray,true,1.3)}{arrow(334,260,370.37,281,gray,true,1.3)}
    {arrow(334,260,334,218,gray,true,1.3)}
    {label(284,294,'x',gray)}{label(386,294,'y',gray)}{label(334,206,'z',gray)}
    {label(208,329,'Rigid crossarm',gray)}
  </>),
  assignment:drawing('A spring initially clear of the tip',
    'A 2.0 m cantilever has uniform downward loading of 600 N per meter. A 30 N/mm spring is grounded beneath the tip. Its top seat starts 6 mm clear of the beam. The gap is enlarged.',287,<>
    {hatch(33,43,17,123)}
    {rect(50,90,289,16,wash,ink)}
    {path('M50 44H330',1.6,red)}
    {Array.from({length:11},(_,i)=><g key={i}>{arrow(50+i*28,44,50+i*28,89,red,false,1.4)}</g>)}
    {label(190,28,'600 N/m',red)}
    {span(50,330,144,112,'2.0 m')}
    {rect(308,166,44,7,wash,ink)}
    <g transform="translate(330 173) rotate(90)">{coil(0,0,80,5,12)}</g>
    {hatch(294,253,71,10)}
    {path('M346 106H395M357 166H395M388 106V166M384 116L388 106L392 116M384 156L388 166L392 156',1,gray)}
    {label(365,142,'6 mm',ink)}
    {label(298,220,'30 N/mm',ink,'end')}
    {label(122,201,'Gap enlarged',gray)}
  </>)
} satisfies Figures
