import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("Locator pitches in two directions",
    "One possible locator pattern on the finished lid. Center distances are 100 mm horizontally and 60 mm vertically. The matching coupon shrinkages relative to the mold are 1.2 percent horizontally and 0.6 percent vertically. The perimeter is schematic.", 240, <>
    {rect(112,48,264,168,wash,ink,16)}
    {rect(122,58,244,148,paper,gray,12)}
    {[144,344].map(x=><g key={x}>
     {[72,192].map(y=><g key={y}>
      {circle(x,y,8,wash,ink)}
      {path('M'+(x-12)+' '+y+'h24m-12 -12v24',1.1)}
     </g>)}
    </g>)}
    {span(144,344,29,61,'100 mm')}
    {path('M132 72H86M132 192H86M91 72V192',1,gray)}
    {path('M91 72l-3 9h6ZM91 192l-3 -9h6Z',1,gray,gray)}
    {label(82,137,'60 mm',ink,'end',15)}
    {label(244,118,'Coupon shrinkage')}
    {arrow(175,157,200,157,red,true,1.4)}{arrow(235,157,210,157,red,true,1.4)}{label(205,143,'1.2%',red)}
    {arrow(280,133,280,151,green,true,1.4)}{arrow(280,177,280,159,green,true,1.4)}{label(314,160,'0.6%',green)}
  </>),
  'example-3': drawing("The two pin coordinates before shrinkage",
    "Top view of the mold with flow to the right. The second pin is 80.00 mm downstream and 60.00 mm across from the first. A dashed diagonal identifies the center-to-center pitch. The conditioned hole locations are unknown.", 247, <>
    {rect(95,16,297,194,wash,ink,4)}
    {path('M143 184L335 40',1.6,red,'none','5 4')}
    {path('M143 40H335V184H143V40',1,gray,'none','4 4')}
    {[143,335].map((x,i)=><g key={x} transform={'translate('+x+' '+(184-144*i)+')'}>
     {circle(0,0,10,paper,ink,2)}{path('M-16 0H16 M0 -16V16',1)}
    </g>)}
    {path('M127 40H78M127 184H78M83 40V184',1,gray)}
    {path('M83 40l-3 9h6ZM83 184l-3 -9h6Z',1,gray,gray)}
    {label(74,117,'60.00 mm',ink,'end',15)}
    {span(143,335,231,195,'80.00 mm')}
    {arrow(166,80,232,80,motion)}
    {label(199,66,'Flow',motion)}
    {label(288,156,'Mold')}
  </>),
} satisfies Figures
