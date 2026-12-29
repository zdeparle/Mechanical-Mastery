import {useState,useEffect,useRef,useLayoutEffect} from 'react'
import {Pause,Play,RotateCcw,Maximize,Minimize} from 'lucide-react'
import {useReduced,vault} from '../core/vault'
import type {ReactNode,RefObject} from 'react'

export function Select<T extends string|number>({label,options,value,set}:{label:string,options:readonly (readonly [T,string])[],value:T,set:(value:T)=>void}){
  return <div aria-label={label} role="group" className="segmented">{options.map(([item,text])=><button key={String(item)} type="button" aria-pressed={value===item} onClick={()=>set(item)}>{text}</button>)}</div>
}
export const ConfidenceSelect=({value,set}:{value:''|'guess'|'maybe'|'sure',set:(v:''|'guess'|'maybe'|'sure')=>void})=>
  <div className="row"><small>Confidence</small><Select label="How sure are you?" options={[[ 'guess','Guessing' ],['maybe','Fairly sure'],['sure','Certain']]} value={value} set={v=>set(value===v?'':v)}/></div>
export function useTransport(value:number,seconds:number,onStop:(value:number)=>void,recordKey?:string){
  const [t,set]=useState(value)
  const [playing,toggle]=useState(false)
  const [rate,speed]=useState(1)
  const live=useRef(t),save=useRef(onStop)
  live.current=t;save.current=onStop
  const reduced=useReduced()
  // A moving bench writes once when it stops. Keep the writer bound to
  // the starting record so a late close cannot overwrite a new device's
  // edit, a cleared workspace, or the next signed-in learner's settings.
  const pending=useRef<((value:number)=>void)|null>(null)
  const stop=(at:number,leaving=false)=>{
    const write=pending.current
    pending.current=null
    if(write)write(at)
    else if(!leaving)save.current(at)
  }
  const pause=()=>{toggle(false);stop(live.current)}
  useLayoutEffect(()=>{
    if(!recordKey)return
    const leave=()=>{
      if(!pending.current)return
      toggle(false)
      stop(live.current,true)
    }
    // Navigation runs before route subscribers render the new page.
    // A dialog can also close without navigation.
    window.addEventListener('popstate',leave,true)
    window.addEventListener('pagehide',leave)
    return ()=>{
      window.removeEventListener('popstate',leave,true)
      window.removeEventListener('pagehide',leave)
      stop(live.current,true)
    }
  },[recordKey])
  const seek=(v:number,persist=true)=>{
    const at=Math.min(1,Math.max(0,v));set(at);live.current=at
    if(persist){toggle(false);stop(at)}
  }
  useLayoutEffect(()=>{if(!playing){set(value);live.current=value}},[value,playing])
  useEffect(()=>{
    if(!playing)return
    let token=0,last=performance.now(),prev=last
    const advance=(now:number)=>{
      if(now-prev<(reduced?210:30)){token=requestAnimationFrame(advance);return}
      const next=live.current+Math.min(.35,(now-last)/1000)*rate/seconds
      prev=last=now
      if(next>=1||next<=0){seek(next);return}
      seek(next,false);token=requestAnimationFrame(advance)
    }
    const stop=()=>{if(document.hidden)pause()}
    document.addEventListener('visibilitychange',stop)
    token=requestAnimationFrame(advance)
    return ()=>{cancelAnimationFrame(token);document.removeEventListener('visibilitychange',stop)}
  },[playing,rate,seconds,reduced])
  const play=(restart=false)=>{
    if(recordKey){
      const current=vault.currentWriter(recordKey)
      pending.current=at=>{if(current())onStop(at)}
    }
    if(restart||rate>0&&live.current>=.9999||rate<0&&live.current<=.0001)seek(rate<0?1:0,false)
    toggle(true)
  }
  return {t,playing,rate,speed,seek,pause,play,reduced,toggle:()=>playing?pause():play()}
}
export type Transport=ReturnType<typeof useTransport>
export const stamp=(seconds:number)=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')
export function TransportButtons({playback,seconds,children,label='Playback'}:{playback:Transport,seconds:number,label?:string,children?:ReactNode}){
  const {t,toggle,playing,seek}=playback
  return <div className="transport" role="group" aria-label={label}>
    <button className="icon" aria-label={playing?'Pause':t>=1?'Replay':'Play'} onClick={toggle}>{playing?<Pause fill="currentColor"/>:t>=1?<RotateCcw/>:<Play fill="currentColor"/>}</button>
    <span className="read-time">{stamp(t*seconds)} / {stamp(seconds)}</span>
    <input aria-label={label+' position'} aria-valuetext={stamp(t*seconds)+' of '+stamp(seconds)} type="range" min="0" max="1" step=".001" value={t} onChange={e=>seek(e.currentTarget.valueAsNumber)}/>{children}
  </div>
}
export function FullScreen({box}:{box:RefObject<HTMLElement|null>}){
  const [full,set]=useState(false)
  useEffect(()=>{
    const update=()=>set(!!document.fullscreenElement)
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'&&full)unset()}
    document.addEventListener('fullscreenchange',update);window.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('fullscreenchange',update);window.removeEventListener('keydown',escape)}
  })
  function unset(){box.current?.classList.remove('focus-frame');set(false)}
  async function start(){
    const el=box.current
    if(!el)return
    if(document.fullscreenElement){await document.exitFullscreen();return}
    if(full){unset();return}
    try{await el.requestFullscreen()}catch{el.classList.add('focus-frame');set(true)}
  }
  return <button className="icon" aria-label={full?'Exit full screen':'Full screen'} onClick={start}>{full?<Minimize/>:<Maximize/>}</button>
}
export function useAsync<T>(key:string,read:()=>Promise<T>){
  const [state,save]=useState<{key:string,value?:T,error?:string}>({key:''})
  const [token,retry]=useState(0)
  useEffect(()=>{
    let active=true
    save({key})
    read().then(value=>{if(active)save({key,value})}).catch((error:unknown)=>{
      if(active)save({key,error:error instanceof Error?error.message:'Could not load the page.'})
    })
    return()=>{active=false}
  },[key,token])
  return {...(state.key===key?state:{}),retry:()=>retry(n=>n+1)}
}
