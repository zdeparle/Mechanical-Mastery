import {drawing,ink,gray,paper,wash,red,path,circle,label} from '../../Ink'
import {section,tip} from '../../LabLines'

export default drawing("A common face between grain sizes",
  "An exploded view of a cubic grain beside four smaller neighbors. Each small cube has half the edge length. Fine construction lines align the four contact patches with the ruled face of the large grain.",273,<>
    {path('M118 11 L190.75 53 L118 95 L45.25 53 Z',1.7,ink,paper)}
    {path('M45.25 53 L118 95 V179 L45.25 137 Z',1.75,ink,wash)}
    {section([[118,95],[190.75,53],[190.75,137],[118,179]],6,red,ink,paper)}
    {path('M154.375 74 V158 M118 137 L190.75 95',1.05,ink)}
    {path('M190.75 53 l98 56.58 M118 95 l98 56.58 M118 179 l98 56.58 M190.75 137 l98 56.58',1,gray,'none','5 4')}
    <g transform="translate(216 151.58)">
      {path('M0 0 L72.75 -42 L109.125 -21 L36.375 21 Z',1.75,ink,paper)}
      {path('M0 0 L36.375 21 V105 L0 84 Z',1.75,ink,wash)}
      {path('M36.375 21 L109.125 -21 V63 L36.375 105 Z',1.75,ink,paper)}
      {path('M36.375 -21 L72.75 0 V84 M0 42 L36.375 63 L109.125 21',1.5)}
    </g>
    {path('M161 91 L216 36 H263',1.2,red)}
    {circle(161,91,2.7,red,red)}
    {label(272,41,'interface',red,'start',17)}
    {path('M41 137 H16 M41 53 H16 M22 53 V137',1,gray)}
    {tip(22,53,-90,gray)}{tip(22,137,90,gray)}
    {label(22,103,'2d',ink,'middle',17)}
    {path('M329 130.58 H359 M329 172.58 H359 M353 130.58 V172.58',1,gray)}
    {tip(353,130.58,-90,gray)}{tip(353,172.58,90,gray)}
    {label(375,157,'d',ink,'middle',17)}
    {label(95,223,'cubic grains',ink,'middle',17)}
    {label(337,240,'4 cubes',ink,'start',16)}
  </>)
