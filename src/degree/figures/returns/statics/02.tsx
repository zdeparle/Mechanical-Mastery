import {drawing,arrow,circle,hatch,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Cable, tie and actuator at a ring",
    "A horizontal tie meets a ring from the left. The cord rises 12 units for 5 across. The actuator pushes left and the load pulls down.",226,<>
    {hatch(30,104,13,47)}{hatch(216,9,67,11)}{path('M43 129H189 M201 129L246 21',2)}
    {path('M221.417 44H236.417 M221.417 44V80',1.3,gray)}
    {label(228,39,'5')}{label(212,67,'12',ink,'end')}
    {label(87,115,'tie')}{arrow(305,129,215,129)}{label(266,116,'45 N',red)}
    {rect(305,116,72,26)}{label(341,158,'actuator')}{arrow(201,141,201,210)}{label(216,191,'312 N',red,'start')}{circle(201,129,12)}{circle(201,129,6)}
  </>),
  b:drawing("Ring below two fixed anchors",
    "Both straight cables lead from the ring to fixed anchors above and to its right. The applied load points downward.",204,<>
    {hatch(191,16,191,11)}{path('M97 124L212 33 M97 124L360 33',2)}
    {circle(212,33,5,wash)}{circle(360,33,5,wash)}
    {label(95,29,'fixed anchors')}{path('M165 24H185',1,gray)}
    {circle(97,124,11)}{circle(97,124,5)}{label(70,130,'ring',ink,'end')}
    {arrow(97,136,97,192)}{label(113,174,'load',red,'start')}
  </>)
} satisfies PairDrawings
