import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("Collar inside a single axial element",
    "The left face is fixed. A collar at one quarter of the 400 mm span applies 1200 N to the right. An element below joins the end nodes and spans the collar location without a node there.",226,<>
    {hatch(32,66,18,87)}{rect(50,98,320,23)}
    {rect(121,79,18,61,wash)}{axis(28,109.5,392,109.5)}
    {arrow(139,109.5,221,109.5)}{label(183,87,'1200 N',red)}
    {span(50,130,40,73,'100 mm')}{label(370,84,'Free',gray)}
    {path('M50 156V195 M370 130V195 M130 144V169',1,gray,'none','3 4')}
    {path('M50 171H370',2,inside)}{circle(50,171,4,inside,inside)}{circle(370,171,4,inside,inside)}
    {label(210,162,'Element',inside)}
    {span(50,370,214,183,'400 mm')}
  </>),
  'assignment':drawing("One span and three meshes",
    "A bar fixed at the left carries uniform axial loading to the right. On the same 400 mm span the node sets below show one, two and four linear elements. The right end is free.",234,<>
    {hatch(44,42,15,55)}{rect(59,56,328,26)}
    {Array.from({length:8},(_,i)=><g key={i}>{arrow(65+41*i,69,94+41*i,69,red,false,1.5)}</g>)}
    {label(222,32,'4 N/mm throughout',red)}
    {[1,2,4].map((n,i)=><g key={n} transform={`translate(59 ${112+32*i})`}>
      {label(-31,5,String(n),inside)}{path('M0 0H328',1.8)}
      {Array.from({length:n+1},(_,j)=><g key={j}>{circle(328*j/n,0,4,paper,inside,2)}</g>)}
    </g>)}
    {span(59,387,220,184,'400 mm')}
  </>),
} satisfies Figures
