import { add, blend, diff, ink, ivory, limit, mix, norm, paper, sample, turn, unit, type XY } from './rail-engrave'
import { spacing, type RoadPen } from './roadster-pen'

/** Offset strokes follow the measured distance along a tube. Flatten
 * each absolute quadratic and cubic at subpoint intervals, then store
 * a tangent and length scale. The same pen can cross a bend without
 * changes in stipple spacing or jumps in a reflected highlight. */
export function course(path:string){
  const tokens=path.match(/[A-Z]|-?(?:\d*\.)?\d+/g)??[]
  let i=0
  const read=():XY=>[Number(tokens[i++]),Number(tokens[i++])]
  if(tokens[i++]!=='M')throw Error('Expected an open centreline')
  let p=read()
  const q:XY[]=[p],s=[0]
  while(i<tokens.length){
    const cmd=tokens[i++]
    if(!['L','Q','C'].includes(cmd))throw Error('Unsupported profile segment '+cmd)
    const a=read(),u=cmd==='L'?a:read(),v=cmd==='C'?read():u
    const D=norm(diff(a,p))+norm(diff(u,a))+norm(diff(v,u))
    const n=Math.ceil(D*1.5)
    for(let j=1;j<=n;j++){
      const f=j/n
      const e=blend(p,a,f),g=blend(a,u,f)
      const result=cmd==='L'?e:cmd==='Q'?blend(e,g,f):blend(blend(e,g,f),blend(g,blend(u,v,f),f),f)
      s.push(s[s.length-1]+norm(diff(result,q[q.length-1])))
      q.push(result)
    }
    p=v
  }
  const D=s[s.length-1]
  const at=(d:number)=>{
    let l=0,h=q.length-1
    while(h-l>1){
      const k=(l+h)>>1
      if(s[k]<d)l=k
      else h=k
    }
    return blend(q[l],q[h],limit((d-s[l])/(s[h]-s[l])))
  }
  const point=(t:number,h=0)=>{
    const d=D*limit(t)
    if(h===0)return at(d)
    const dir=unit(diff(at(d+.86),at(d-.86)))
    return add(at(d),turn(dir),h)
  }
  const ribbon=(k:number,a=0,z=1)=>sample(Math.max(3,Math.ceil(D*(z-a)/1.27)),t=>point(mix(a,z,t),k))
  return {D,point,ribbon}
}

/** Baked-black tubular steel. Preserve the reflective edge twice,
 * first as a continuous hairline and again as a broken wider band. */
export function tubing(b:RoadPen,path:string,width:number,side=-1){
  const {D,point,ribbon}=course(path)
  const rand=spacing(Math.floor(D*945))
  const r=width*side
  b.stroke(path,width+1.81,ink)
  b.line(ribbon(.374*r),.67,paper)
  b.line(ribbon(.228*r,.025,.958),1.62,ivory)
  b.line(ribbon(-.321*r,.07,.998),.48,paper)
  for(let i=0;i<D-.5;i+=1.88){
    const u=i/D,burst=rand()
    if(rand()<.63)b.tip(point(u,.12*r),point((i+.5)/D,(.18+.13*burst)*r),.62,ink)
    if(rand()<.67)b.mark(point(u,.04*r),.17+.21*burst,paper)
  }
}
