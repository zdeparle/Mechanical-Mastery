import {drawing,type PairDrawings,ink,paper,wash,gray,green,path,circle,label,arrow} from '../../Ink'

export default {
  a:drawing('Stations on a rising pump line',
    'Water moves from the lower station through a pump to the higher one. Diameters at the two sections are equal. The outlet is 5 m higher with a pressure rise of 39.24 kPa. The line loses 2 m of head.',218,<>
      {path('M38 151 H204 L261 47 H382 M38 175 H218 L275 71 H382',1.8)}
      {path('M33 163 H211 L268 59 H392',1,gray,'none','11 4 2 4')}
      {circle(157,163,30,paper,ink,1.8)}
      {path('M140 147 L177 163 L140 179 Z',1.5,green,wash)}
      {arrow(57,163,98,163,green,true)}
      {arrow(307,59,356,59,green,true)}
      {path('M64 146 V182 M366 42 V78',1.3,ink)}
      {path('M292 59 V163 H223',1,gray)}
      {path('M289 68 L292 59 L295 68 Z M289 154 L292 163 L295 154 Z',1,ink,ink)}
      {label(313,118,'5 m',ink,'start',18)}
      {label(66,136,'inlet',ink,'middle',17)}
      {label(354,31,'outlet',ink,'middle',17)}
      {label(157,209,'pump',ink,'middle',16)}
      {label(20,51,'rise 39.24 kPa',ink,'start',17)}
      {label(20,82,'loss 2 m',ink,'start',17)}
    </>)
} satisfies PairDrawings
