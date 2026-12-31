import {drawing,ink,paper,wash,inside,path,rect,label,axis,arrow,span} from '../../Ink'

export default drawing('Coupling faces',
  'A shaft joins a movable support on the left. Two abutting collars identify the separate faces of a coupling at x equal to 0.40 m. Position increases to the right from the support.',214,<>
    {rect(38,72,159,40,wash)}
    {rect(223,72,163,40,wash)}
    {rect(26,55,24,74,paper)}
    {rect(193,48,17,88,paper,inside)}
    {rect(210,48,17,88,wash,inside)}
    {axis(13,92,401,92)}
    {path('M201 44 V22 H150 M219 44 V22 H270',1.4,inside)}
    {label(107,28,'left',ink,'middle',17)}
    {label(311,28,'right',ink,'middle',17)}
    {label(58,155,'support',ink,'middle',17)}
    {label(210,156,'coupling',inside,'middle',17)}
    {span(38,210,195,165,'0.40 m')}
    {arrow(255,190,355,190,ink,true,1.6)}
    {label(374,196,'x',ink,'middle',17)}
  </>)
