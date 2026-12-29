import {drawing,label,path,rect,axis,arrow,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  assignment:drawing('One orientation at three axial stations',
    'Along a pin three marked diameters share the same orientation. Their uncorrected mean readings are 7.990, 7.996 and 8.000 mm. The marks indicate measurement locations only. The pin profile and station spacing are schematic.',261,<>
    {rect(37,89,346,76,wash,ink,2)}
    {axis(18,127,398,127)}
    {[86,210,334].map((x,i)=><g key={x}>
      {path('M'+x+' 69V187',1.35,inside,'none','6 4')}
      {arrow(x,57,x,88,inside,true,1.35)}
      {arrow(x,197,x,166,inside,true,1.35)}
      {label(x,36,['7.990','7.996','8.000'][i],inside)}
    </g>)}
    {label(210,223,'Uncorrected means in mm',ink)}
    {label(210,249,'Profile NTS',gray,'middle',15)}
  </>)
} satisfies Figures
