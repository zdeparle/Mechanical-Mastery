import {drawing,label,path,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Step measured on two faces",
    "Two flat sampling regions have separate repeatability records. The height difference between the faces is schematic. No uncertainty is plotted.",184,<>
    {path('M35 94H209V129H385V165H35Z',1.6,ink,wash)}
    {path('M35 94H209 M209 129H385',3,red)}
    {label(120,38,'16 readings')}{label(120,64,'s = 12 μm')}
    {label(296,73,'25 readings')}{label(296,99,'s = 5 μm')}
  </>)
} satisfies PairDrawings
