import {drawing,type PairDrawings,ink,wash,gray,path,rect,label} from '../../Ink'

export default {
  a:drawing('Pocket and insert before assembly',
    'Sections of the pocket and loose insert show which surfaces define depth and thickness. Their independent limits are 8.12 to 8.20 mm and 8.05 to 8.15 mm. The parts are shown separately without an assembled position.',223,<>
      {path('M22 66 H55 V138 H168 V66 H201 V174 H22 Z',1.7,ink,wash)}
      {rect(279.5,66,105,72,wash,ink,3)}
      {path('M55 66 H168 M111 66 V138 M332 66 V138',1,gray)}
      {[111,332].map(x=><g key={x} transform={'translate('+x+' 0)'}>
      {path('M-3 75 L0 66 L3 75 Z M-3 129 L0 138 L3 129 Z',1,ink,ink)}
      </g>)}
      {label(111,40,'pocket depth',ink,'middle',17)}
      {label(322,40,'thickness',ink,'middle',17)}
      {label(111,205,'8.12 to 8.20 mm',ink,'middle',17)}
      {label(320,205,'8.05 to 8.15 mm',ink,'middle',17)}
    </>)
} satisfies PairDrawings
