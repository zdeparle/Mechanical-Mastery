import {drawing,ink,paper,wash,inside,path,rect,circle,label,type PairDrawings} from '../Ink'

export default {
  a:drawing('Common reference of the jaw cells',
    'Two load cells beneath a carton sealer jaw receive a common zero shift of standard uncertainty 0.30 N. Each cell has independent repeat noise with standard deviation 0.50 N.',231,<>
      {rect(31,16,358,28,wash,ink,3)}
      {label(210,37,'Sealer jaw')}
      {[100,320].map(x=><g key={x}>
      {rect(x-14,44,28,10,paper)}
      {rect(x-52,54,104,33,paper,ink,2)}
      {label(x,76,'Load cell')}
      {path('M'+x+' 87v12 M'+x+' 134v32',1.4,inside)}
      {label(x,122,'0.50 N',inside)}
      </g>)}
      {path('M100 166 H320',1.4,inside)}
      {path('M210 166 V183',1.4,inside)}
      {circle(210,166,3,inside,inside)}
      {label(210,203,'Common zero 0.30 N',inside)}
      {label(210,122,'Repeat noise')}
    </>),
} satisfies PairDrawings
