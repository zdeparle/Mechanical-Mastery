import {drawing,ink,paper,wash,gray,inside,path,circle,label} from '../../Ink'

export default drawing('Members of the planetary set',
  'The sun is coaxial with an internal ring. A carrier joins the central shaft to a planet pin. The detail shows one representative planet, with neither tooth counts nor pitch radii to scale. No angular velocities are drawn.',256,<>
    {circle(171,127,114,wash,ink,1.6)}
    {circle(171,127,102,paper,ink,2)}
    {circle(171,127,42,wash,ink,1.8)}
    {circle(243,127,30,wash,ink,1.8)}
    {path('M171 127 H243',17,inside)}
    {path('M171 127 H243',13,paper)}
    {circle(171,127,5,paper,ink)}{circle(243,127,5,paper,ink)}
    {path('M171 99 V68 H147',1.2,gray)}
    {label(124,64,'sun',ink,'middle',17)}
    {label(338,39,'ring',ink,'middle',17)}
    {path('M311 35 H273 L251 57',1.2,gray)}
    {path('M253 108 L289 75 H316',1.2,gray)}
    {label(353,81,'planet',ink,'middle',17)}
    {path('M230 136 L272 183 H305',1.2,inside)}
    {label(354,189,'carrier',inside,'middle',17)}
    {label(334,233,'not to scale',gray,'middle',16)}
  </>)
