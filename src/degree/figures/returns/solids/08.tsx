import {drawing,axis,circle,label,path,span,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("End moments on the beam interval",
    "The two marked values are the supplied signed end moments. The horizontal scale spans the full 0.8 m. No interpolated line is drawn.",209,<>
    {path('M95 22V166 M95 122H358',1.4)}{label(92,190,'left')}{label(332,190,'right')}
    {axis(332,31,332,166)}
    {circle(95,152,5,red,red)}{circle(332,32,5,red,red)}
    {label(80,158,'−1 kN·m',red,'end')}{label(315,37,'+3 kN·m',red,'end')}{label(81,128,'0')}
    {span(95,332,98,112,'0.8 m')}
  </>)
} satisfies PairDrawings
