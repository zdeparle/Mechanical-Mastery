import {drawing, ink, paper, wash, gray, inside, circle, label, arrow, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const plane=(x:number,y:number,k:number,lo:number,hi:number,a:number,b:number)=> <g>{arrow(x+k*lo,y,x+k*hi,y,gray,true,1.2)}{arrow(x,y-k*a,x,y-k*b,gray,true,1.2)}</g>
const loopNode=(x:number,y:number,t:string)=><g>{circle(x,y,16,wash)}{label(x,y+6,t)}</g>

export default {
  4:drawing("Directions of the update",
    "The two specified vectors from the origin are (1, 1) and (1, −2). The first is assigned multiplier 0.8 and the second −0.5. Both arrows show the starting directions before application of the matrix.", 227, <>
    {plane(118,92,51,-1.5,4.65,-2.4,1.55)}{arrow(118,92,169,41,inside,true)}{arrow(118,92,169,194,inside,true)}
    {label(259,29,'(1, 1)')}{label(260,56,'Gain 0.8',inside)}{label(261,166,'(1, −2)')}{label(261,193,'Gain −0.5',inside)}
  </>),
  5:drawing("Robot log on a closed loop",
    "The three circles are channel identifiers. Each directed edge carries the reading at its head minus the reading at its tail. The positions on the drawing are schematic. No closure residual is shown.", 216, <>
    {arrow(331,149,223,50,inside,true)}{arrow(106,161,326,161,inside,true)}{arrow(197,50,101,149,inside,true)}
    {loopNode(210,38,'1')}{loopNode(344,161,'2')}{loopNode(88,161,'3')}
    {label(303,78,'+4',inside)}{label(216,148,'−1',inside)}{label(123,78,'−2',inside)}
    {label(209,202,'Head minus tail',gray)}
  </>),
  17:drawing("Displacement sensor basis",
    "Both original basis vectors start at the origin. The first ends at (3, 1) mm and the second at (2, 4) mm. Both axes have the same scale. No combined vector appears.", 235, <>
    {xy(106,191,355,20)}{arrow(106,191,217,154,inside,true)}{arrow(106,191,180,43,inside,true)}{node(106,191)}
    {label(254,37,'b₂ (2, 4) mm',inside)}{label(292,153,'b₁ (3, 1) mm',inside)}
  </>),
  19:drawing("Three command channels",
    "The top output receives the first and second commands. The lower output receives the second and third. Each connection has unit gain. The required readings are 4 and 2. The drawing does not assign command sizes.", 216, <>
    {[65,125,185].map((y,i)=><g key={y}>{loopNode(85,y,['x₁','x₂','x₃'][i])}</g>)}
    {arrow(102,66,288,88,inside,true,1.6)}{arrow(102,123,288,95,inside,true,1.6)}{arrow(102,127,288,155,inside,true,1.6)}{arrow(102,184,288,162,inside,true,1.6)}
    {loopNode(306,91,'4')}{loopNode(306,159,'2')}{label(85,28,'Commands',gray)}{label(308,28,'Outputs',gray)}{label(204,200,'Unit gains',inside)}
  </>),
} satisfies Record<number,Drawing>
