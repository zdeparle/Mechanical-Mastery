import type {Application} from './check'
import {pretty} from './dimension'

export function Given({problem:q}:{problem:Application}){
  return <dl className="model-givens">{q.variables.map(v=><div key={v.name}>
    <dt><var>{v.name}</var><span>{v.unit==='1'?'unitless':pretty(v.unit)}</span></dt>
    <dd>{v.meaning}</dd>
  </div>)}</dl>
}
export function quantity(q:Application){
  return q.quantity+(q.unit==='1'?' (dimensionless)':' ('+pretty(q.unit)+')')
}
