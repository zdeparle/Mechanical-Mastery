import {drawing,type PairDrawings,ink,gray,path,label,axis,span,hatch} from '../../Ink'

export default {
  b:drawing('Through hole in section',
    'The central opening runs through both faces of the plate. The full hole diameter is 10 mm across the section. The plate thickness along the hole axis is 12 mm.',202,<>
      {hatch(53,62,77,108,10)}{hatch(220,62,77,108,10)}
      {axis(175,52,175,191)}
      {span(130,220,41,57,'10 mm')}
      {path('M303 62 H354 M303 170 H354 M348 62 V170',1,gray)}
      {path('M345 71 L348 62 L351 71 Z M345 161 L348 170 L351 161 Z',1,ink,ink)}
      {label(349,123,'12 mm',ink,'middle',17)}
    </>)
} satisfies PairDrawings
