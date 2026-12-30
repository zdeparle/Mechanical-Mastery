import {drawing,arrow,circle,hub,label,path,rect,span,ink,motion,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Stylus to the left of the mount",
    "The original bar is horizontal. The separate arrows mark a downward displacement and clockwise rotation at the mount. Motions are schematic.",228,<>
    {rect(53,88,265,15)}{path('M59 103V131L64 146L69 131V103Z',1.5,ink,wash)}
    {hub(304,95.5,16)}{label(58,75,'stylus')}{label(240,74,'mount')}
    {arrow(304,117,304,165,motion,true)}{label(293,146,'0.070 mm',motion,'end')}
    {path('M304 49.5A46 46 0 0 1 350 95.5',2,motion)}
    {path('M345 88L350 98L355 88',2,motion)}{label(306,33,'0.20 mrad',motion)}
    {span(64,304,207,169,'160 mm')}
  </>),
  b:drawing("Optical bar before loading",
    "Two targets lie equal distances from a central pivot on the horizontal bar. Arrows beside the targets indicate the two equal observed drops.",180,<>
    {rect(34,67,352,22,wash,ink,5)}{hub(210,78,15)}{label(210,48,'pivot')}
    {[64,356].map(x=><g key={x}>{circle(x,78,7,paper,red)}{arrow(x,95,x,143,motion,true)}</g>)}
    {label(210,160,'equal drops at targets',motion)}
  </>)
} satisfies PairDrawings
