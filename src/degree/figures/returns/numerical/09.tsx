import {drawing,type PairDrawings,ink,gray,inside,path,circle,label,arrow} from '../../Ink'

export default {
  a:drawing('Three readings on a quadratic load',
    'The load is −3 N at zero, 9 N at 0.4 s and 3 N at 0.8 s. The smooth curve is the specified single quadratic over this interval. Both positive and negative forces use one scale.',242,<>
      {arrow(66,210,66,18,ink,true,1.4)}
      {arrow(43,147,400,147,ink,true,1.4)}
      {path('M66 39 H208 V147 M66 111 H350 V147 M60 183 H72',1,gray,'none','5 4')}
      {path('M66 183 Q208 -69 350 111',2.2,inside)}
      {circle(66,183,4,inside)}{circle(208,39,4,inside)}{circle(350,111,4,inside)}
      {label(53,45,'9',ink,'end',17)}
      {label(53,117,'3',ink,'end',17)}
      {label(53,189,'−3',ink,'end',17)}
      {label(53,142,'0',ink,'end',17)}
      {label(84,25,'F (N)',ink,'start',17)}
      {label(208,174,'0.4',ink,'middle',17)}
      {label(350,174,'0.8',ink,'middle',17)}
      {label(368,212,'t (s)',ink,'middle',17)}
    </>)
} satisfies PairDrawings
