import {drawing,type PairDrawings,ink,gray,inside,path,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('One timestamp for two samples',
    'On the actual time axis, channel A samples at the displayed instant t. Channel B samples 80 µs later. Both samples are stored with the same timestamp t. No cosine trace is drawn.',198,<>
      {axis(123,39,123,132)}
      {axis(305,39,305,132)}
      {arrow(32,128,392,128,ink,true,1.5)}
      {path('M123 42 H305',1.1,gray)}
      {path('M132 39 L123 42 L132 45 Z M296 39 L305 42 L296 45 Z',1,ink,ink)}
      {label(214,30,'80 µs',ink,'middle',18)}
      {circle(123,128,5,ink)}{circle(305,128,5,ink)}
      {label(88,88,'A',ink,'middle',18)}
      {label(274,88,'B',ink,'middle',18)}
      {path('M92 95 L118 120 M277 95 L300 120',1.25)}
      {label(215,158,'actual sample times',ink,'middle',16)}
      {label(215,188,'same displayed time t',inside,'middle',17)}
    </>)
} satisfies PairDrawings
