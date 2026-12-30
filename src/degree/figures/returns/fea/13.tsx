import {drawing,arrow,coil,hatch,label,path,rect,span,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Slider before contact",
    "The slider is shown with its 300 N/mm spring unloaded. A 0.35 mm gap separates the slider from the stop. The applied force is 165 N to the right. The stop stiffness is 2100 N/mm once contact occurs.",208,<>
    {hatch(28,44,16,104)}
    {rect(174,67,70,72)}
    {coil(44,103,174,5,11)}
    {label(108,73,'300 N/mm')}
    {path('M155 146H263',1.6)}
    {hatch(337,75,18,71)}
    {span(244,337,43,63,'0.35 mm')}
    {path('M244 63V67 M337 63V75',1,gray)}
    {arrow(210,103,301,103)}
    {label(285,89,'165 N',red)}
    {path('M346 150V173H322',1,gray)}{label(315,179,'2100 N/mm',ink,'end')}
  </>)
} satisfies PairDrawings
