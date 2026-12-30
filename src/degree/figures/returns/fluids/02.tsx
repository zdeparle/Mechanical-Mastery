import {drawing,type PairDrawings,ink,wash,gray,inside,path,circle,label,axis} from '../../Ink'

export default {
  a:drawing('Two taps at the same elevation',
    'Light liquid fills the lines below the two level taps. The denser liquid connects the legs at the bottom and reaches higher on the right. Each change of fill marks an interface.',236,<>
      {axis(25,45,396,45)}
      {path('M61 36 H127 V155 A29 29 0 0 0 156 184 H264 A29 29 0 0 0 293 155 V36 H359 V54 H311 V155 A47 47 0 0 1 264 202 H156 A47 47 0 0 1 109 155 V54 H61 Z',1.65,ink,wash)}
      {path('M109 137 H127 V155 A29 29 0 0 0 156 184 H264 A29 29 0 0 0 293 155 V87 H311 V155 A47 47 0 0 1 264 202 H156 A47 47 0 0 1 109 155 Z',1.5,ink,inside)}
      {path('M109 137 H127 M293 87 H311',2)}
      {circle(61,45,5)}{circle(359,45,5)}
      {label(66,25,'left tap',ink,'middle',17)}{label(352,25,'right tap',ink,'middle',17)}
      {label(209,74,'light liquid',ink,'middle',16)}
      {path('M134 66 H143 M276 66 H286 M210 205 V211',1.2)}
      {label(208,226,'denser liquid',inside,'middle',16)}
    </>),
  b:drawing('Oil and water in the pressure line',
    'This elevation sketch follows a pressure path. It drops 0.60 m in oil to a point on the interface. The end point in water is 0.25 m above that interface. No vessel shape is implied.',246,<>
      {path('M97 49 V198',3,inside)}
      {path('M97 198 H316',1.8,gray,'none','7 4')}
      {path('M316 198 V136',3.2,ink)}
      {circle(97,49,5)}{circle(316,136,5)}
      {axis(77,49,116,49)}{axis(292,136,338,136)}
      {circle(97,198,4,inside,inside)}
      {path('M47 49 H77 M47 198 H79 M55 49 V198 M334 198 H382 M338 136 H382 M374 136 V198',1,gray)}
      {path('M52 58 L55 49 L58 58 Z M52 189 L55 198 L58 189 Z M371 145 L374 136 L377 145 Z M371 189 L374 198 L377 189 Z',1,ink,ink)}
      {label(52,129,'0.60 m',ink,'middle',17)}{label(373,173,'0.25 m',ink,'middle',17)}
      {label(97,29,'start',ink,'middle',17)}
      {label(316,116,'end',ink,'middle',17)}
      {label(119,88,'oil  800 kg/m³',inside,'start',17)}
      {label(291,172,'water  1000 kg/m³',ink,'end',16)}
      {label(97,230,'interface',inside,'middle',16)}
    </>)
} satisfies PairDrawings
