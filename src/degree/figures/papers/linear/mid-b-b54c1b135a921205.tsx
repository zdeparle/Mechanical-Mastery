import {drawing, ink, paper, wash, gray, inside, rect, circle, label, arrow, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const plane=(x:number,y:number,k:number,lo:number,hi:number,a:number,b:number)=> <g>{arrow(x+k*lo,y,x+k*hi,y,gray,true,1.2)}{arrow(x,y-k*a,x,y-k*b,gray,true,1.2)}</g>
const wire=(x:number,y:number,b:number)=><g>{arrow(x,y,b,y,inside,true,1.6)}</g>

export default {
  1:drawing("One supply and three branches",
    "One manifold receives 18 L/min. All three branches x, y and z leave it. The weighted sum and signed difference are measurements on those same branches.", 189, <>
    {rect(169,34,64,122,wash,ink,12)}{arrow(49,95,168,95,inside,true)}
    {[49,95,141].map((y,i)=><g key={y}>{arrow(233,y,337,y,inside,true)}{label(355,y+6,['x','y','z'][i])}</g>)}
    {label(99,77,'18 L/min',inside)}{label(201,178,'Manifold',gray)}
  </>),
  6:drawing("Basis for input and output",
    "The vector labeled b₁ points one unit right and two up. Vector b₂ points two right and one down. The axes show the original Cartesian directions at equal scales.", 226, <>
    {plane(154,133,52,-1.2,3.4,-1.45,2.32)}{arrow(154,133,206,29,inside,true)}{arrow(154,133,258,185,inside,true)}
    {label(265,30,'b₁ (1, 2)',inside)}{label(320,198,'b₂ (2, −1)',inside)}{label(350,139,'x',gray)}{label(136,27,'y',gray)}
  </>),
  9:drawing("Unit directions of three actuators",
    "Unit directions a and b point right and up. The third, c, has components 0.6 right and 0.8 up. All arrows have equal length and specify directions only. Their magnitudes do not denote actuator commands.", 224, <>
    {arrow(112,161,237,161,inside,true)}{arrow(112,161,112,36,inside,true)}{arrow(112,161,187,61,inside,true)}{node(112,161)}
    {label(258,166,'a')}{label(93,37,'b')}{label(258,57,'c (0.6, 0.8)')}{label(205,201,'Unit directions',gray)}
  </>),
  10:drawing("Original and revised command paths",
    "Both routes start at the same input x. The top route applies A then B. The lower route applies B then A. Both display the first output coordinate. No intermediate coordinates are supplied.", 160, <>
    {[48,112].map((y,i)=><g key={i}>{label(55,y+5,i?'Revised':'Original')}{label(126,y+5,'x')}{wire(141,y,180)}{rect(181,y-19,42,38,wash)}{label(202,y+5,i?'B':'A')}{wire(223,y,262)}{rect(263,y-19,42,38,wash)}{label(284,y+5,i?'A':'B')}{wire(305,y,344)}{label(371,y+5,'y₁')}</g>)}
  </>),
} satisfies Record<number,Drawing>
