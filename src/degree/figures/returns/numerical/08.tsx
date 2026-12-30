import {drawing,type PairDrawings,ink,gray,inside,path,circle,label,axis} from '../../Ink'

export default {
  b:drawing('Two spacings at one station',
    'Each centered estimate uses two sample positions equidistant from the same station. The reading at step h is 14.8 mm/s and the reading at half that step is 14.2 mm/s. No limiting derivative is shown.',199,<>
      {axis(210,34,210,60)}{axis(210,128,210,163)}
      {[51,135].map((y,i)=><g key={y}>
      {path('M35 '+y+'H385',1.3,gray)}
      {[210-(i?78:156),210+(i?78:156)].map(x=><g key={x}>{circle(x,y,5,ink)}</g>)}
      {path('M210 '+(y-6)+'v12',1.4)}
      </g>)}
      {label(210,24,'same station',ink,'middle',16)}
      {label(54,80,'−h',ink,'middle',17)}{label(366,80,'+h',ink,'middle',17)}
      {label(210,83,'14.8 mm/s',inside,'middle',18)}
      {label(210,119,'14.2 mm/s',inside,'middle',18)}
      {label(132,165,'−h/2',ink,'middle',17)}{label(288,165,'+h/2',ink,'middle',17)}
    </>)
} satisfies PairDrawings
