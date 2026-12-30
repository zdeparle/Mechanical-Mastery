import {drawing,type PairDrawings,ink,wash,gray,motion,path,rect,label} from '../../Ink'

export default {
  b:drawing('Damper between two moving supports',
    'The 120 N·s/m damper connects two housings along a common axis. The left and right peak displacement phasors in millimeters are 0.60 + 0.20i and 0.30 − 0.20i, respectively.',199,<>
      {rect(29,90,97,62,wash,ink,4)}{rect(294,90,97,62,wash,ink,4)}
      {path('M126 121 H164 M245 98 H164 V144 H245 M213 104 V138 M213 121 H294',2.2)}
      {label(80,127,'left',ink,'middle',17)}
      {label(343,127,'right',ink,'middle',17)}
      {label(108,54,'0.60 + 0.20i',motion,'middle',18)}
      {label(312,54,'0.30 − 0.20i',motion,'middle',18)}
      {label(210,25,'peak displacement (mm)',ink,'middle',16)}
      {path('M78 62 V82 M343 62 V82',1.2,gray)}
      {label(210,179,'120 N·s/m',ink,'middle',17)}
    </>)
} satisfies PairDrawings
