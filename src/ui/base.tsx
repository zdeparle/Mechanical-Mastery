import {useEffect,useId,useLayoutEffect,useRef,useState} from 'react'
import type {CSSProperties,ReactNode} from 'react'
import {ArrowLeft,ArrowRight,Bookmark,Check,ChevronDown,Maximize2,Minimize2,NotebookPen,X} from 'lucide-react'
import {Link,current} from '../core/route'
import {useSaved,vault,uid} from '../core/vault'
export function Modal({title,children,close,wide=false}:{title:string,children:ReactNode,close:()=>void,wide?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  const titleId=useId()
  useLayoutEffect(()=>{
    const node=ref.current
    if(!node)return
    const prev=document.activeElement as HTMLElement|null
    const origin=current()
    node.showModal()
    node.querySelector<HTMLElement>('[data-initial-focus]')?.focus({preventScroll:true})
    const overflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{
      node.close()
      document.body.style.overflow=overflow
      if(current()===origin&&prev?.isConnected)prev.focus?.({preventScroll:true})
    }
  },[])
  return <dialog ref={ref} aria-labelledby={titleId} className={wide?'wide-modal':''} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.currentTarget===e.target)close()}}>
    <div className="dialog-body">
      <div className="row between dialog-head"><h2 id={titleId}>{title}</h2><button className="icon" aria-label="Close" onClick={close}><X/></button></div>
      {children}
    </div>
  </dialog>
}
export function Tag({children}:{children:ReactNode}){return <div className="eyebrow"><i/>{children}</div>}
export function Back({href='/learn',children='Course'}:{href?:string,children?:ReactNode}){
  return <Link className="back-link" href={href}><ArrowLeft size={19}/>{children}</Link>
}
export function Action({href,children}:{href:string,children:ReactNode}){
  return <Link href={href} className="primary">{children}<ArrowRight size={19}/></Link>
}
export function Fold({title,children,open,whenOpened}:{title:ReactNode,children:ReactNode,open?:boolean,whenOpened?:()=>void}){
  return <details className="fold" open={open} onToggle={e=>{if(e.currentTarget.open)whenOpened?.()}}><summary>{title}<ChevronDown size={17}/></summary>{children}</details>
}
export function Loader({label='Opening the page…'}:{label?:string}){return <div className="loading" role="status">{label}</div>}

export function useSize<T extends HTMLElement>(){
  const ref=useRef<T>(null)
  const [size,setSize]=useState({width:0,height:0})
  useLayoutEffect(()=>{
    const node=ref.current
    if(!node)return
    const measure=()=>setSize(old=>old.width===node.clientWidth&&old.height===node.clientHeight?old:{width:node.clientWidth,height:node.clientHeight})
    measure()
    const observer=new ResizeObserver(measure)
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  return [ref,size] as const
}

type CanvasDraw=(ctx:CanvasRenderingContext2D,w:number,h:number)=>void
export function Canvas({draw,label,className='',style,quality=2}:{draw:CanvasDraw,label:string,className?:string,style?:CSSProperties,quality?:number}){
  const [ref,{width,height}]=useSize<HTMLCanvasElement>()
  useLayoutEffect(()=>{
    const c=ref.current
    if(!c||!width||!height)return
    const scale=Math.min(quality,Math.max(1,devicePixelRatio))
    const w=Math.round(width*scale),h=Math.round(height*scale)
    if(c.width!==w||c.height!==h){c.width=w;c.height=h}
    const ctx=c.getContext('2d')
    if(!ctx)return
    ctx.setTransform(scale,0,0,scale,0,0)
    ctx.clearRect(0,0,width,height);ctx.save()
    try{draw(ctx,width,height)}finally{ctx.restore()}
  },[width,height,draw,quality,ref])
  return <canvas ref={ref} className={className} role="img" aria-label={label} style={style}/>
}

export function Slider({label,value,min,max,step=1,unit='',set,hideValue=false,compact=false,edit=false,disabled=false,format,entryText,workshop}:{label:string,value:number,min:number,max:number,step?:number,unit?:string,set:(v:number)=>void,hideValue?:boolean,compact?:boolean,edit?:boolean,disabled?:boolean,format?:(n:number)=>string,entryText?:(v:number)=>string,workshop?:{revision:number,integer?:boolean}}){
  const pct=(value-min)/(max-min)*100
  // Formatting an untouched control must never quantize the stored solution.
  const field=entryText?entryText(value):String(value)
  const output=format?format(value):(edit?field:Number(value.toFixed(5)))+' '+unit
  const id=useId()
  const [draft,change]=useState<string>()
  const [error,fail]=useState('')
  // A preset or reset replaces an unfinished manual entry, even when the
  // numerical setting underneath it already equals its default.
  useLayoutEffect(()=>{
    if(workshop){change(undefined);fail('')}
  },[workshop?.revision,value])
  const guidance='Enter '+(workshop?.integer?'a whole number':'a number')+' from '+min+' to '+max+(unit?' '+unit:'')+'.'
  const literal=draft?.trim().replace('−','-').replace(',','.')??''
  const parsed=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(literal)?Number(literal):NaN
  const valid=Number.isFinite(parsed)&&parsed>=min&&parsed<=max&&(!workshop?.integer||Number.isInteger(parsed))
  // Show the range while an edit is incomplete. Adding a new line on blur
  // would move the next control between pointer down and pointer up.
  const note=workshop&&draft!==undefined&&!valid?guidance+' The run still uses '+output.trim()+'.':''
  const commit=()=>{
    if(draft===undefined)return
    if(valid){set(parsed);fail('')}
    else if(note){fail(note);return}
    else fail('Enter '+min+' to '+max+' '+unit+'.')
    change(undefined)
  }
  // A continuous control can take an exact typed value between ticks.
  // Keep the native thumb at that value until the next slider adjustment.
  const tick=(value-min)/step
  const between=!!workshop&&Math.abs(tick-Math.round(tick))>1e-8
  const adjust=(position:number)=>{
    if(workshop)change(undefined)
    fail('')
    if(!between)return set(position)
    const nearest=min+Math.round((position-min)/step)*step
    set(Math.min(max,Math.max(min,Number(nearest.toPrecision(14)))))
  }
  return <div className={'slider'+(compact?' compact':'')+(workshop?' workshop-slider':'')}>
    <label htmlFor={id}>{label}</label>
    {!hideValue&&(edit?<span className={entryText||workshop&&field.length>7?'manual full-reading':'manual'}>
      <input type="text" inputMode={min<0?'text':workshop?.integer?'numeric':'decimal'} maxLength={64} aria-label={label+' value'} value={draft??field} disabled={disabled}
        aria-invalid={workshop&&error?true:undefined} aria-describedby={workshop?id+'-entry':undefined}
        onFocus={e=>e.target.select()} onChange={e=>{change(e.target.value);fail('')}} onBlur={commit}
        onKeyDown={e=>{
          if(e.nativeEvent.isComposing)return
          if(e.key==='Enter'){
            if(!workshop){e.currentTarget.blur();return}
            e.preventDefault()
            commit()
            if(note){
              const {top,bottom}=e.currentTarget.getBoundingClientRect()
              if(top<12||bottom>innerHeight-124)e.currentTarget.scrollIntoView({block:'center',inline:'nearest'})
            }
            e.currentTarget.select()
          }else if(workshop&&e.key==='Escape'&&draft!==undefined){
            e.preventDefault()
            e.stopPropagation()
            change(undefined)
            fail('')
          }
        }}/>
      {unit}
    </span>:<output htmlFor={id}>{output}</output>)}
    <input type="range" id={id} disabled={disabled} min={min} max={max} step={between?'any':step} value={value} aria-valuetext={output.trim()}
      style={{'--pct':pct+'%'} as CSSProperties} onChange={e=>adjust(e.target.valueAsNumber)}
      onKeyDown={between?e=>{
        if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
        // With step="any", some engines jump by 1% of the span. Visit
        // the adjacent marked setting instead, even on very fine scales.
        const up=e.key==='ArrowUp'||e.key==='ArrowRight'
        if(!up&&e.key!=='ArrowDown'&&e.key!=='ArrowLeft')return
        e.preventDefault()
        adjust(min+(up?Math.ceil(tick):Math.floor(tick))*step)
      }:undefined}/>
    {error||note?<small key={error?'invalid':'pending'} id={workshop?id+'-entry':undefined} role={error?'alert':undefined}>{error||note}</small>:
      workshop&&<span id={id+'-entry'} className="sr">{guidance} Enter applies the value. Escape cancels your edit.</span>}
  </div>
}

export type Note={id:string,text:string,route:string,title:string}
export function Journal({id,title}:{id:string,title:string}){
  const [show,toggle]=useState(false)
  const [note,setNote]=useSaved<Note>('note:'+id,{id,text:'',route:'',title})
  return <>
    <button className="icon" aria-label="Notes" title="Field notes" onClick={()=>toggle(true)}><NotebookPen size={21}/></button>
    {show&&<Modal title="Field notes" close={()=>toggle(false)}><label className="field">{title}
      <textarea rows={7} placeholder="Which detail changed your mind?" maxLength={6000} value={note.text} onChange={e=>setNote({id,title,text:e.target.value,route:current()})}/>
    </label><div className="row between"><small>Autosaves as you type.</small><button className="primary" onClick={()=>toggle(false)}><Check size={18}/> Done</button></div></Modal>}
  </>
}
export function Mark({id,title}:{id:string,title:string}){
  const [saved,setSaved]=useSaved<{title:string,route:string}|null>('bookmark:'+id,null)
  return <button className="icon" aria-label={saved?'Remove bookmark':'Bookmark this page'} aria-pressed={!!saved} title={saved?'Remove bookmark':'Bookmark'} onClick={()=>setSaved(saved?null:{title,route:current()})}><Bookmark size={21} fill={saved?'currentColor':'none'}/></button>
}
export function FocusButton({active,toggle}:{active:boolean,toggle:(v:boolean)=>void}){
  useEffect(()=>{if(!active)return
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))toggle(false)}
    window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)
  },[active,toggle])
  const title=active?'Exit focus mode':'Enlarge figure'
  return <button className="icon" onClick={()=>toggle(!active)} aria-pressed={active} aria-label={title} title={title}>{active?<Minimize2 size={20}/>:<Maximize2 size={20}/>}</button>
}

export function saveRun(skill:string,title:string,values:Record<string,number>,extra:Record<string,unknown>={}){
  const id=uid()
  return vault.put('run:'+id,{id,skill,title,values,...extra})?id:''
}
