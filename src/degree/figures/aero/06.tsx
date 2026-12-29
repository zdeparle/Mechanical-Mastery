import {drawing,circle,label,path,gray,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing("A parabolic mean camber line",
    "The camber starts at zero, reaches 0.020 chord at the midpoint and returns to zero at the trailing edge. The ordinate is magnified ten times relative to the chord axis.",227,<>
    {path('M65 32V148H394',1.3,gray)}
    {label(51,25,'z/c',inside)}
    {path('M65 84H225V148',1,gray,'none','5 4')}
    {path('M65 148Q225 20 385 148',2.35,inside)}
    {label(58,89,'0.020',inside,'end')}
    {[65,225,385].map((x,i)=><g key={i}>{label(x,170,['0','0.5','1'][i])}</g>)}
    {label(225,193,'Chord fraction ξ',gray,'middle',15)}
    {label(225,217,'Vertical scale ×10',gray,'middle',14)}
  </>),
  'assignment':drawing("Lift at the five measured angles",
    "The five coefficient readings are isolated points from −3° to 12°. The last two are six degrees apart. No model curve or interpolation has been added.",225,<>
    {path('M47 28V176 M47 151H395',1.35,gray)}
    {[.5,1].map(v=><g key={v}>
     {path(`M47 ${151-104*v}H395`,1,gray,'none','4 4')}
     {label(36,156-104*v,String(v),gray,'end')}
    </g>)}
    {label(36,156,'0',gray,'end')}{label(41,20,'cₗ',inside)}
    {[-3,0,3,6,12].map((a,i)=><g key={a}>
     {circle(132+21*a,151-104*[-.14,.19,.51,.83,1.06][i],4.5,inside,inside)}
     {label(132+21*a,192,(a<0?'−'+(-a):String(a))+'°')}
    </g>)}
    {label(220,217,'Incidence',gray,'middle',15)}
  </>),
} satisfies Figures
