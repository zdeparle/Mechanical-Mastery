import {drawing,arrow,axis,label,path,rect,span,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Lens and fixed screen at initial focus",
    "The object starts 45 mm in front of the thin lens. The screen is 90 mm beyond it. The arrow shows the specified 25 mm object move only.",208,<>
    {axis(25,118,391,118)}{path('M48 118V62',4)}
    {path('M156 40Q141 91 156 145Q171 91 156 40Z',1.8,ink,wash)}
    {rect(372,45,8,103)}
    {span(48,156,184,154,'45 mm')}{span(156,372,184,154,'90 mm')}
    {arrow(48,45,108,45,motion,true)}{label(78,29,'25 mm',motion)}
    {label(156,29,'lens')}{label(357,30,'screen')}{label(62,142,'object')}
  </>)
} satisfies PairDrawings
