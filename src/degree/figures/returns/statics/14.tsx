import {drawing,arrow,circle,label,path,gray,ink,motion,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Compatible virtual displacements",
    "Separate arrows show the prescribed motions at the three ports. The input moves right, the weight rises and the counterweight drops.",184,<>
    {label(91,28,'input')}{label(223,28,'600 N')}{label(349,28,'150 N')}
    {path('M166 17V164 M282 17V164',1,gray,'none','3 4')}
    {circle(31,98,4,ink)}{arrow(31,98,151,98,motion,true)}
    {circle(223,122,4,ink)}{arrow(223,122,223,74,motion,true)}
    {circle(349,86,4,ink)}{arrow(349,86,349,110,motion,true)}
    {label(91,158,'5 mm',motion)}{label(223,158,'2 mm',motion)}{label(349,158,'1 mm',motion)}
  </>)
} satisfies PairDrawings
