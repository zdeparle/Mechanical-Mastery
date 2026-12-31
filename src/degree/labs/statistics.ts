import {readSelection,type VisibleTable,type Selection} from './record'
import type {InvestigationEntry} from './types'

type Missing={column:number,rows:boolean[],label:string,note:string}
export type AnalysisTable=VisibleTable&{missing?:Missing}

/** Some records keep a numeric code in a field that was never measured.
 * Preserve the source table and CSV. A missing field excludes the row only
 * for analyses that actually use its column, including restored selections. */
export function analysisTable(row:Pick<InvestigationEntry,'course'|'week'>,r:VisibleTable):AnalysisTable{
  const id=row.course+'/'+row.week
  const missing:Missing|undefined=id==='chemistry/13'?{
    column:1,rows:r.rows.map(p=>p[1]===0),label:'Unknown ratio',
    note:'Pair 5 has no assigned ratio. The fit skips that pair when you select the ratio column. Its zero in the CSV marks an unknown.'
  }:id==='physics2/06'?{
    column:2,rows:r.rows.map(p=>p[1]===1),label:'No sample time',
    note:'Settled readings have no sample time. The fit skips them when you select time. The sweep starts with a genuine zero at row 4.'
  }:undefined
  if(!missing)return r
  const rows=r.rows.map((p,i)=>missing.rows[i]?p.map((n,j)=>j===missing.column?null:n):p)
  return {...r,rows,missing}
}

export function missingField(r:AnalysisTable,{x,y}:Selection){
  const m=r.missing
  return m&&(x===m.column||y===m.column)?m:undefined
}

function centered(a:number[]){
  const offset=a[0],diff=a.map(v=>v-offset)
  const d=diff.reduce((s,v)=>s+v,0)/a.length
  const deviations=diff.map(v=>v-d)
  const ss=deviations.reduce((s,v)=>s+v*v,0)
  return {offset,d,mean:offset+d,deviations,ss}
}

/** Descriptive analysis only. OLS minimizes vertical errors in the selected
 * rows. Holdouts never contribute to the fit, even if out of range. */
export function analyze(r:VisibleTable,choice:Selection){
  const {x,y,mask}=readSelection(r,choice)
  const points=r.rows.flatMap((p,i)=>{
    const a=p[x],b=p[y]
    return mask[i]==='1'&&a!==null&&b!==null?[[a,b]]:[]
  })
  const n=points.length
  if(!n)return undefined
  const X=centered(points.map(p=>p[0])),Y=centered(points.map(p=>p[1]))
  const summary={n,mean:Y.mean,sd:n>1?Math.sqrt(Y.ss/(n-1)):undefined}
  if(!X.ss)return {...summary,fit:undefined}
  const xy=X.deviations.reduce((s,v,i)=>s+v*Y.deviations[i],0)
  const slope=xy/X.ss
  const intercept=(Y.offset-slope*X.offset)+(Y.d-slope*X.d)
  const r2=Y.ss?Math.min(1,xy**2/(X.ss*Y.ss)):undefined
  const lo=Math.min(...points.map(p=>p[0])),hi=Math.max(...points.map(p=>p[0]))
  const values=r.rows.map((p,i)=>{
    const a=p[x],b=p[y]
    if(a===null)return {used:false,predicted:null,residual:null,outside:false}
    const delta=slope*((a-X.offset)-X.d)
    return {
      used:mask[i]==='1',predicted:Y.offset+(Y.d+delta),
      residual:b===null?null:(b-Y.offset)-Y.d-delta,
      outside:a<lo||a>hi
    }
  })
  return {...summary,fit:{slope,intercept,r2,values}}
}
