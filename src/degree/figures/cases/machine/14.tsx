import {axis,circle,drawing,gray,ink,label,paper,path,rect,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('The brake and the two shaft inertias',
    'Shaft layout, not to scale. The brake disc shares the motor shaft on the fast side of the ideal reducer. The table is on the slow side. Inertias are in kg·m². The brake rotor belongs to the motor-side total.',219,<>
    {rect(24,90,132,12,paper)}
    {rect(261,90,124,12,paper)}
    {path('M24 68H72L81 77V115L72 124H24L14 114V78Z',1.6,ink,wash)}
    {path('M25 75V117 M34 75V117 M43 75V117 M52 75V117 M61 75V117',1,gray)}
    {rect(109,46,12,100,wash,ink,2)}
    {rect(101,84,28,24,paper,ink,2)}
    {path('M93 65V32H137V65H129V40H101V65Z',1.5,red,wash)}
    {rect(102,49,6,16,paper,red)}{rect(122,49,6,16,paper,red)}
    {rect(156,62,105,68,wash,ink,5)}
    {path('M157 128L259 64',1.1,gray)}
    {label(180,86,'g')}{label(237,118,'1')}
    {rect(324,42,27,108,wash,ink,2)}{rect(312,77,51,38,paper,ink,3)}
    {circle(337.5,96,5,wash)}
    {axis(8,96,399,96)}
    {label(115,21,'Brake',red)}{label(208,48,'Reducer')}
    {label(338,27,'Table')}{label(42,145,'Motor')}
    {path('M14 158V167H138V158 M288 158V167H394V158',1,gray)}
    {label(76,192,'0.00200 kg·m²')}{label(341,192,'0.0520 kg·m²')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
