import {readSelection,type ObservationTable,type Selection} from './record'

function centered(a:number[]){
  const offset=a[0],diff=a.map(v=>v-offset)
  const d=diff.reduce((s,v)=>s+v,0)/a.length
  const deviations=diff.map(v=>v-d)
  const ss=deviations.reduce((s,v)=>s+v*v,0)
  return {offset,d,mean:offset+d,deviations,ss}
}

/** Descriptive analysis only. OLS minimizes vertical errors in the selected
 * rows. Holdouts never contribute to the fit, even if out of range. */
export function analyze(r:ObservationTable,choice:Selection){
  const {x,y,mask}=readSelection(r,choice)
  const points=r.rows.filter((_,i)=>mask[i]==='1')
  const n=points.length
  if(!n)return undefined
  const X=centered(points.map(p=>p[x])),Y=centered(points.map(p=>p[y]))
  const summary={n,mean:Y.mean,sd:n>1?Math.sqrt(Y.ss/(n-1)):undefined}
  if(!X.ss)return {...summary,fit:undefined}
  const xy=X.deviations.reduce((s,v,i)=>s+v*Y.deviations[i],0)
  const slope=xy/X.ss
  const intercept=(Y.offset-slope*X.offset)+(Y.d-slope*X.d)
  const r2=Y.ss?Math.min(1,xy**2/(X.ss*Y.ss)):undefined
  const lo=Math.min(...points.map(p=>p[x])),hi=Math.max(...points.map(p=>p[x]))
  const values=r.rows.map((p,i)=>{
    const delta=slope*((p[x]-X.offset)-X.d)
    return {
      used:mask[i]==='1',predicted:Y.offset+(Y.d+delta),
      residual:(p[y]-Y.offset)-Y.d-delta,
      outside:p[x]<lo||p[x]>hi
    }
  })
  return {...summary,fit:{slope,intercept,r2,values}}
}
