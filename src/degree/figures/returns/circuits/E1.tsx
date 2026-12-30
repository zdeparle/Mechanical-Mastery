import {drawing,type PairDrawings,ink,red,gray,path,circle,label} from '../../Ink'

export default {
  a:drawing('Meter leads at P and Q',
    'Both node voltages use one ground. At left the meter’s negative lead goes to P at +2.5 V. At right the positive lead goes to Q at −1.5 V.',167,<>
      {path('M74 99 V61 H176 M244 61 H346 V99',1.8)}
      {circle(210,61,34)}{label(210,69,'V',ink,'middle',24)}
      {path('M145 43 H159 M261 43 H275 M268 36 V50',2.3,red)}
      {circle(74,99,5)}{circle(346,99,5)}
      {label(74,130,'P  +2.5 V',ink,'middle',18)}
      {label(346,130,'Q  −1.5 V',ink,'middle',18)}
      {label(210,153,'same ground',gray,'middle',16)}
    </>)
} satisfies PairDrawings
