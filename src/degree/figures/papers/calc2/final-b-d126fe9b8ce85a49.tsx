import {drawing, ink, paper, wash, red, gray, inside, path, circle, label, axis, arrow, hatch, coil, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const curve=(point:(t:number)=>[number,number])=>Array.from({length:121},(_,i)=>(i?'L':'M')+point(i/120).join(' ')).join('')
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>

export default {
  5:drawing("Scanner from the pole",
    "The spiral begins at the pole on the horizontal reference direction. Its radius increases while θ advances counterclockwise to √3 radians. The endpoint lies slightly to the left of vertical.", 221, <>
    {axis(37,172,383,172)}{path(curve(t=>[194+80*t*Math.sqrt(3)*Math.cos(Math.sqrt(3)*t),172-80*t*Math.sqrt(3)*Math.sin(Math.sqrt(3)*t)]),2.3,inside)}
    {path('M194 172L171.753 35.235',1.15,gray,'none','4 4')}{node(194,172)}{node(171.753,35.235)}
    {label(102,36,'θ = √3')}{label(155,200,'Pole')}{label(307,196,'θ = 0',gray)}{label(325,82,'r = 2θ mm',inside)}
  </>),
  16:drawing("Base and one transverse section",
    "In plan the region lies between y = 3x and y = x². An illustrative line of fixed x meets them at A and B. In the separate section the same segment AB spans the semicircle. Plan scales differ and the section is enlarged.", 259, <>
    {xy(39,187,209,19)}{path('M39 187L189 34Q114 187 39 187Z',1.8,ink,wash)}
    {path('M114 110.5V148.75',2.3,inside)}{circle(114,110.5,3,inside)}{circle(114,148.75,3,inside)}
    {label(100,99,'A',inside)}{label(112,172,'B',inside)}{label(85,69,'3x')}{label(178,134,'x²')}
    {path('M264 148A64 64 0 0 1 392 148Z',1.8,ink,wash)}{path('M264 148H392',2.3,inside)}
    {label(264,172,'A',inside)}{label(392,172,'B',inside)}
    {label(114,218,'Plan · NTS')}{label(328,218,'Section')}{label(210,244,'cm',gray)}
  </>),
  18:drawing("Three extensions of the spring",
    "Each row measures extension from the same relaxed end position. The 30.0 N measurement occurs at 0.100 m, between the start at 0.050 m and finish at 0.150 m. Spring symbols denote the same part.", 221, <>
    {hatch(24,25,13,173)}{axis(127,30,127,198)}
    {[187,247,307].map((x,i)=><g key={x}>{coil(37,58+58*i,x,7,9)}{node(x,58+58*i)}{label(x+15,64+58*i-(i===1?19:0),['0.050 m','0.100 m','0.150 m'][i],ink,'start')}</g>)}
    {label(128,23,'Relaxed end',gray)}{arrow(253,116,322,116)}{label(365,122,'30.0 N',red)}
  </>),
} satisfies Record<number,Drawing>
