import {drawing,type PairDrawings,ink,paper,wash,inside,path,rect,circle,label,axis,arrow} from '../../Ink'

export default {
  a:drawing('Two grids on the same patch',
    'An unwrapped patch has local x to the right and y up. The first grid is at +45° and the second at −45° from x. The sketch shows the grid directions before strain.',225,<>
      {rect(30,17,361,189,wash,ink,10)}
      {arrow(146,112,348,112,ink,true,1.3)}
      {arrow(146,112,146,32,ink,true,1.3)}
      {label(364,118,'x',ink,'middle',18)}
      {label(133,40,'y',ink,'middle',18)}
      {axis(75,183,223,35)}{axis(75,41,223,189)}
      {circle(146,112,3,ink)}
      {[-45,45].map(angle=><g key={angle} transform={'translate(146 112) rotate('+angle+')'}>
      {rect(31,-16,64,32,paper,ink,3)}
      {path('M37 -10 H89 V-5 H37 V0 H89 V5 H37 V10 H89',1.7,inside)}
      </g>)}
      {label(249,62,'+45°',inside,'start',19)}
      {label(249,174,'−45°',inside,'start',19)}
    </>),
  b:drawing('Grid angles and reported strains',
    'Two gauges refer to the same local axis. The +45° reading is +310 microstrain. The −45° reading is −90 microstrain. Only the original directions are represented.',202,<>
      {arrow(63,103,208,103,ink,true,1.4)}
      {path('M63 103 L140 26 M63 103 L140 180',1.7)}
      {path('M122 103 A59 59 0 0 0 104.72 61.28 M122 103 A59 59 0 0 1 104.72 144.72',1.1)}
      {circle(63,103,3,ink)}
      {label(148,80,'+45°',ink,'middle',17)}
      {label(148,138,'−45°',ink,'middle',17)}
      {label(181,40,'+310 microstrain',inside,'start',17)}
      {label(181,178,'−90 microstrain',inside,'start',17)}
      {label(226,109,'reference',ink,'start',16)}
    </>)
} satisfies PairDrawings
