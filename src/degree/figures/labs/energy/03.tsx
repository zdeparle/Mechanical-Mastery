import {drawing,hatch,label,path,rect,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("Two routes inside the store",
  "Both insulated boundaries contain the same six parcels of liquid. On the left all parcels share one space. On the right a horizontal divider keeps the upper and lower groups separate during mixing.",240,<>
    {[110,310].map(x=><g key={x} transform={'translate('+x+' 116)'}>
      {rect(-75,-75,150,150,wash,ink,25)}
      {rect(-64,-64,128,128,paper,ink,17)}
      {[-45,-22,1,24,47].map(y=><g key={y}>{path('M-74 '+y+' l9 -9 M65 '+y+' l9 -9',1,gray)}</g>)}
    </g>)}
    {label(110,25,'one space',ink,'middle',18)}
    {label(310,25,'two groups',ink,'middle',18)}
    {label(110,122,'all six',inside,'middle',18)}
    {hatch(246,111,128,10,10)}
    {label(310,88,'upper',inside,'middle',18)}
    {label(310,157,'lower',inside,'middle',18)}
    {path('M110 192 V203 H310 V192',1.3,gray)}
    {label(210,226,'insulated boundary',gray,'middle',17)}
  </>)
