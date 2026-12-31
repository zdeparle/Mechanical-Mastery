import {drawing,ink,paper,wash,red,gray,inside,path,rect,circle,label,arrow,hatch,coil,type PairDrawings} from '../Ink'

export default {
  a:drawing('Sliding jaws of the light fixture',
    'An elastic specimen lies between two sliding jaws. Each jaw also has its own elastic support. The positive displacement coordinate on each side points right.',176,<>
      {hatch(14,67,12,65)}
      {hatch(394,67,12,65)}
      {coil(26,100,106,5,9)}
      {coil(314,100,394,5,9)}
      {rect(151,94,118,12,paper,inside)}
      {path('M178 95 l5 10 M191 95 l5 10 M204 95 l5 10 M217 95 l5 10 M230 95 l5 10 M243 95 l5 10',1,inside)}
      {[132,288].map(x=><g key={x}>
      {rect(x-26,76,52,48,wash,ink,3)}
      {path('M'+(x-30)+' 132h60',1.3)}
      {circle(x-13,128,4,paper)}
      {circle(x+13,128,4,paper)}
      {arrow(x-25,53,x+25,53,ink,true,1.7)}
      </g>)}
      {label(210,74,'Specimen',inside)}

      {label(132,35,'+x')}
      {label(288,35,'+x')}
      {label(210,160,'Separate supports')}
    </>),
  b:drawing('Drive inputs on the heavy fixture',
    'On the heavy fixture the drive forces have signed coefficients of 8 N at jaw 1 and −4 N at jaw 2, both multiplying cos(20t). Both positive jaw coordinates point right.',224,<>
      {hatch(14,67,12,65)}
      {hatch(394,67,12,65)}
      {coil(26,100,106,5,9)}
      {coil(314,100,394,5,9)}
      {rect(151,94,118,12,paper,inside)}
      {path('M178 95 l5 10 M191 95 l5 10 M204 95 l5 10 M217 95 l5 10 M230 95 l5 10 M243 95 l5 10',1,inside)}
      {[132,288].map(x=><g key={x}>
      {rect(x-26,76,52,48,wash,ink,3)}
      {path('M'+(x-30)+' 132h60',1.3)}
      {circle(x-13,128,4,paper)}
      {circle(x+13,128,4,paper)}
      {arrow(x-25,53,x+25,53,ink,true,1.7)}
      </g>)}
      {label(210,74,'Specimen',inside)}

      {label(132,36,'+x₁')}
      {label(288,36,'+x₂')}
      {label(132,106,'1')}
      {label(288,106,'2')}
      {path('M132 136 V150 M288 136 V150',1,gray)}
      {label(132,175,'8 N',red)}
      {label(288,175,'−4 N',red)}
      {label(210,208,'Force coefficients of cos(20t)',red)}
    </>),
} satisfies PairDrawings
