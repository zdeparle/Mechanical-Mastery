import {drawing, ink, paper, wash, gray, inside, path, circle, label, arrow, type Drawing} from '../../Ink'

const triad=(x:number,y:number)=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,-29.445,17,gray,true,1.3)}{arrow(0,0,29.445,17,gray,true,1.3)}{arrow(0,0,0,-34,gray,true,1.3)}{label(-40,26,'x',gray)}{label(40,26,'y',gray)}{label(0,-45,'z',gray)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const space=(X:number,Y:number,k:number,x:number,y:number,z:number):[number,number]=>[X+Math.sqrt(3)*k*(y-x)/2,Y+k*((x+y)*.5-z)]
const xyz=(X:number,Y:number,k:number,x:number,y:number,z:number)=> <g>{arrow(X,Y,...space(X,Y,k,x,0,0),gray,true,1.25)}{arrow(X,Y,...space(X,Y,k,0,y,0),gray,true,1.25)}{arrow(X,Y,X,Y-k*z,gray,true,1.25)}{label(X-k*x*Math.sqrt(3)/2-12,Y+k*x/2+8,'x',gray)}{label(X+k*y*Math.sqrt(3)/2+12,Y+k*y/2+8,'y',gray)}{label(X-15,Y-k*z+6,'z',gray)}</g>

export default {
  3:drawing("Tool path in two views",
    "The xy and xz views share the same horizontal x scale. Both traces pass through the marked station u = 1 and continue past it. The traces illustrate the neighborhood of the station in meters.", 214, <>
    {[36,241].map((x,i)=><g key={x}>{arrow(x,160,x+151,160,gray,true,1.3)}{arrow(x,160,x,18,gray,true,1.3)}{label(x-16,24,i?'z':'y',gray)}{label(x+162,166,'x',gray)}
    {path(curve(t=>[x+120*t,160-100*(i?2*(1.2*t)**3/3:(1.2*t)**2/2)]),2.3,inside)}
    {path('M'+(x+100)+' '+(i?160-200/3:110)+'V160',1,gray,'none','4 4')}{node(x+100,i?160-200/3:110)}{label(x+76,193,'u = 1')}</g>)}
  </>),
  6:drawing("Budget plane in the first octant",
    "The nonnegative allocations lie on the triangular part of the plane x + 2y + z = 12 between the three coordinate axes. The view includes no level surfaces of the score.", 278, <>
    {xyz(239,174,12,14,9,13)}{path('M114.292 246L301.354 210L239 30Z',1.9,inside,wash)}
    {label(119,51,'x + 2y + z = 12',inside)}{label(119,77,'x, y, z ≥ 0',gray)}{label(218,259,'Isometric',gray)}
  </>),
  8:drawing("Two independent tool paths",
    "A schematic isometric projection shows one line through the point for t = 0 and a second line through the point for s = 0. Only finite portions appear. The parameters can vary independently.", 230, <>
    {triad(75,87)}{path(curve(u=>space(157,141,25,1+(5*u-2.7),5*u-2.7,0)),2.3,ink)}
    {path(curve(u=>space(157,141,25,8*u-3,3,4+8*u-3)),2.3,inside)}
    {node(...space(157,141,25,1,0,0))}{node(...space(157,141,25,0,3,4))}
    {label(85,173,'(1, 0, 0)')}{label(275,71,'(0, 3, 4)',inside)}{label(155,126,'L₁')}{label(303,109,'L₂',inside)}{label(326,202,'cm',gray)}
  </>),
  12:drawing("Overlap of two circular sensors",
    "The first unit disk is centered one meter along x and the second one meter along y. Only the lens shared by both disks is shaded. The two axes have the same scale.", 278, <>
    {circle(219,169,75,'none',gray)}{circle(144,94,75,'none',gray)}
    {path('M144 169A75 75 0 0 1 219 94A75 75 0 0 1 144 169Z',1.9,inside,wash)}
    {arrow(54,169,353,169,gray,true,1.2)}{arrow(144,252,144,10,gray,true,1.2)}
    {circle(219,169,3,ink)}{circle(144,94,3,ink)}{label(218,194,'(1, 0)')}{label(111,85,'(0, 1)')}{label(369,175,'x',gray)}{label(88,29,'y',gray)}{label(324,53,'R = 1 m')}{label(333,209,'Overlap',inside)}{path('M305 198L189 120',1,inside)}
  </>),
} satisfies Record<number,Drawing>
