import {drawing, ink, paper, wash, gray, inside, path, circle, label, axis, arrow, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>

export default {
  5:drawing("Field of the scanning head",
    "Two disk boundaries overlap. The mask is centered at the origin and has radius 2 m. Shading shows only points inside the scan disk and outside the mask. Equal scales are used.", 253, <>
    {circle(129,123,95,paper,gray)}{circle(224,123,95,'none',ink)}{path('M176.5 40.728A95 95 0 1 1 176.5 205.272A95 95 0 0 0 176.5 40.728Z',1.8,inside,wash)}
    {axis(23,123,368,123)}{axis(129,17,129,231)}{circle(129,123,3,ink)}{label(116,145,'O')}{label(85,95,'Mask')}{label(76,153,'R2 m')}{label(267,104,'Scan',inside)}
    {label(331,35,'r = 4 cos θ')}{path('M289 43L279 46',1.1,ink)}{label(383,128,'x',gray)}{label(110,25,'y',gray)}
  </>),
  16:drawing("Vessel profile for coating",
    "The given arc of a sphere of radius 3 m runs from x = 0 to x = 2. It rotates about the horizontal x-axis. The dotted line at the right marks the limit of the profile and is not part of the arc.", 242, <>
    {arrow(102,190,362,190,gray,true,1.3)}{path('M102 190V34',1.2,gray)}{label(81,38,'y',gray)}{label(376,195,'x',gray)}{path('M102 34A156 156 0 0 1 206 73.724',2.8,inside)}
    {path('M206 73.724V190',1.15,gray,'none','4 4')}{path('M102 190L168 48.649',1.15,ink)}
    {label(173,105,'R3 m')}{node(102,34)}{node(206,73.724)}{label(103,216,'x = 0')}{label(206,216,'x = 2')}{label(275,79,'Profile',inside)}
  </>),
  18:drawing("Sine-shaped plate",
    "The base of a uniform plate runs from zero to π along the horizontal axis. Its upper edge is a single positive sine arch. The coordinate scale is in meters.", 191, <>
    {xy(50,137,375,15)}{path(curve(t=>[50+95*Math.PI*t,137-95*Math.sin(Math.PI*t)])+'Z',1.9,ink,wash)}{label(43,161,'0')}{label(348,162,'π')}{label(195,29,'y = sin x')}{label(202,171,'m',gray)}
  </>),
} satisfies Record<number,Drawing>
