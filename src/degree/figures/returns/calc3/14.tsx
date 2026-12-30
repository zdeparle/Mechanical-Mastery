import {drawing,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Conical boundary and lid",
    "The cone rises from an apex at z = 0 to its circular lid at z = 3 m. The stated outward flow refers to the curved side alone.",231,<>
    {path('M53 50L175 204L297 50',1.7)}
    <ellipse cx="175" cy="50" rx="122" ry="24" fill={wash} stroke={ink} strokeWidth="1.7"/>
    {label(175,56,'lid')}
    {path('M297 50H317 M271 83L308 109H326',1.2,gray)}
    {label(323,56,'z = 3 m',ink,'start')}{label(335,115,'side',ink,'start')}{label(269,145,'+2.1 m³/s',ink,'start')}
    {label(108,211,'z = 0')}{circle(175,204,3,ink)}
  </>)
} satisfies PairDrawings
