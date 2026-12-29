import type {Control,Rig,Values} from '../rigs/types'

export type Trial={x:number,y:number,warning?:string}
export type Domain=Pick<Control,'min'|'max'|'step'|'integer'>
export type SearchResult={
  matches:Trial[]
  nearest?:Trial
  below?:Trial
  above?:Trial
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
export async function seek(domain:Domain,point:(x:number)=>Trial|undefined,target:number,signal?:AbortSignal,initial?:number):Promise<SearchResult>{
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
  // Agreement at the search tolerance need not locate an extremum.
  // Keep the sign of a small residual until only roundoff remains.
  const exact=(r:Trial)=>residual(r)<=32*Number.EPSILON*Math.max(1,Math.abs(target))
  const crosses=(a:Trial,b:Trial)=>!exact(a)&&!exact(b)&&(a.y<target)!==(b.y<target)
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
    if(r.y<target&&(!stats.below||r.y>stats.below.y))stats.below=r
    if(r.y>target&&(!stats.above||r.y<stats.above.y))stats.above=r
    return r
  }
  const add=(r:Trial|undefined)=>{
    if(!r||!hit(r))return
    const i=stats.matches.findIndex(q=>Math.abs(q.x-r.x)<=width*1e-8)
    if(i<0)stats.matches.push(r)
    else{
      // A tangent at a stop can round to the same reading just inside it.
      // Within machine precision prefer the actual stop.
      const old=stats.matches[i]
      if(exact(r)&&exact(old)&&(r.x===min||r.x===max||old.x===min||old.x===max)){
        if(r.x===min||r.x===max)stats.matches[i]=r
      }else if(residual(r)<residual(old))stats.matches[i]=r
    }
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
      if(best.y===target)break
      if((lo.y<target)!==(mid.y<target))hi=mid
      else lo=mid
    }
    add(best)
  }
  // Include the current calculation. A hand-entered value may be
  // off the slider grid, or in a narrow interval of available readings.
  const gridX=Array.from({length:n+1},(_,i)=>i===n?max:min+(integer?i:width*(i/n)))
  if(!integer&&initial!==undefined&&initial>min&&initial<max&&!gridX.includes(initial)){
    gridX.push(initial)
    gridX.sort((a,b)=>a-b)
  }
  stats.sampled=gridX.length
  const scan:(Trial|undefined)[]=[]
  for(const x of gridX)scan.push(await sample(x))
  // Missing endpoint data need not exclude a whole sampling interval.
  // Approach a boundary from the available side, retaining a break at
  // the missing sample. For example, Darcy f is absent at zero flow.
  if(!integer)for(let i=gridX.length-1;i>0&&!stats.limited;i--){
    const left=scan[i-1],right=scan[i]
    if(Boolean(left)===Boolean(right))continue
    let known=left?gridX[i-1]:gridX[i],missing=left?gridX[i]:gridX[i-1]
    const edge:Trial[]=[]
    for(let k=0;k<24&&!stats.limited;k++){
      const mid=known+(missing-known)/2
      if(mid===known||mid===missing)break
      const q=await sample(mid)
      if(q){known=mid;edge.push(q)}
      else missing=mid
    }
    scan.splice(i,0,...(left?edge:edge.reverse()))
  }
  // Equal neighbors can straddle an extremum halfway between samples.
  // Check an isolated equal pair before treating it as a flat interval.
  if(!integer)for(let i=scan.length-1;i>0&&!stats.limited;i--){
    const a=scan[i-1],b=scan[i]
    if(!a||!b||a.y!==b.y||scan[i-2]?.y===a.y||scan[i+1]?.y===a.y)continue
    const mid=a.x+(b.x-a.x)/2
    if(mid>a.x&&mid<b.x)scan.splice(i,0,await sample(mid))
  }
  stats.all=scan.every(r=>r&&hit(r))
  if(stats.all&&!integer){
    stats.plateau=true
    add(scan[0]);add(scan.at(-1))
    return stats
  }
  for(let i=0;i<scan.length;i++){
    const a=scan[i]
    if(!a)continue
    if(integer){add(a);continue}
    const prev=scan[i-1],b=scan[i+1]
    if(hit(a)&&((prev&&prev.y===a.y)||(b&&b.y===a.y))){
      stats.plateau=true
      if(prev?.y!==a.y||b?.y!==a.y)add(a)
      continue
    }
    if(a.y===target||exact(a)&&(!prev||residual(a)<residual(prev))&&(!b||residual(a)<residual(b)))add(a)
    if(b&&crosses(a,b)){await refine(a,b);continue}
    if(prev&&crosses(prev,a))continue
    if((prev&&residual(a)>=residual(prev))||(b&&residual(a)>residual(b)))continue

    // A local extremum of the reading can hide a tangent or two roots.
    // The last interval still matters when its end is the closest sample.
    // Use the more distant side for orientation even if the end itself
    // hits the target. There may be a second root beside that end.
    const lower=prev??a,upper=b??a
    if((lower.y===a.y&&upper.y===a.y)||crosses(lower,upper))continue
    const outer=residual(lower)>residual(upper)?lower:upper
    const direction=outer.y>target?1:-1
    const distance=(r:Trial)=>direction*(r.y-target)
    let lo=lower.x,hi=upper.x,best=a
    for(let k=0;k<44;k++){
      const left=await sample(lo+(hi-lo)/3),right=await sample(hi-(hi-lo)/3)
      if(!left||!right)break
      if(distance(left)<distance(best))best=left
      if(distance(right)<distance(best))best=right
      if(distance(left)<=distance(right))hi=right.x
      else lo=left.x
    }
    const first=crosses(lower,best),second=crosses(best,upper)
    if(first)await refine(lower,best)
    if(second)await refine(best,upper)
    // A nonstationary end may be near the target without reaching it.
    // Keep that reading for the nearest fallback if no root is found.
    if(!first&&!second&&(best!==a||prev&&b))add(best)
  }
  if(!stats.matches.length)add(stats.nearest)
  stats.matches.sort((a,b)=>a.x-b.x)
  return stats
}
