import {drawing,type PairDrawings,ink,wash,gray,inside,path,label,axis,span} from '../../Ink'

export default {
  a:drawing('Full bore and drill point',
    'In axial section the cylindrical portion of the blind bore is 12 mm across and extends 20 mm down from the top. The two tip faces meet at an included angle of 120°. No tip flat is present.',273,<>
      {path('M68 60 H153 V200 L195 224.248711 L237 200 V60 H322 V255 H68 Z',1.8,ink,wash)}
      {path('M68 68 L76 60 M68 88 L96 60 M68 108 L116 60 M68 128 L136 60 M68 148 L153 63 M237 79 L256 60 M237 99 L276 60 M237 119 L296 60 M237 139 L316 60 M237 159 L322 74',1,gray)}
      {axis(195,51,195,258)}
      {span(153,237,38,55,'12 mm')}
      {path('M243 200 H369 M329 60 H369 M362 60 V200',1,gray)}
      {path('M359 69 L362 60 L365 69 Z M359 191 L362 200 L365 191 Z',1,ink,ink)}
      {label(365,136,'20 mm',ink,'middle',17)}
      {path('M166.42 207.75 A33 33 0 0 1 223.58 207.75',1.4,inside)}
      {label(195,178,'120°',inside,'middle',18)}
      {label(104,43,'top',ink,'middle',17)}
    </>)
} satisfies PairDrawings
