import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two temperatures at one fit",
    "A longitudinal section shows a cold 40.000 mm shaft inside a bore of 40.020 mm. The radial space is exaggerated. In service the shaft warms by 60 K and the surrounding housing warms by 10 K.",226,<>
    {hatch(95,23,230,31)}{hatch(95,148,230,31)}
    {rect(79,67,262,68,wash,ink,1)}
    {axis(55,101,363,101)}
    {label(210,44,'Housing +10 K')}{label(210,92,'Shaft +60 K')}
    {path('M72 67H50 M72 135H50 M56 67V135 M53 75L56 67L59 75 M53 127L56 135L59 127',1,gray)}
    {path('M330 54H370 M330 148H370 M364 54V148 M361 62L364 54L367 62 M361 140L364 148L367 140',1,gray)}
    <g transform="translate(38 101) rotate(-90)">{label(0,0,'Ø40.000 mm')}</g>
    <g transform="translate(393 101) rotate(-90)">{label(0,0,'Ø40.020 mm')}</g>
    {label(210,210,'Initial diameters · gap enlarged',gray,'middle',14)}
  </>),
  'example-3':drawing("Guide tongue through a reversal",
    "Two positions of a tongue between opposing guide faces. A rightward 40 N load seats it at the right face and a leftward 40 N load seats it at the left face. The 0.040 mm total free gap is exaggerated and elastic deflections are omitted.",229,<>
    {[0,210].map((dx,j)=><g key={dx} transform={`translate(${dx} 0)`}>
      {hatch(28,91,16,69)}{hatch(166,91,16,69)}{hatch(28,160,154,11)}
      {path(`M${j?44:76} 152v-71h23v-43h44v43h23v71Z`,1.7,ink,wash)}
      {j?arrow(67,56,15,56):arrow(143,56,195,56)}
      {label(105,25,j?'−40 N':'+40 N',red)}
      <g transform={j?'translate(90 0)':undefined}>{path('M44 125H76 M52 122L44 125L52 128 M68 122L76 125L68 128',1.4,inside)}</g>
    </g>)}
    {label(210,195,'Total gap 0.040 mm')}
    {label(210,218,'Gap enlarged · flexure omitted',gray,'middle',14)}
  </>),
  'problem-4':drawing("A locating pin and a long slot",
    "The rigid cover pivots on a snug left pin. The second pin is centered in a horizontal slot 150 mm away. The inset enlarges the two transverse spaces that together give 0.060 mm of clearance. The ends remain clear.",252,<>
    {rect(42,72,362,90,wash,ink,14)}
    {circle(75,117,15,paper)}
    {rect(295,97,100,40,paper,ink,20)}{circle(345,117,15,wash)}
    {axis(26,117,410,117)}{axis(75,48,75,180)}{axis(345,48,345,180)}
    {span(75,345,34,67,'150 mm')}
    {path('M75 137L100 188H122',1,gray)}
    {label(128,193,'Pivot',ink,'start')}
    {path('M332 103L266 70H214 M332 131L266 164H214',1,gray)}
    {circle(207,117,53,paper,ink)}
    {path('M172 79H242 M172 155H242',2.2)}
    {circle(207,117,26,wash)}
    {path('M207 79V91 M207 143V155 M203 85l4 6l4-6 M203 149l4-6l4 6',1.5,inside)}
    {label(207,122,'Pin')}
    {label(210,219,'Total across slot 0.060 mm',inside)}
    {label(210,239,'Clearances exaggerated',gray,'middle',14)}
  </>),
} satisfies Figures
