import {drawing,arrow,circle,hub,label,path,gray,inside,paper,red,type Figures} from '../Ink'

export default {
  'problem-2':drawing("A winding and its induced voltage",
    "Positive current passes through a series resistance of 1.5 ohms, inductance 2 mH and an induced voltage of 8 V. The induced voltage is a drop in the positive current direction. The required terminal voltage is unknown.",209,<>
    {path('M45 73H111L117 65L127 81L137 65L147 81L157 65L167 81L173 73H209 M289 73H345V96 M345 144V166H45',1.75)}
    {path('M209 73a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0',1.8)}
    {circle(345,120,24,paper)}
    {label(345,115,'+')}{label(345,137,'−')}{label(392,125,'8 V',inside)}
    {circle(45,73,4.2)}{circle(45,166,4.2)}
    {label(23,78,'+')}{label(23,171,'−')}{label(47,124,'V ?')}
    {label(141,46,'1.5 Ω')}{label(249,46,'2 mH')}
    {arrow(49,47,99,47,inside,true,1.6)}{label(74,31,'4 A',inside)}
    {label(218,196,'Current rise 1000 A/s',gray)}
  </>),
  'problem-4':drawing("A rotor under three signed torques",
    "End view of a shaft. Positive rotation is shown counterclockwise. The motor applies 0.34 newton metres in that sense. The two opposing torques are 0.04 and 0.10 newton metres. Arc radii separate the labels and do not encode magnitude.",255,<>
    {hub(205,111,49)}
    {path('M274 111A69 69 0 0 0 136 111',2,red)}
    {path('M132 100L136 111L140 100Z',1.5,red,red)}
    {label(205,23,'Motor +0.34 N·m',red)}
    {path('M263 132A62 62 0 0 1 147 132',1.85,red)}
    {path('M147 132l10 7l-8 4Z',1.3,red,red)}
    {path('M292 143A93 93 0 0 1 118 143',1.9,red)}
    {path('M118 143l10 7l-8 4Z',1.3,red,red)}
    {label(80,115,'Drag',red)}
    {label(70,140,'0.04',red)}
    {label(342,130,'Load',red)}
    {label(347,155,'0.10',red)}
    {label(210,229,'All torques in N·m',gray,'middle',15)}
  </>),
} satisfies Figures
