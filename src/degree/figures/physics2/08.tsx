import {guide,rise} from '../Plane'
import {green,motion,drawing,label,path,circle,span,axis,paper,gray,wash,red,inside,arrow,ink,type Figures} from '../Ink'

export const model={edition:'5f3d48997982', ...drawing('Two radii within the return layer',
  'Cross section normal to z. A central dot marks core current along +z. Crosses mark the return current along −z in the annular layer. Radii x and y lie inside this layer, with readings A and B respectively. Its outer radius is c.',247,<>
  {circle(159,121,106,wash,ink,1.9)}{circle(159,121,52,paper,ink)}{circle(159,121,24,wash,ink)}
  {circle(159,121,8,paper,inside)}{circle(159,121,2.4,inside,inside)}
  {[60,90,120,150,180,210,240,270,300].map(a=><g key={a} transform={`translate(159 121) rotate(${a}) translate(80 0) rotate(${-a})`}>
   {circle(0,0,8,paper,inside)}{path('M-4 -4L4 4M-4 4L4 -4',1.3,inside)}
  </g>)}
  {path('M159 121L214.16 74.72M159 121H250M159 121L235.25 194.63',1.7)}
  {circle(214.16,74.72,4,red)}{circle(250,121,4,red)}{circle(235.25,194.63,4,green)}
  {path('M218 74L268 53H295M255 121H295M239 195L268 197H295',1.1,gray)}
  {label(304,58,'x · A',red,'start')}{label(304,126,'y · B',red,'start')}{label(304,202,'c',green,'start')}
</>)}

export default {
  assignment:drawing('Two coaxial coils, viewed in section',
    'Two equal coils of radius 50 mm have centers 25 mm to either side of z = 0. Equal dot and cross patterns indicate matching current sense. The axial check positions are 0 and +5 mm. The comparison coil at zero is used separately.',254,<>
    {arrow(27,112,396,112,ink,true,1.5)}{axis(180,12,180,216)}
    {[133,227].map(x=><g key={x}>
     {guide(`M${x} 18V206`)}
     {circle(x,18,10,wash,inside)}{circle(x,18,3,inside,inside)}
     {circle(x,206,10,wash,inside)}{path(`M${x-5} 201l10 10m-10 0l10 -10`,1.7,inside)}
    </g>)}
    {arrow(133,70,171,70,motion)}{arrow(227,70,265,70,motion)}
    {rise(318,18,112,241,'50 mm')}
    {circle(180,112,3.3,red)}{circle(189.4,112,3.3,red)}
    {path('M189.4 116L248 143H261',1.2,red)}{label(272,149,'+5 mm',red,'start')}
    {label(165,133,'0',red)}{label(399,128,'z')}
    {span(133,227,240,220,'50 mm')}{label(81,172,'−25 mm')}{label(274,172,'+25 mm')}
  </>),
  'problem-5':drawing('Probe stations on the coil axis',
    'The coil appears edge-on through its center O. The two wire cross sections are each a from O. The probe visits the positive axis at a and then 2a from O. The current is unchanged.',245,<>
    {axis(34,116,395,116)}
    {axis(115,17,115,211)}
    {circle(115,33,10,paper,ink,1.5)}{circle(115,33,3,ink)}
    {circle(115,199,10,paper,ink,1.5)}{path('M110 194L120 204M110 204L120 194')}
    {label(137,38,'Coil',ink,'start')}
    <g transform="translate(115 116) rotate(-90)">{span(0,83,-52,-11,'a')}</g>
    {circle(115,116,2,ink)}{label(100,137,'O')}
    {circle(198,116,4,paper,red,2.5)}{circle(281,116,4,paper,red,2.5)}
    {label(198,97,'1',red)}{label(281,97,'2',red)}
    {span(115,198,164,125,'a')}{span(115,281,223,125,'2a')}
    {arrow(341,116,391,116,ink)}{label(383,101,'z')}
    {label(227,67,'Probe positions',gray)}
  </>),
  'example-1':drawing('Two contours about the wire axis',
    'A circular wire of radius a carries uniform current along +z, out of the page. Dashed circles about its axis indicate two candidate contours, one inside and one outside. Neither circulation is marked.',317,<>
    {circle(177,153,87,wash)}
    {[49,128].map(r=><circle key={r} cx="177" cy="153" r={r} stroke={inside} fill="none" strokeWidth={1.65} strokeDasharray="6 4"/>)}
    {circle(177,153,10,paper,red)}
    {circle(177,153,3,red,red)}
    {path('M187 153H264M254 150L264 153L254 156',1.2)}
    {label(242,143,'a')}
    {path('M205 112.789L273 48H333M286 219.685L309 258H333',1.1,inside)}
    {label(334,38,'r < a',inside)}
    {label(334,280,'r > a',inside)}
    {label(177,306,'I along +z',red)}
  </>),
  'example-3':drawing('End view of the two leads',
    'The lead on the left carries 2 A out of the page, along +z. The lead on the right carries 2 A into the page, along −z. Point P is midway between the two centers, which are 20 mm apart.',218,<>
    {axis(28,103,392,103)}
    {circle(81,103,18,wash)}{circle(339,103,18,wash)}
    {circle(81,103,4,red,red)}
    {path('M331 95L347 111M331 111L347 95',2.5,red)}
    {label(81,35,'+2 A',red)}{label(339,35,'−2 A',red)}
    {label(81,61,'Out',gray)}{label(339,61,'In',gray)}
    {circle(210,103,4,inside,inside)}{label(210,84,'P',inside)}
    {span(81,339,190,131,'20 mm')}
    {path('M210 115V158',.95,gray,'none','4 4')}
  </>)
} satisfies Figures
