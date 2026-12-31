import {drawing,ink,gray,paper,red,path,rect,circle,label} from '../../Ink'

export default drawing("The same point on three meshes",
  "Three square grids cover the same area. Each step halves the spacing in both directions. A circled cross marks a single physical point, common to every grid, where displacement is read.",204,<>
    {[2,4,8].map((n,i)=><g key={i} transform={'translate('+(15+136*i)+' 0)'}>
      {rect(0,39,118,118,paper)}
      {Array.from({length:n-1},(_,k)=>{
        const u=(k+1)*118/n
        return <g key={k}>{path('M'+u+' 39v118 M0 '+(39+u)+'h118',1,gray)}</g>
      })}
      {circle(59,98,8,paper,red,1.9)}
      {path('M54 98h10 M59 93v10',1.9,red)}
      {label(59,25,['h','h/2','h/4'][i],ink,'middle',18)}
    </g>)}
    {label(210,189,'displacement at one fixed point',red,'middle',17)}
  </>)
