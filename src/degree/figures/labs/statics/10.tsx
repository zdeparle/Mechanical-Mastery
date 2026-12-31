import {drawing,ink,wash,inside,path,rect,label,arrow,span,support} from '../../Ink'

export default drawing('Two sides of a survey station',
  'A simply supported beam spans 3 m with position increasing rightward. Two pointers identify the left and right sides of the same illustrative survey section.',198,<>
    {rect(47,91,326,15,wash)}
    {support(47,106)}{support(373,106,true)}
    {path('M210 42 V127',1.3,inside,'none','4 4')}
    {label(210,26,'survey section',ink,'middle',17)}
    {label(118,70,'left',ink,'middle',17)}
    {label(302,70,'right',ink,'middle',17)}
    {arrow(152,65,203,65,inside,true,1.5)}
    {arrow(268,65,217,65,inside,true,1.5)}
    {label(157,151,'position',ink,'middle',16)}
    {arrow(211,146,293,146,ink,true,1.55)}
    {span(47,373,184,145,'3 m')}
  </>)
