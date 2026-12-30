import {drawing,arrow,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Template before rotation",
    "The filled template lies between the horizontal line y = 2 and the descending line y = −x, from x = 0 to 3 cm. The x axis is horizontal.",239,<>
    {path('M123 47H231V227L123 119Z',1.7,ink,wash)}
    {arrow(123,175,123,11,ink,true,1.4)}{arrow(66,119,330,119,ink,true,1.4)}
    {label(97,23,'y')}{label(362,124,'x, cm')}
    {label(180,35,'y = 2')}{label(126,195,'y = −x')}{path('M161 187L176 174',1,gray)}
    {label(105,141,'0')}{label(247,141,'3')}
  </>)
} satisfies PairDrawings
