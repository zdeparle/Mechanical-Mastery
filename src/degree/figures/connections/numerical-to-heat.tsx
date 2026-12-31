import {drawing,ink,paper,wash,gray,inside,path,circle,label,axis,type PairDrawings} from '../Ink'

export default {
  b:drawing('Three nodes in the brake block',
    'The simulation starts with an 80 °C interior node and flanking nodes at 30 and 40 °C. Both spacings are 1.00 mm. The sketch shows only the starting temperatures.',177,<>
      {path('M26 63 H394 V75 l6 4 -12 6 6 4 V104 H26 V89 l-6 -4 12 -6 -6 -4 Z',1.6,ink,wash)}
      {axis(35,84,385,84)}
      {[74,210,346].map((x,i)=><g key={x}>
      {circle(x,84,6,paper,ink,2)}
      {path('M'+x+' 112 V155',1,gray)}
      {label(x,45,['30 °C','80 °C','40 °C'][i],i===1?inside:ink)}
      </g>)}
      {path('M74 149 H346',1,gray)}
      {path('M82 146 L74 149 L82 152 Z M202 146 L210 149 L202 152 Z M218 146 L210 149 L218 152 Z M338 146 L346 149 L338 152 Z',1,gray,gray)}
      {label(142,139,'1.00 mm')}
      {label(278,139,'1.00 mm')}
    </>),
} satisfies PairDrawings
