import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two trial tangents at one boundary",
    "Dimensionless coordinates. At x = 0 the starting value is u = 1. Short segments illustrate initial slopes 0 and 10. The open target lies at x = 2 and u = 5. The segments are tangents only. The axes have different scales.", 218, <>
    {arrow(51,178,393,178,gray,true,1.45)}{arrow(51,178,51,11,gray,true,1.45)}
    {path('M51 53H341V178',1.1,gray,'none','5 5')}
    {path('M51 153H142 M51 153L94.5 78',2.4,red)}
    {circle(51,153,4,ink,ink)}{circle(341,53,5,paper,ink,2)}
    {label(35,58,'5')}{label(35,158,'1')}
    {label(29,24,'u',gray)}
    {label(341,200,'2')}{label(390,200,'x',gray)}
    {label(51,200,'0')}
    {label(146,88,'Slope 10',red)}
    {label(193,158,'Slope 0',red)}
    {label(341,33,'Target')}
  </>),
  'example-2': drawing("Interior temperatures on a bar",
    "A 3 m bar has four grid positions at 1 m intervals. The left endpoint is held at 10 °C, the right at 22 °C. Two hollow circles mark the unknown temperatures. The differential equation is −T″ = 4 K/m².", 185, <>
    {rect(51,74,318,39,wash,ink)}
    {path('M51 93.5H369',1.3,gray,'none','5 5')}
    {[51,157,263,369].map((x,i)=><g key={x}>
     {circle(x,93.5,5,i===0||i===3?ink:paper,i===0||i===3?ink:red,2)}
     {label(x,138,String(i))}
     {label(x,57,['10 °C','?','?','22 °C'][i],i===0||i===3?ink:red)}
    </g>)}
    {label(210,27,'−T″ = 4 K/m²')}
    {label(210,165,'Position in m',gray)}
  </>),
  'example-3': drawing("Where to take the end derivative",
    "At the right end of the solid bar the surface temperature is unknown. The last interior reading is 80 °C, 0.10 m behind that end. Ambient is 20 °C beyond it. Positive x points outward along the bar.", 220, <>
    {path('M29 59H268V150H29L44 127L29 103L44 81Z',1.6,ink,wash)}
    {path('M268 59V150',2.7,red)}
    {axis(68,105,269,105)}
    {circle(138,105,4.7,ink,ink)}{circle(268,105,5,paper,red,2)}
    {label(138,90,'80 °C')}{label(246,90,'?',red)}
    {span(138,268,37,55,'0.10 m')}
    {label(338,87,'Ambient',gray)}
    {label(338,111,'20 °C')}
    {arrow(226,182,351,182,gray,true,1.4)}{label(367,187,'x',gray)}
    {label(112,186,'Solid bar')}
  </>),
} satisfies Figures
