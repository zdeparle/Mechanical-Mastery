import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'
/** Side view with straight closed ends. Only the interior turns are active. */
function winding(a:number,b:number,r:number,turns:number,gauge:number){
  const x=Array.from({length:turns+2},(_,i)=>i===0?a+gauge/2:a+gauge+(b-a-2*gauge)*(i-1)/turns)
  const y=[...x.slice(1),b-gauge/2]
  return <>
    {x.map((v,i)=><g key={i}>{path(`M${v} ${-r}L${(v+y[i])/2} ${r}`,gauge,gray)}</g>)}
    {x.map((v,i)=>{
      const d=`M${(v+y[i])/2} ${r}L${y[i]} ${-r}`
      return <g key={i}>{path(d,gauge)}{path(d,gauge-2.5,paper)}</g>
    })}
  </>
}

export default {
  'example-1':drawing("Wire, winding and load",
    "A squared and ground compression spring carries 120 N axially. The end view distinguishes the 27 mm outside diameter from the dashed circle through the 3 mm wire centers. Eight of ten turns are active. The side view is schematic.",227,<>
    {axis(11,97,218,97)}
    {rect(45,39,10,116)}{rect(206,39,10,116)}
    <g transform="translate(0 97)">{winding(55,206,47,8,9)}</g>
    {arrow(7,97,43,97)}{label(38,28,'120 N',red)}
    {label(131,181,'8 active turns')}{label(131,205,'10 total · NTS',gray,'middle',14)}
    {circle(318,97,60,wash)}{circle(318,97,46.67,paper)}
    {axis(246,97,390,97)}{axis(318,28,318,165)}
    {path('M371.33 97a53.33 53.33 0 1 0 -106.66 0a53.33 53.33 0 1 0 106.66 0',1.2,inside,'none','7 3')}
    {circle(318,43.67,6.67,paper,ink)}
    {path('M313 44l5 -5 M315 48l7 -7 M319 49l5 -5 M324 40l14 -17h14',1,gray)}
    {label(361,28,'3 mm',ink,'start')}
    {span(258,378,198,104,'Ø27 mm')}
  </>),
  'example-3':drawing("Nested springs at first contact",
    "An end view shows concentric springs. Below a guided platen the two springs are drawn apart to expose the gap. The platen touches the six-active-turn outer spring while the five-active-turn inner spring has 3.00 mm clearance.",269,<>
    {hatch(24,204,214,12)}
    {rect(24,47,214,11,wash,ink,2)}
    {axis(78,35,78,206)}{axis(180,35,180,206)}
    {arrow(131,9,131,45)}{label(144,29,'Up to 75 N',red,'start')}
    <g transform="translate(78 204) rotate(-90)">{winding(0,146,37,6,9)}</g>
    <g transform="translate(180 204) rotate(-90)">{winding(0,116,24,5,6)}</g>
    {path('M200 88H270 M238 58H270 M260 58V88 M257 66L260 58L263 66 M257 80L260 88L263 80',1,gray)}
    {label(274,77,'3.00 mm',ink,'start')}
    {label(78,237,'Outer')}{label(180,237,'Inner')}
    {circle(335,146,41.6,wash)}{circle(335,146,32.4,paper)}
    {circle(335,146,27.75,wash)}{circle(335,146,21.58,paper)}
    {axis(278,146,392,146)}{axis(335,95,335,198)}
    {label(335,221,'End view',gray)}
    {label(210,260,'Shown apart · gap enlarged',gray,'middle',14)}
  </>),
} satisfies Figures
