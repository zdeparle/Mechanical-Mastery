import {drawing,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Annular cutout in plan",
    "The removed region lies between concentric arcs with radii of 4 and 10 cm. Their bounding rays enclose an angle of 60°.",228,<>
    {path('M165 191H285A200 200 0 0 0 185 17.795L125 121.718A80 80 0 0 1 165 191Z',1.7,ink,wash)}
    {path('M85 191L125 121.718 M85 191H165 M130 191A45 45 0 0 0 107.5 152.029',1,gray)}
    {label(138,167,'60°')}{circle(85,191,3,ink)}
    {path('M154.282 151L207 129H288 M258.205 91L294 65H319',1.3,gray)}
    {label(298,133,'R4 cm',ink,'start')}{label(326,71,'R10 cm',ink,'start')}
  </>)
} satisfies PairDrawings
