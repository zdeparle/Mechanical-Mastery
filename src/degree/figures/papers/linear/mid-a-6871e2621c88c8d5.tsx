import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

const triad=(x:number,y:number)=><g transform={`translate(`+x+` `+y+`)`}>{arrow(0,0,-29.445,17,gray,true,1.3)}{arrow(0,0,29.445,17,gray,true,1.3)}{arrow(0,0,0,-34,gray,true,1.3)}{label(-40,26,'x',gray)}{label(40,26,'y',gray)}{label(0,-45,'z',gray)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const plane=(x:number,y:number,k:number,lo:number,hi:number,a:number,b:number)=> <g>{arrow(x+k*lo,y,x+k*hi,y,gray,true,1.2)}{arrow(x,y-k*a,x,y-k*b,gray,true,1.2)}</g>

export default {
  4:drawing("Channel order under P",
    "The input entries run from first to third down the left. The first travels to the middle output port, the second to the bottom and the third to the top. No numerical entries have been inserted.", 205, <>
    {rect(116,48,187,138,wash,gray,4)}
    {path('M105 67H134L200 117H312 M105 117H134L200 167H312',2)}
    {path('M105 167H159L265 67H312',6,paper)}{path('M105 167H159L265 67H312',2,inside)}
    {[67,117,167].map((y,i)=><g key={y}>{node(105,y)}{arrow(289,y,322,y,i===0?inside:ink,true,1.5)}
    {label(78,y+6,['b₁','b₂','b₃'][i])}{label(349,y+6,['b₃','b₁','b₂'][i])}</g>)}
    {label(72,28,'Input')}{label(350,28,'Output')}{label(210,28,'P',inside)}
  </>),
  6:drawing("Two ordered coordinate bases",
    "Each panel starts at the origin. The arrows are the first and second basis vectors in their given order. B uses (1, 1) and (2, −1). C uses (2, 1) and (−1, 2). No coordinate conversion has been performed.", 222, <>
    {[82,296].map((x,i)=><g key={x}>{plane(x,135,36,-1.7,2.65,-1.65,2.75)}{label(x,23,i?'C':'B')}</g>)}
    {arrow(82,135,118,99,inside,true)}{arrow(82,135,154,171,inside,true)}{arrow(296,135,368,99,inside,true)}{arrow(296,135,260,63,inside,true)}
    {label(131,84,'b₁',inside)}{label(166,194,'b₂',inside)}{label(385,90,'c₁',inside)}{label(239,53,'c₂',inside)}
  </>),
  12:drawing("Reference tetrahedron",
    "The three column endpoints in millimeters are A at (4, 0, 2), B at (1, 3, 0) and C at (0, 1, 5). Edges to the origin O are dashed behind the outer triangular face.", 264, <>
    <g transform="translate(-19 0)">{path('M128.077 174L294.354 238L266.641 30Z',1.9,ink,wash)}
    {path('M128.077 174H238.928L294.354 238 M238.928 174L266.641 30',1.15,gray,'none','4 4')}
    {node(128.077,174)}{node(294.354,238)}{node(266.641,30)}{node(238.928,174)}</g>
    {label(72,202,'A (4, 0, 2)')}{label(350,244,'B (1, 3, 0)')}{label(331,24,'C (0, 1, 5)')}{label(198,161,'O')}{triad(76,89)}
  </>),
} satisfies Record<number,Drawing>
