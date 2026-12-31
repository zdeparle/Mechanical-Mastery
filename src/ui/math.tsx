import {lazy,Suspense} from 'react'

// The first prediction and the camera drawing do not use the typesetter.
// Bring it in when the first authored equation is actually on screen.
const plain=()=>({
  default:({value}:{value:string})=><div className="stack-tight">
    <span className="caption">Plain formula · reconnect and reload for full typesetting</span>
    <code className="break-word">{value}</code>
  </div>
})
const Formula=lazy(()=>import('./formula').then(m=>({default:m.Equation})).catch(plain))
// For a group of relations, reuse the reader's measured pane. Keep the
// original typesetter on surfaces that already manage their own space.
const Relations=lazy(()=>import('../degree/Equation').then(m=>({default:m.Equation})).catch(plain))
export function Equation({value,wrap=false}:{value:string,wrap?:boolean}){
  return <Suspense fallback={<div className="equation" role="status">Setting the equation…</div>}>
    {wrap?<div className="workshop-math"><Relations value={value} wrap/></div>:<Formula value={value}/>}
  </Suspense>
}
