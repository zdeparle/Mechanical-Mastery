import {drawing,axis,label,rect,span,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Coupled shaft segments",
    "The rigid coupling joins the 0.30 m and 0.40 m segments. Signed torques lie above their segments and the GJ values below. Diameters are schematic.",210,<>
    {rect(35,57,150,24)}{rect(185,51,200,36)}{rect(172,41,26,56,wash,ink,3)}{axis(15,69,402,69)}
    {label(110,30,'+60 N·m',red)}{label(285,30,'−72 N·m',red)}
    {span(35,185,133,104,'0.30 m')}{span(185,385,133,104,'0.40 m')}
    {label(110,170,'900')}{label(285,170,'1600')}{label(201,198,'GJ in N·m²')}
  </>)
} satisfies PairDrawings
