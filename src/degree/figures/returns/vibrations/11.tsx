import {drawing,type PairDrawings,ink,wash,gray,path,rect,circle,label,span,hatch,coil} from '../../Ink'

export default {
  a:drawing('Travel across the connecting spring',
    'The primary stays still while its auxiliary moves along the connecting spring axis. The spring stiffness is 7.5 kN/m. The lower dimension spans the entire 12 mm allowance between symmetric stops for a reference mark on the auxiliary.',224,<>
      {rect(21,64,97,57,wash,ink,5)}
      {rect(243,64,143,57,wash,ink,5)}
      {coil(118,92,243,6,13)}
      {label(69,100,'primary',ink,'middle',16)}
      {label(314,100,'auxiliary',ink,'middle',17)}
      {label(180,54,'7.5 kN/m',ink,'middle',17)}
      {path('M314 121 V155',1.7)}
      {circle(314,155,3,ink)}
      {hatch(241,135,11,30)}{hatch(376,135,11,30)}
      {span(252,376,203,166,'12 mm')}
      {label(182,158,'stops',ink,'middle',17)}
      {path('M212 153 H235',1.2,gray)}
    </>)
} satisfies PairDrawings
