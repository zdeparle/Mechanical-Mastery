import {drawing,ink,paper,wash,gray,inside,rect,circle,label,type PairDrawings} from '../Ink'

export default {
  a:drawing('Spacers from a single kiln tray',
    'Each sampled set contains four ceramic spacers from the same kiln tray. The next sample is drawn from a newly selected tray.',162,<>
      {rect(65,21,290,84,wash,ink,6)}
      {rect(71,27,278,72,paper,gray,4)}
      {[111,177,243,309].map(x=><g key={x}>
      {circle(x,63,23,wash)}
      {circle(x,63,10,paper)}
      </g>)}
      {label(210,131,'Four spacers')}
      {label(210,153,'One tray',inside)}
    </>),
  b:drawing('Two sampling plans for spacers',
    'One plan takes 16 ceramic spacers together from a single tray. The other takes one from each of 16 independent trays. The two sketches contain the same number of sampled spacers.',225,<>
      {label(104,25,'One tray')}
      {label(312,25,'16 trays')}
      {rect(18,42,172,172,wash,ink,5)}
      {rect(24,48,160,160,paper,gray,3)}
      {Array.from({length:16},(_,i)=><g key={i} transform={'translate('+(47+38*(i%4))+' '+(71+38*Math.floor(i/4))+')'}>
      {circle(0,0,11,wash)}
      {circle(0,0,5,paper)}
      {rect(191,-17,34,34,wash,ink,3)}
      {circle(208,0,11,paper)}
      {circle(208,0,5,wash)}
      </g>)}
    </>),
} satisfies PairDrawings
