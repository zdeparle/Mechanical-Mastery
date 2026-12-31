import {drawing,ink,paper,wash,inside,path,rect,label,type PairDrawings} from '../Ink'

export default {
  b:drawing('Clamp channels after the readout change',
    'Two buttons on one jaw report left and right reactions. The shared reference term r enters the left error as r + a and the right error as 2r + b.',229,<>
      {rect(66,21,288,29,wash,ink,2)}
      {label(210,41,'Clamping jaw')}
      {[105,315].map(x=><g key={x}>
      {rect(x-13,50,26,9,paper)}
      {rect(x-24,59,48,17,wash,ink,3)}
      {path('M'+x+' 76v24',1.5,ink)}
      {rect(x-69,100,138,71,paper,ink,2)}
      </g>)}
      {label(105,126,'Left error')}
      {label(315,126,'Right error')}
      {label(105,154,'r + a',inside)}
      {label(315,154,'2r + b',inside)}
      {path('M105 171 V204 H165 M255 204 H315 V171',1.5,inside)}
      {label(210,210,'Shared r',inside)}
    </>),
} satisfies PairDrawings
