import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {Captions,Camera,Clapperboard} from 'lucide-react'
import {Canvas,useSize} from '../ui/base'
import {FullScreen,TransportButtons,type Transport} from '../ui/controls'
import {usePrefs} from '../core/vault'
import {digits,readable} from '../core/route'
import {lens,type Setup} from '../core/take'
import {nightFrame} from '../rail/night'
import {drawCamera} from '../rigs/camera'
import {firstExposure} from './firstExposure'
import {centerPose} from './railPose'
import type {createRailStudio} from '../studio/rail'

type Studio=ReturnType<typeof createRailStudio>
export function Roof({x,edge=false,label='Viewfinder'}:{x:number,edge?:boolean,label?:string}){
  const delta=lens(edge,x).sag
  return <Canvas label={label+'. At '+digits(x,2)+' m the nearby roof appears '+digits(delta,3)+' mm above the registration line at the target plane.'}
    draw={(c,w,h)=>nightFrame(c,w,h,delta,x,10,false,true)}/>
}
interface CameraView {
  x:number
  edge:boolean
  flip:boolean
  mag:number
  ghost:boolean
  init:boolean
}
function describe({init,x,edge,mag}:CameraView){
  return init?'Side view of the carriage and two supports.':'Camera '+readable(x*1000,1)+' mm from the left support. Sag '+digits(lens(edge,x).sag,3)+' mm. '+(mag===1?'True scale.':'Deflection enlarged '+mag+' times.')
}
function Backup(view:CameraView){
  const {x,edge,flip,ghost,mag,init}=view
  const text=describe(view)
  return <div className="drawing-backup surface"><Canvas label={text} draw={(ctx,w,h)=>drawCamera(ctx,w,h,{position:x,edge,flip,ghost,magnification:mag,dots:false,loupe:false})}/><span className="backup-caption">{init?'Drawing mode':text}</span></div>
}
function StudioCamera(view:CameraView&{playing:boolean,hidden:boolean}){
  const [prefs]=usePrefs()
  const [el,size]=useSize<HTMLDivElement>()
  const {x,edge,flip,mag,ghost,playing,hidden}=view
  const [loaded,show]=useState('')
  const [broken,fail]=useState('')
  const matched=!playing&&!view.init&&firstExposure(size.width,size.height,x,edge,flip,mag,ghost)
  const measured=!!size.width&&!!size.height
  const diagram=prefs.detail==='diagram'
  return <div ref={el} className="camera-frame" aria-hidden={hidden} style={{visibility:hidden?'hidden':'visible'}}>
    {measured&&!hidden&&(diagram?<Backup {...view}/>:matched&&broken===matched.src?
      <><Backup {...view}/><button type="button" className="retry-center" onClick={event=>{
        event.currentTarget.closest('.cinema')?.querySelector<HTMLButtonElement>('.cinema-head button')?.focus({preventScroll:true})
        fail('')
      }}>Retry film frame</button></>:matched?
      <>
        <img key={matched.src} className="center-shot" src={matched.src} fetchPriority="high" alt={describe(view)}
          width={matched.width} height={matched.height} onLoad={()=>show(matched.src)} onError={()=>fail(matched.src)}/>
        {loaded===matched.src?<span className="dial-pin" style={{left:(100*matched.cut[0])+'%',top:(100*matched.cut[1])+'%'}}><span>{digits(lens(edge,x).sag)} mm</span></span>:
          <span className="studio-load" role="status">Setting the camera…</span>}
      </>:<LiveCamera {...view}/>)}
  </div>
}
function LiveCamera({x,edge,flip,mag,ghost,init}:CameraView){
  const [prefs]=usePrefs()
  const [canvas,size]=useSize<HTMLCanvasElement>()
  const model=useRef<Studio|null>(null)
  const [ready,stamp]=useState(0)
  const [error,setError]=useState(false)
  const pin=useRef<HTMLSpanElement>(null)
  const low=prefs.detail==='light'
  const fallback=prefs.detail==='diagram'||error
  useEffect(()=>{
    const el=canvas.current
    if(!el||fallback)return
    let live=true
    const fail=()=>{if(live)setError(true)}
    el.addEventListener('webglcontextlost',fail)
    import('../studio/rail').then(({createRailStudio})=>{
      if(live){
        model.current=createRailStudio(el,{preserve:true,quality:low?'light':'normal'})
        stamp(n=>n+1)
      }
    }).catch(fail)
    return ()=>{live=false;el.removeEventListener('webglcontextlost',fail);model.current?.dispose();model.current=null}
  },[fallback,canvas,low])
  useLayoutEffect(()=>{
    const el=canvas.current,studio=model.current
    const {width:w,height:h}=size
    if(!studio||!el||!w||!h)return
    const d=Math.min(low?1:1.7,Math.max(1,devicePixelRatio),2160/w)
    if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}
    try{
      const p=studio.render(centerPose(x,edge,flip,mag,ghost))
      if(pin.current){
        pin.current.style.left=(p.cut[0]*100)+'%'
        pin.current.style.top=(p.cut[1]*100)+'%'
      }
    }catch{setError(true)}
  },[x,edge,mag,flip,ghost,canvas,size,ready])
  const text=describe({x,edge,flip,mag,ghost,init})
  if(fallback)return <Backup {...{x,edge,flip,mag,ghost,init}}/>
  return <>
    <canvas ref={canvas} className="screen" role="img" aria-label={text}/>
    {!ready&&<span className="studio-load" role="status">Setting the camera…</span>}
    {ready>0&&!init&&<span ref={pin} className={'dial-pin'+(x>.68?' to-left':'')}><span>{digits(lens(edge,x).sag)} mm</span></span>}
  </>
}
export function Studio({s,playback,compare}:{s:Setup,playback:Transport,compare:boolean}){
  const [prefs,save]=usePrefs()
  const [inside,select]=useState(false)
  const box=useRef<HTMLDivElement>(null)
  const x=playback.t,initial=s.stage===1
  const shot=inside||initial
  const delta=lens(s.edge,x).sag
  const note=x<.09||x>.91?'The carriage is close to a support.':s.edge?'The two guide marks stay close together.':'Follow the top of the roof against the fixed guide.'
  return <div className="cinema" ref={box}>
    {!initial&&<StudioCamera x={x} edge={s.edge} mag={s.mag} flip={s.flip} ghost={compare} init={initial} hidden={shot} playing={playback.playing}/>}
    {shot&&<Roof x={x} edge={s.edge}/>}
    <div className="cinema-head">
      <span>{shot?'100 mm field · target 300 mm away':s.mag===1?'True scale':'Deflection ×'+s.mag}</span>
      {!initial&&<button aria-pressed={inside} onClick={()=>select(v=>!v)}>{inside?<Clapperboard size={17}/>:<Camera size={17}/>}{inside?'Side view':'Through the lens'}</button>}
    </div>
    {prefs.captions&&playback.playing&&<div className="caption-frame"><span>{note}</span></div>}
    {shot&&!initial&&<div className="shot-reading">{digits(delta)} mm</div>}
    <TransportButtons playback={playback} seconds={12} label="Camera travel">
      <button className="icon" aria-label="Captions" aria-pressed={prefs.captions} onClick={()=>save({captions:!prefs.captions})}><Captions size={24}/></button>
      <FullScreen box={box}/>
    </TransportButtons>
  </div>
}
