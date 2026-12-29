import {drawing,arrow,label,path,rect,span,gray,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Elliptical loading along a straight span",
    "Upward distributed lift peaks at midspan and tends to zero at both tips. The elliptical curve describes relative lift per span. It does not specify the shape of the wing planform.",212,<>
    {path('M38 153A172 111 0 0 1 382 153',1.45,gray,'none','4 4')}
    {Array.from({length:15},(_,i)=>{
     const r=(i-7)/8
     return <g key={i}>{arrow(210+172*r,153,210+172*r,153-111*Math.sqrt(1-r*r),red,false,1.4)}</g>
    })}
    {path('M38 153H382',2.6)}
    {label(210,25,'Relative lift per span',red,'middle',15)}
    {label(38,180,'Tip')}{label(382,180,'Tip')}{label(210,180,'Midspan')}
    {label(210,202,'Load envelope · AR = 6',gray,'middle',14)}
  </>),
  'assignment':drawing("Two spans at one lift requirement",
    "Equivalent rectangles show the plan areas and spans on a common scale. A has span 1.8 m and area 0.54 m². B has span 2.1 m and area 0.63 m². Actual planform outlines are unspecified.",218,<>
    {[1.8,2.1].map((b,i)=><g key={b} transform={`translate(218 ${53+i*90})`}>
     {rect(-70*b,-21,140*b,42,wash)}
     {label(-173,5,i?'B':'A')}
     {span(-70*b,70*b,-27,-25,b+' m')}
     {label(0,5,i?'S = 0.63 m² · e = 0.75':'S = 0.54 m² · e = 0.90')}
    </g>)}
    {label(210,201,'Matching span and area · schematic',gray,'middle',14)}
  </>),
} satisfies Figures
