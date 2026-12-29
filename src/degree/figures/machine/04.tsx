import {drawing,arrow,axis,hatch,label,path,rect,gray,motion,paper,type Figures} from '../Ink'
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
  'example-2':drawing("Free height, installed gap and stroke",
    "Three spring conditions share a common base. Free length is 56 mm and solid length 36 mm. The unknown installed gap is measured to the underside of a moving platen. It moves 8 mm closer to the base. Installed position is schematic.",262,<>
    {hatch(15,197,390,12)}
    {[72,211,348].map((x,i)=><g key={x}>
      {axis(x,[19,44,90][i],x,200)}
      <g transform={`translate(${x} 197) rotate(-90)`}>
        {i<2?winding(0,[168,138][i],30,10,9):Array.from({length:12},(_,j)=><g key={j}>
          {path(`M${j*9+4.5} -30v60`,9)}{path(`M${j*9+4.5} -30v60`,6,paper)}
        </g>)}
      </g>
      {label(x,231,['Free','Installed','Solid'][i])}
    </g>)}
    {rect(169,48,84,11)}
    {path('M169 83H253',1.65,motion,'none','5 4')}
    {path('M18 29H35 M18 197H35 M24 29V197 M21 37L24 29L27 37 M21 189L24 197L27 189 M383 89H402 M383 197H402 M396 89V197 M393 97L396 89L399 97 M393 189L396 197L399 189',1,gray)}
    {label(72,19,'56 mm')}{label(211,36,'Gap ?')}{label(348,75,'36 mm')}
    {arrow(160,59,160,83,motion)}{label(149,77,'8 mm',motion,'end',15)}
    {label(210,255,'Installed position schematic',gray,'middle',14)}
  </>),
} satisfies Figures
