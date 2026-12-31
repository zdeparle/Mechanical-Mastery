import {drawing,axis,circle,hatch,label,path,rect,gray,inside,motion,paper,red,wash} from '../../Ink'

export default drawing("Torques at the clutch faces",
  "A section through coaxial shafts shows the input on the left and the output on the right. The speed symbols use a common positive sense viewed from the input end. Torque signs refer to the clutch acting on each shaft.",235,<>
    {hatch(175,72,27,98,9)}
    {hatch(218,72,27,98,9)}
    {rect(202,72,8,98,wash,inside)}
    {rect(210,72,8,98,wash,inside)}
    {rect(31,106,144,30,paper)}
    {rect(245,106,144,30,paper)}
    {rect(133,97,42,48)}
    {rect(245,97,42,48)}
    {axis(15,121,405,121)}
    {[77,343].map(x=><g key={x} transform={'translate('+x+' 52)'}>
      {circle(0,0,19,wash)}
      {path('M25 4 A25 25 0 1 0 -22 12',1.8,motion,'none','6 4')}
      {path('M-32 5 L-22 12 L-21 0',1.8,motion)}
    </g>)}
    {label(77,59,'ωᵢ',motion,'middle',19)}
    {label(343,59,'ωₒ',motion,'middle',19)}
    {label(77,95,'input shaft')}{label(343,95,'output shaft')}
    {label(151,190,'−T',red,'middle',20)}{label(269,190,'+T',red,'middle',20)}
    {path('M151 155 V166 M269 155 V166',1.35,red)}
    {label(210,219,'Both speeds viewed from input',gray,'middle',17)}
  </>)
