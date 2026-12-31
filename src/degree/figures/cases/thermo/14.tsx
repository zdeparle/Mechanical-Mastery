import {arrow,circle,drawing,gray,green,ink,label,path,rect,red,wash,type Drawing} from '../../Ink'

export default {
  transfer:drawing('Cold bypass and mixer',
    'The full hot stream runs right to left through the core from 440 K. Cold fluid at 285 K splits at the left. One branch enters the core. Fraction b runs below the core to the mixer. The mixed target on the right is 389 K.',226,<>
      {rect(120,35,180,99,wash)}
      {path('M120 85H300',2.5,gray)}
      {label(210,24,'Core')}
      {path('M29 60 H389',2,red)}
      {arrow(353,60,311,60,red,true)}
      {arrow(106,60,29,60,red,true)}
      {label(357,47,'440 K',red)}
      {label(59,47,'Hot',red)}
      {path('M21 109 H399 M76 109 V184 H344 V109',2,green)}
      {arrow(24,109,62,109,green,true)}
      {arrow(142,109,189,109,green,true)}
      {arrow(358,109,399,109,green,true)}
      {circle(76,109,3.2,ink)}
      {circle(344,109,4,ink)}
      {arrow(174,184,242,184,green,true)}
      {arrow(344,173,344,131,green,true)}
      {label(42,96,'285 K')}
      {label(376,96,'389 K')}
      {label(210,170,'Fraction b')}
      {label(210,208,'Bypass at 285 K')}
      {label(239,102,'1 − b')}
    </>)
} satisfies {transfer:Drawing}
