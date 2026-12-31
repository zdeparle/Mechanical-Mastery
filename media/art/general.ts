import type { Metric, Plot, Point, Rig, Values } from '../../src/rigs/types'
import type { Episode, Shot, Timeline } from '../storyboard'
import type { DrawFrame } from './canvas'
import {
  type Pen, colors as C, W, H, field, header, mix, smooth, phase, sat,
  box, shape, path, dot, label, opacity, withState, viewport, value
} from './pen'

const tones = [C.warm,C.teal,C.violet,C.gold,C.ink,C.grey]
const dashes = [[],[14,8],[4,8],[18,5,4,5]]
const u = (name:string,unit:string)=>unit?name+'  /  '+unit:name
const fmt = (m:Metric)=>value(m.value,m.digits)+(m.unit?' '+m.unit:'')

export function result(rig:Rig, values:Values, key:string,t=1):Metric {
  const metric=rig.solve(values,t).metrics.find(m=>m.key===key)
  if(!metric)throw Error('No '+key+' in '+rig.id)
  return metric
}

/** Check the specific numbers used in the film against the same public input boundary. */
export function checkClaims(episode:Episode,rig:Rig){
  if(!episode.checks?.length)throw Error('Add a numerical witness for '+episode.id)
  for (const row of episode.checks??[]){
    for(const [key,target] of Object.entries(row.expect)){
      const got=result(rig,row.set,key,row.t).value
      const tolerance=row.tolerance??Math.min(.001,Math.max(1e-8,Math.abs(target)*.001))
      if(!Number.isFinite(got)||!Number.isFinite(target)||!(tolerance>=0&&Number.isFinite(tolerance))||
        Math.abs(got-target)>tolerance){
        throw Error(episode.id+' '+key+' expected '+target+', rig returned '+got)
      }
    }
  }
  for(const scene of episode.scenes){
    for(const s of scene.shots){
      for(const v of [s.set,s.alternate].filter(Boolean) as Values[]){
        for(const key in v)if(!(key in rig.defaults))throw Error(episode.id+' has no control '+key)
        rig.solve(v)
      }
      if(s.cut.type==='detail'&&!episode.illustrations?.[s.cut.name])throw Error('Missing illustration '+s.cut.name)
    }
    if(scene.decision&&episode.id!=='06-03'){
      const a=rig.normalize(scene.decision.preset)
      const b=rig.normalize(scene.shots.at(-1)?.set??{})
      for(const k of Object.keys(a)){
        if(a[k]!==b[k])throw Error(episode.id+' checkpoint does not preserve '+k)
      }
      // These two section views draw the live rail without its already solved
      // shear and moment plots. Keep the regular view and input checks intact.
      const camera=scene.decision.camera
      const live=scene.shots.some(({cut,set})=>{
        if(cut.type===camera)return true
        if(episode.id!=='06-01'||cut.type!=='detail')return false
        const masked=camera==='machine'&&cut.name==='cutBeforeWheel'&&scene===episode.scenes[0]||
          camera==='diagram'&&cut.name==='leftOfWheel'&&scene!==episode.scenes[0]
        if(!masked)return false
        const actual=rig.normalize(set??{})
        return Object.keys(a).every(k=>actual[k]===a[k])
      })
      if(!live)throw Error('A checkpoint must stop on a live rig')
    }
  }
}

/** Name the physical measurement on screen even when the lab's narrow
 * instrument panel uses a shorter label. Keep the solver's units. */
function quantity(m:Metric){
  const names:Record<string,string>={
    'Source':'Source temperature','Net outward':'Net heat flow out',
    'Cooler A':'Flow through cooler A','Flow A':'Flow through hose A',
    'Each rafter':'Force in each rafter','Tie':'Force in the tie',
    'Pin A':'Vertical reaction at A','Horizontal sum':'Net horizontal force',
    'Centroidal I':'Second moment about the centroidal axis',
    'Peak absorption':'Peak power absorbed','Peak magnitude':'Peak force',
    'Angular lag':'Angle of twist'
  }
  return names[m.label]??m.label
}

/** A thin lower edge leaves room for the selected caption track on wide and narrow screens. */
function fullRig(c:Pen,rig:Rig,values:Values,t:number,view:'machine'|'diagram',tag?:string){
  field(c)
  rig.draw(c,W,tag?565:624,values,t,{view})
  box(c,0,624,W,96,C.paper)
  if(tag){
    box(c,40,565,1200,57,C.paper,5)
    label(c,tag,640,593,30,C.ink,'center','mono',1120)
  }
}

function split(c:Pen,rig:Rig,shot:Shot,p:number){
  if(shot.cut.type!=='compare')throw Error('Comparison expected')
  const cut=shot.cut
  field(c)
  const a=shot.set??{},b=shot.alternate??{}
  const m0=result(rig,a,cut.metric),m1=result(rig,b,cut.metric)
  const baseValue=m0.label===m1.label?quantity(m0):'Compare the readings'
  header(c,rig.title,baseValue)
  const t=phase(p,.02,.76)
  for (let i=0; i<2; i++){
    const x=54+i*601, w=571, v=i?b:a
    label(c,i?cut.b:cut.a,x,190,34,i?C.warm:C.grey,'left','mono',w)
    viewport(c,x,238,w,w*9/16,()=>{
      rig.draw(c,w,w*9/16,v,t,{view:cut.view??'machine'})
    },12)
    path(c,[[x,560],[x+w,560]],C.rule,2)
    const m=result(rig,v,cut.metric,t)
    label(c,fmt(m),x,595,46,i?C.warm:C.ink,'left','mono',w)
  }
}

function extents(points:Point[],includeZero:boolean){
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  if(includeZero)ys.push(0)
  if(!xs.length||!xs.concat(ys).every(Number.isFinite))throw Error('Empty or non-finite plot')
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
  if(x0===x1){ x0-=1;x1+=1 }
  if(y0===y1){ y0-=1;y1+=1 }
  return {x0,x1,y0,y1}
}

function progressive(points:Point[],t:number){
  const last=points.length-1
  if(last<=0)return points
  const index=last*sat(t),i=Math.floor(index),u=index-i
  const out=points.slice(0,i+1)
  if(i<last)out.push([mix(points[i][0],points[i+1][0],u),mix(points[i][1],points[i+1][1],u)])
  return out
}

/** Respect nonmonotonic p–V loops, vertical shear jumps and signed ordinates.
 * The tracer follows sample order. It is not a second time axis. */
export function graph(c:Pen,plot:Plot,p:number,area=false,subject='Measured relationship'){
  field(c)
  const {series,xLabel,xUnit,yLabel,yUnit}=plot
  if(series.length>4)throw Error('Pick at most four traces for phone legibility')
  const {x0,x1,y0,y1}=extents(series.flatMap(s=>s.points),area)
  const l=144,r=875,top=226,bottom=514
  const X=(v:number)=>mix(l,r,(v-x0)/(x1-x0))
  const Y=(v:number)=>mix(bottom,top,(v-y0)/(y1-y0))
  const xy=([x,y]:Point):Point=>[X(x),Y(y)]
  const readout=(n:number,span:number)=>value(n,Math.min(5,Math.max(1,Math.ceil(-Math.log10(span))+2)))
  header(c,subject,plot.title)
  label(c,u(yLabel,yUnit),l,174,27,C.grey,'left','mono',r-l)
  label(c,u(xLabel,xUnit),(l+r)/2,598,28,C.grey,'center','mono',r-l)
  for(let n=0;n<=4;n++){
    const x=mix(x0,x1,n/4), y=mix(y0,y1,n/4)
    path(c,[[X(x),top],[X(x),bottom]],C.rule,1.5)
    path(c,[[l,Y(y)],[r,Y(y)]],C.rule,1.5)
    if(n%2===0) {
      label(c,readout(y,y1-y0),l-17,Y(y),25,C.grey,'right','mono',115)
      label(c,readout(x,x1-x0),X(x),bottom+35,25,C.grey,'center','mono',148)
    }
  }
  path(c,[[l,top],[l,bottom],[r,bottom]],C.grey,2)
  if(y0<0&&y1>0)path(c,[[l,Y(0)],[r,Y(0)]],C.rule,2)
  if(x0<0&&x1>0)path(c,[[X(0),top],[X(0),bottom]],C.rule,2)
  for(const [i,s] of series.entries()){
    const color=tones[i],d=dashes[i]
    const coords=s.points.map(xy)
    const traced=progressive(s.points,p)
    const partial=traced.map(xy)
    opacity(c,.36,()=>path(c,coords,color,2,d))
    if(area&&partial.length>1)opacity(c,.16,()=>shape(c,[[partial[0][0],Y(0)],...partial,[partial.at(-1)![0],Y(0)]],color))
    path(c,partial,color,4.5,d)
    const [x,y]=partial.at(-1)!
    dot(c,x,y,10,C.paper);dot(c,x,y,7,color)
    const ty=230+i*93
    path(c,[[927,ty],[964,ty]],color,4,d)
    label(c,s.label,980,ty,25,C.ink,'left','text',257)
    label(c,readout(traced.at(-1)![1],y1-y0)+(yUnit?' '+yUnit:''),927,ty+46,33,color,'left','mono',306)
  }
}

function changing(c:Pen,rig:Rig,shot:Shot,p:number) {
  if(shot.cut.type!=='sweep')throw Error('Sweep expected')
  const {control,metric,start,end}=shot.cut
  const entry=rig.controls.find(a=>a.key===control)
  if(!entry||entry.options)throw Error('Numeric control required for '+control)
  const lo=start??entry.min,hi=end??entry.max
  const amount=mix(lo,hi,smooth(p,.04,.88))
  const v={...shot.set,[control]:amount}
  const m=result(rig,v,metric)
  const entryValue=value(amount,entry.step<.01?4:2)
  field(c)
  header(c,rig.title,quantity(m))
  viewport(c,46,176,732,412,()=>rig.draw(c,732,412,v,1,{view:'machine'}),13)
  const x=813
  label(c,entry.label,x,239,30,C.grey,'left','text',403)
  label(c,entryValue+(entry.unit?' '+entry.unit:''),x,301,41,C.ink,'left','mono',403)
  path(c,[[x,367],[1200,367]],C.rule,7)
  const slider=mix(x,1200,(amount-entry.min)/(entry.max-entry.min))
  path(c,[[x,367],[slider,367]],C.action,7)
  dot(c,slider,367,11,C.action)
  label(c,m.label,x,455,30,C.grey,'left','text',416)
  label(c,fmt(m),x,517,46,C.warm,'left','mono',403)
}

export function compose(e:Episode,timeline:Timeline,rig:Rig):{draw:DrawFrame} {
  checkClaims(e,rig)
  const edit=e.scenes.flatMap((scene,i)=>scene.shots.map((s,j)=>{
    const info=timeline.scenes[i]
    const start=s.line?info.cues[s.line].start:info.time
    const end=info.cues[scene.shots[j+1]?.line]?.start??info.end
    return {s,start,end}
  }))
  const draw:DrawFrame=(c,t)=>{
    const {s,start,end}=edit.findLast(a=>a.start<=t)??edit[0]
    const p=phase(t,start,end)
    const v=rig.normalize(s.set??{})
    const cut=s.cut
    switch(cut.type){
      case 'machine':
      case 'diagram':{
        const fraction=mix(cut.start??0,cut.end??1,phase(p,.015,.88))
        fullRig(c,rig,v,sat(fraction),cut.type,cut.label)
        break
      }
      case 'compare':split(c,rig,s,p);break
      case 'trace':{
        const plot=rig.solve(v).plots[cut.plot]
        if(!plot)throw Error('Missing plot in '+e.id)
        const series=cut.series?.map(i=>plot.series[i])??plot.series
        graph(c,{...plot,series},phase(p,.03,.83),cut.area,rig.title);break
      }
      case 'sweep':changing(c,rig,s,p);break
      case 'detail':withState(c,()=>e.illustrations![cut.name](c,p,rig,v));break
      default:throw Error('Unexpected camera in '+e.id)
    }
  }
  return {draw}
}
