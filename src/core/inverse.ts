import type {Control,Rig,Values} from '../rigs/types'

export type Trial={x:number,y:number,warning?:string}
export type Domain=Pick<Control,'min'|'max'|'step'|'integer'>
export type SearchResult={
  matches:Trial[]
  nearest?:Trial
  low?:Trial
  high?:Trial
  all:boolean
  plateau:boolean
  sampled:number
  evaluated:number
  rejected:number
  limited:boolean
  tolerance:number
}
export const targetTolerance=(target:number)=>Math.max(1,Math.abs(target))*1e-7

/** A run is a forward check using the same normalization and time as the
 * machine. Some readings disappear when a model changes regime. Do not
 * interpolate across a missing reading or replace it with zero. */
export function probeFor(rig:Rig,fixed:Values,t:number,input:string,metric:string){
  const c=rig.controls.find(c=>c.key===input&&!c.options)
  if(!c||!Number.isFinite(t)||t<0||t>1)throw RangeError('Choose a numeric control and a position in the run.')
  const point=(x:number):Trial|undefined=>{
    if(!Number.isFinite(x)||x<c.min||x>c.max||(c.integer&&!Number.isInteger(x)))return
    try{
      const values=rig.normalize({...fixed,[input]:x})
      if(values[input]!==x)return
      const run=rig.solve(values,t)
      const y=run.metrics.find(v=>v.key===metric)?.value
      if(y===undefined||!Number.isFinite(y))return
      return run.warning?{x,y,warning:run.warning}:{x,y}
    }catch{return}
  }
  return {control:c,point}
}

/** Bounded one-dimensional search. Each reported match is evaluated, never
 * inferred from a sign change or a line through two sampled points. The
 * search is intentionally conservative near a jump or an excluded region.
 * Counts are of sampled values, never claims of uniqueness. */
export async function seek(domain:Domain,point:(x:number)=>Trial|undefined,target:number,signal?:AbortSignal):Promise<SearchResult>{
  const {min,max,integer,step}=domain
  if(![min,max,step,target].every(Number.isFinite)||!(max>min)||!(step>0)||
    (integer&&(!Number.isSafeInteger(min)||!Number.isSafeInteger(max)||max-min>1000)))
    throw RangeError('Use a finite target and the limits of one control.')
  const width=max-min
  const tol=targetTolerance(target)
  const grid=width/step
  if(!Number.isFinite(width))throw RangeError('Use a finite input range.')
  const n=integer?width:grid>=1&&grid<=256&&Math.abs(grid-Math.round(grid))<1e-8?
    Math.max(1,Math.ceil(96/grid))*Math.round(grid):128
  const stats:SearchResult={matches:[],all:false,plateau:false,sampled:n+1,evaluated:0,rejected:0,limited:false,tolerance:tol}
  const residual=(r:Trial)=>Math.abs(r.y-target)
  const hit=(r:Trial)=>residual(r)<=tol
  const crosses=(a:Trial,b:Trial)=>(a.y<target)!==(b.y<target)
  const seen=new Map<number,Trial|undefined>()
  let start=performance.now()
  async function sample(x:number){
    if(signal?.aborted)throw new DOMException('Canceled','AbortError')
    if(seen.has(x))return seen.get(x)
    if(stats.evaluated>=1800){stats.limited=true;return}
    if(signal&&performance.now()-start>9){
      await new Promise<void>(ok=>setTimeout(ok,0))
      if(signal.aborted)throw new DOMException('Canceled','AbortError')
      start=performance.now()
    }
    const reading=point(x)
    const r=reading&&reading.x===x&&Number.isFinite(reading.y)?reading:undefined
    seen.set(x,r)
    stats.evaluated++
    if(!r){stats.rejected++;return}
    if(!stats.low||r.y<stats.low.y)stats.low=r
    if(!stats.high||r.y>stats.high.y)stats.high=r
    if(!stats.nearest||residual(r)<residual(stats.nearest))stats.nearest=r
    return r
  }
  const add=(r:Trial|undefined)=>{
    if(!r||!hit(r))return
    const i=stats.matches.findIndex(q=>Math.abs(q.x-r.x)<=width*1e-8)
    if(i<0)stats.matches.push(r)
    else if(residual(r)<residual(stats.matches[i]))stats.matches[i]=r
  }
  async function refine(a:Trial,b:Trial){
    // Refine beyond display precision to keep an applied result stable
    // when switching units. A discontinuity can also bracket a target.
    let lo=a,hi=b,best=residual(a)<residual(b)?a:b
    for(let k=0;k<52;k++){
      const x=lo.x+(hi.x-lo.x)/2
      if(x===lo.x||x===hi.x)break
      const mid=await sample(x)
      if(!mid)break
      if(residual(mid)<residual(best))best=mid
      if(residual(best)<=tol*1e-5)break
      if(crosses(lo,mid))hi=mid
      else lo=mid
    }
    add(best)
  }
  const scan:(Trial|undefined)[]=[]
  for(let i=0;i<=n;i++)scan.push(await sample(i===n?max:min+(integer?i:width*i/n)))
  stats.all=scan.every(r=>r&&hit(r))
  for(let i=0;i<=n;i++){
    const a=scan[i]
    if(!a)continue
    const prev=scan[i-1],b=scan[i+1]
    if(hit(a)){
      if(!integer&&prev&&hit(prev)&&b&&hit(b)){stats.plateau=true;continue}
      add(a)
      continue
    }
    if(integer||!b||hit(b))continue
    if(crosses(a,b)){await refine(a,b);continue}
    // Look for a tangent or two crossings hidden inside the same grid
    // interval. Minimize the oriented distance, which can go negative.
    if(!prev||hit(prev)||crosses(prev,a)||residual(a)>=residual(prev)||residual(a)>residual(b))continue
    const direction=a.y>target?1:-1
    const distance=(r:Trial)=>direction*(r.y-target)
    let lo=prev.x,hi=b.x,best=a
    for(let k=0;k<44;k++){
      const left=await sample(lo+(hi-lo)/3),right=await sample(hi-(hi-lo)/3)
      if(!left||!right)break
      if(distance(left)<distance(best))best=left
      if(distance(right)<distance(best))best=right
      if(distance(left)<=distance(right))hi=right.x
      else lo=left.x
    }
    if(!hit(best)&&crosses(prev,best)){
      await refine(prev,best)
      await refine(best,b)
      continue
    }
    add(best)
  }
  if(!stats.matches.length)add(stats.nearest)
  stats.matches.sort((a,b)=>a.x-b.x)
  return stats
}
