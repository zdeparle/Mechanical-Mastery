import {arrow,circle,drawing,gray,ink,label,motion,paper,path,rect,span,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Recirculator plan',
    'Plan view. A pump returns liquid from the right header H2 to the left header H1. The sample tube and bypass run separately from the left header to the right at one elevation. The sample tube is 1.80 m long with a 4.00 mm bore. Q labels pump flow and b labels bypass flow.',248,<>
      {rect(44,53,33,126,wash,ink,7)}
      {rect(343,53,33,126,wash,ink,7)}
      {path('M77 68H343 M77 78H343',1.75)}
      {span(77,343,34,62,'Sample tube, 1.80 m')}
      {arrow(111,73,167,73,motion)}
      {label(210,103,'4.00 mm bore')}
      {path('M252 95 L266 79',1,gray)}
      {path('M77 148H343 M77 160H343',1.55)}
      {rect(184,141,52,26,paper)}
      {path('M184 141L236 167 M184 167L236 141',1.5)}
      {arrow(253,154,310,154,motion)}
      {label(281,141,'b',motion)}
      {label(154,133,'Bypass')}
      {path('M60.5 179V211H188 M232 211H359.5V179',1.85)}
      {circle(210,211,22,wash)}
      {path('M189 211 L220 196V226Z',1.5,ink,paper)}
      {arrow(152,211,98,211,motion)}{label(125,201,'Q',motion)}
      {label(273,202,'Pump')}
      {label(35,39,'H1')}
      {label(385,39,'H2')}
    </>)
} satisfies {main:Drawing}
