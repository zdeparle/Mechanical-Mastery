import {drawing,ink,paper,inside,path,circle,label,arrow,type PairDrawings} from '../Ink'

export default {
  a:drawing('Open recorder terminal',
    'The upper end of the resistive track is excited by the source and its lower end is grounded. The wiper sits between the 4.00 kΩ upper section and the 1.00 kΩ lower section. The recorder is disconnected.',232,<>
      {path('M159 35 V49 l-9 5 18 8 -18 8 18 8 -18 8 9 5 V130 l-9 5 18 8 -18 8 18 8 -18 8 9 5 V202',1.8)}
      {circle(159,34,4,paper)}
      {path('M142 202 H176 M148 209 H170 M154 216 H164',1.7)}
      {arrow(211,111,161,111,ink,false,1.7)}
      {label(193,98,'Wiper')}
      {label(159,22,'Ideal source')}
      {label(131,76,'4.00 kΩ',inside,'end')}
      {label(131,158,'1.00 kΩ',inside,'end')}
      {path('M211 111 H293',1.8)}
      {circle(297,111,4,paper)}
      {label(306,83,'Recorder')}
      {label(306,144,'disconnected')}
    </>),
  b:drawing('Recorder and cable at midtravel',
    'A 1.00 kHz source drives the track. Its two sections are equal. From the wiper separate paths through 5.00 kΩ and 100 nF both reach the grounded end.',234,<>
      {path('M159 35 V49 l-9 5 18 8 -18 8 18 8 -18 8 9 5 V130 l-9 5 18 8 -18 8 18 8 -18 8 9 5 V202',1.8)}
      {circle(159,34,4,paper)}
      {path('M142 202 H176 M148 209 H170 M154 216 H164',1.7)}
      {arrow(211,111,161,111,ink,false,1.7)}
      {label(193,98,'Wiper')}
      {label(159,22,'1.00 kHz')}
      {path('M124 68 H117 V154 H124',1.2,inside)}
      {label(64,104,'Equal',inside)}
      {label(64,127,'sections',inside)}
      {path('M211 111 H360 V143 M360 155 V190 H159 M242 111 V121 l-9 5 18 8 -18 8 18 8 -18 8 9 5 V190',1.8)}
      {path('M343 143 H377 M343 155 H377',2.5)}
      {circle(242,111,3.4,ink)}
      {circle(242,190,3.4,ink)}
      {circle(159,190,3.4,ink)}
      {label(306,57,'Recorder')}
      {label(256,82,'5.00 kΩ',inside)}
      {label(361,96,'100 nF',inside)}
    </>),
} satisfies PairDrawings
