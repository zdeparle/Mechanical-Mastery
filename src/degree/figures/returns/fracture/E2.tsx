import {drawing,arrow,axis,label,path,rect,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Tensile coupon with a through slot",
    "The original coupon is 24 mm wide and 5 mm thick. The through slot occupies 6 mm across the width at the transverse section shown. Equal tensile loads of 9 kN act at the ends. The slot length is schematic.",232,<>
    {rect(94,55,235,120,wash,ink)}
    {rect(161.5,100,100,30,paper,ink,15)}
    {axis(211.5,36,211.5,192)}
    {arrow(94,115,22,115,red)}{arrow(329,115,401,115,red)}
    {label(54,101,'9 kN',red)}{label(364,101,'9 kN',red)}
    {path('M106 55H144 M106 175H144 M124 55V175 M121 63L124 55L127 63 M121 167L124 175L127 167',1.15,gray)}
    <g transform="translate(115 115)rotate(-90)">{label(0,0,'24 mm')}</g>
    {path('M246 100H301 M246 130H301 M294 73V100 M294 130V155 M291 92L294 100L297 92 M291 138L294 130L297 138',1.15,gray)}
    {label(294,121,'6 mm')}
    {label(211,24,'Section')}{label(211,216,'5 mm thick')}
  </>)
} satisfies PairDrawings
