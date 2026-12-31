import {useCallback,useEffect,useRef,useState} from 'react'
import type {KeyboardEvent} from 'react'
import {Captions,Check,ChevronLeft,ChevronRight,Pause,Play,RotateCcw,Scissors,Volume2,VolumeX} from 'lucide-react'
import {Link} from '../core/route'
import {usePrefs,useSaved,vault,uid} from '../core/vault'
import {see} from '../core/shelf'
import {Fold,Modal} from '../ui/base'
import {FullScreen,stamp} from '../ui/controls'
import type {Decision,Film} from '../../media/types'
import type {Rig} from '../rigs'
import {
  acknowledge,chapterIndex,clamp,clipRoute,clipStamp,crossed,cueIndex,decisionFor,enterFilm,indexTitle,
  none,order,positionKey,readingCue,replayAt,responseKey,sec
} from './companionState'
import type {FilmClip,FilmPlace,ResponseRecord,VideoEdition} from './companionState'
import {Workshop} from './CompanionLab'

function SaveClip({film,time,close}:{film:Film,time:number,close:()=>void}){
  const index=chapterIndex(film.chapters,time)
  const chapter=film.chapters[index]
  const [title,name]=useState(chapter.title)
  const [start,from]=useState(String(chapter.time)),[end,to]=useState(String(film.chapters[index+1]?.time??film.duration))
  const [saved,done]=useState<FilmClip>()
  const [error,warn]=useState('')
  function keep(){
    if(!title.trim()||!start.trim()||!end.trim()){warn('Enter a clip name and both times.');return}
    const a=sec(Number(start)),b=sec(Number(end))
    try{
      const route=clipRoute(film,a,b)
      const id=uid()
      const item:FilmClip={id,skill:film.id,title:title.trim(),route,start:a,end:b,version:film.version}
      vault.put('clip:'+id,item)
      done(item)
    }catch{warn('Choose a start of zero or later and an end after the start, within this film.')}
  }
  return <Modal title="Save a clip" close={close}>{saved?
    <div className="stack"><p role="status"><Check size={18}/> Saved “{saved.title}” from {clipStamp(saved.start)} to {clipStamp(saved.end)}.</p>
      <div className="actions"><button className="primary" onClick={close}>Return to film</button><Link href="/notebook">Open notebook</Link></div></div>:
    <form className="stack" onSubmit={e=>{e.preventDefault();keep()}}>
      <label className="field">Clip name<input required maxLength={120} value={title} onChange={e=>name(e.target.value)}/></label>
      <p>Start with this chapter or choose a range in seconds. The film runs for {film.duration} seconds.</p>
      <div className="split">
        <div><label className="field">Start in seconds<input required type="number" min="0" max={film.duration} step=".001" value={start} onChange={e=>from(e.target.value)}/></label>
          <button type="button" className="link" onClick={()=>from(String(sec(time)))}>Set start to {stamp(time)}</button></div>
        <div><label className="field">End in seconds<input required type="number" min="0" max={film.duration} step=".001" value={end} onChange={e=>to(e.target.value)}/></label>
          <button type="button" className="link" onClick={()=>to(String(sec(time)))}>Set end to {stamp(time)}</button></div>
      </div>
      {error&&<p role="alert">{error}</p>}
      <button type="submit" className="primary">Save to notebook</button>
    </form>}</Modal>
}

type PlayerProps={
  edition:VideoEdition,r:Rig,query:URLSearchParams,
  onRead:(chapter:number)=>void,onFail:(chapter:number)=>void,
  begin?:number
}

export function Player({edition,r,query,onRead,onFail,begin}:PlayerProps){
  const {film:f,source,proof}=edition,id=f.id
  const [prefs,pref]=usePrefs()
  const posKey=positionKey(id,f.version)
  const [scope]=useState(vault.scope)
  const [entry]=useState(()=>enterFilm(begin===undefined?query:new URLSearchParams({t:String(begin)}),f,vault.get<FilmPlace>(posKey)))
  const [segment,limit]=useState(entry.clip)
  const [time,setTime]=useState(entry.time)
  const [playing,setPlaying]=useState(false)
  const [pending,ask]=useState<Decision>()
  const [passed,review]=useState<Decision[]>([])
  const [save,store]=useState(false)
  const [find,search]=useState('')
  const [ready,load]=useState(false)
  const [notice,announce]=useState('')
  const [sound,setSound]=useSaved('film-sound',{muted:false,volume:1})
  const at=useRef(entry.time),lastWrite=useRef(-1),hold=useRef(false)
  const skipped=useRef(new Set<string>())
  const gateOpen=useRef(false)
  const area=useRef<HTMLDivElement>(null),movie=useRef<HTMLVideoElement>(null)
  const transcript=useRef<HTMLDivElement>(null)
  const ch=chapterIndex(f.chapters,time),current=f.chapters[ch],point=decisionFor(f,ch)
  const spoken=cueIndex(f,time)
  const rates=[.5,.75,1,1.25,1.5,1.75,2]
  const speed=rates.includes(prefs.speed)?prefs.speed:1
  const volume=clamp(sound.volume,1)
  const decisionIndex=(d:Decision)=>chapterIndex(f.chapters,d.time)
  const keyFor=(d:Decision)=>responseKey(id,f.version,decisionIndex(d))
  const answered=(d:Decision)=>skipped.current.has(d.id)||!!vault.get<ResponseRecord>(keyFor(d))?.responded
  const persist=useCallback((t:number,force=false)=>{
    if(vault.scope!==scope||!Number.isFinite(t))return
    if(force||Math.abs(lastWrite.current-t)>=4){
      const now=sec(t)
      lastWrite.current=t
      if(vault.get<FilmPlace>(posKey)?.time!==now)vault.put<FilmPlace>(posKey,{time:now,chapter:chapterIndex(f.chapters,t)})
    }
  },[posKey,scope,f])
  function update(t:number){
    at.current=t
    setTime(t)
  }
  function pause(){
    const el=movie.current
    if(el&&!el.paused)el.pause()
    setPlaying(false)
    persist(at.current,true)
  }
  function goTo(s:number,explicit=true){
    const t=clamp(s,f.duration)
    const el=movie.current
    if(explicit){
      const items=crossed(f,at.current,t,answered)
      // A drag fires many successive changes. Moving the handle a little
      // beyond the pause must not erase the opportunity to revisit it.
      if(t<at.current)review([])
      else if(items.length)review(previous=>Array.from(new Set([...previous,...items])))
      if(segment&&(t<segment.start||t>=segment.end))limit(undefined)
    }
    update(t)
    if(el&&el.readyState>=1&&sec(el.currentTime)!==sec(t))el.currentTime=t
    persist(t,true)
  }
  function askNow(d:Decision){
    gateOpen.current=true
    pause()
    goTo(d.time,false)
    ask(d)
  }
  function closeQuestion(){
    ask(undefined)
    gateOpen.current=false
  }
  async function play(){
    const el=movie.current
    if(!el||gateOpen.current)return
    if(at.current>=f.duration-.03||segment&&at.current>=segment.end-.03)goTo(segment?.start??0,false)
    announce('')
    try{await el.play()}catch(e){
      if(e instanceof Error&&e.name==='AbortError')return
      if(el.error)onFail(ch)
      else announce('Press Play to continue on this device.')
    }
  }
  function continueAfter(d:Decision){
    const key=keyFor(d),response=vault.get<ResponseRecord>(key)??none
    if(response.answer.trim()||response.values)vault.put(key,acknowledge(response))
    skipped.current.add(d.id)
    closeQuestion()
    review([])
    if(segment&&d.resume>=segment.end){
      goTo(segment.end,false)
      return
    }
    goTo(d.resume,false)
    void play()
  }
  function tick(){
    const el=movie.current
    if(!el||hold.current||gateOpen.current||el.seeking||el.readyState<1||el.paused&&!el.ended)return
    const t=clamp(el.currentTime,f.duration)
    const end=segment?.end??f.duration
    if(!prefs.continuous){
      const next=crossed(f,at.current,Math.min(t,end),answered)[0]
      if(next){askNow(next);return}
    }
    if(segment&&t>=end){
      pause()
      goTo(end,false)
      return
    }
    if(Math.abs(t-at.current)>.029||t===f.duration){update(t);persist(t)}
  }
  const callback=useRef(tick)
  callback.current=tick
  useEffect(()=>{
    if(!playing)return
    let raf=0
    function step(){callback.current();raf=requestAnimationFrame(step)}
    raf=requestAnimationFrame(step)
    return()=>cancelAnimationFrame(raf)
  },[playing])
  useEffect(()=>{
    const el=movie.current
    if(el){el.playbackRate=speed;el.volume=volume;el.muted=!!sound.muted}
  },[speed,volume,sound.muted,ready])
  useEffect(()=>{
    const el=movie.current
    const savePosition=()=>{el?.pause();persist(at.current,true)}
    const hidden=()=>{if(document.hidden)savePosition()}
    document.addEventListener('visibilitychange',hidden)
    window.addEventListener('pagehide',savePosition)
    return()=>{
      document.removeEventListener('visibilitychange',hidden)
      window.removeEventListener('pagehide',savePosition)
      if(el&&!el.paused)savePosition()
    }
  },[persist])
  useEffect(()=>{
    const el=movie.current
    if(!el||ready)return
    const slow=window.setTimeout(()=>announce('Loading is taking longer than usual. You can switch to the written lesson at any time.'),9000)
    return()=>window.clearTimeout(slow)
  },[ready])
  function mute(){setSound({muted:!sound.muted&&volume>0,volume:volume||1})}
  function toggle(){if(movie.current?.paused)void play();else pause()}
  function keyboard(e:KeyboardEvent<HTMLVideoElement>){
    if(e.altKey||e.ctrlKey||e.metaKey)return
    switch(e.key.toLowerCase()){
      case ' ': case 'k': toggle(); break
      case 'arrowleft':goTo(at.current-5);break
      case 'arrowright':goTo(at.current+5);break
      case 'j':goTo(at.current-10);break
      case 'l':goTo(at.current+10);break
      case 'home':goTo(0);break
      case 'end':goTo(f.duration);break
      case 'c':pref({captions:!prefs.captions});break
      case 'm':mute();break
      case 'f':area.current?.querySelector<HTMLButtonElement>('[aria-label="Full screen"],[aria-label="Exit full screen"]')?.click();break
      default:return
    }
    e.preventDefault()
  }
  function focusMovie(){
    movie.current?.focus({preventScroll:true})
    area.current?.scrollIntoView({block:'nearest'})
  }
  function read(){pause();onRead(ch)}
  function jump(t:number){goTo(t);focusMovie()}
  function findLine(){
    const index=Math.max(0,f.cues.findLastIndex(c=>sec(c.start)<=sec(at.current)))
    search('')
    requestAnimationFrame(()=>{
      const line=transcript.current?.querySelector<HTMLButtonElement>('[data-line="'+index+'"]')
      line?.focus({preventScroll:true})
      line?.scrollIntoView({block:'nearest'})
    })
  }
  const toggleLabel=playing?'Pause film':segment&&time>=segment.end?'Replay clip':time>=f.duration-.03?'Replay film':'Play film'
  const muteLabel=sound.muted||!volume?'Unmute':'Mute'
  const filter=find.trim().toLocaleLowerCase()
  const matches=f.cues.map((cue,i)=>({cue,i})).filter(({cue})=>!filter||cue.text.toLocaleLowerCase().includes(filter))
  const details=<p className="caption">{proof?'Local proof · ':''}{stamp(f.duration)} · {f.chapters.length} chapters · {f.decisions.length} questions</p>
  const range=segment&&<strong>Saved clip · {clipStamp(segment.start)} – {clipStamp(segment.end)}</strong>
  const clipTools=segment&&<div className="actions">
    <button className="link" onClick={()=>goTo(segment.start,false)}>Back to clip start</button>
    <button className="link" onClick={()=>limit(undefined)}>Watch full film</button>
  </div>
  return <div className="watch-player stack">
    <div className="between watch-intro">
      {edition.archive&&range?range:details}
      <button className="link" onClick={read}>Skip to text</button>
    </div>
    {entry.previous&&<p role="status" className="inkline">This clip belongs to another edition. You can browse the current chapter list.</p>}
    {segment&&!edition.archive&&<div className="actions">{range}{clipTools}</div>}
    <div className="watch-stage" ref={area} role="group" aria-label="Film player">
      <div className="watch-frame">
        <video aria-label={f.title} aria-describedby="watch-keys" ref={movie} playsInline preload="metadata" poster={f.poster||undefined}
          onClick={toggle} onKeyDown={keyboard} tabIndex={0}
          onError={e=>{if(e.target===e.currentTarget)onFail(ch)}}
          onLoadedMetadata={e=>{
            const el=e.currentTarget
            if(!Number.isFinite(el.duration)||Math.abs(el.duration-f.duration)>1){onFail(ch);return}
            el.playbackRate=speed
            if(at.current>0)el.currentTime=at.current
            load(true);announce('')
          }}
          onTimeUpdate={()=>callback.current()}
          onPlaying={()=>{setPlaying(true);see(id,'film')}}
          onPause={()=>{setPlaying(false);persist(at.current,true)}}
          onEnded={()=>{callback.current();setPlaying(false);persist(at.current,true)}}
          onSeeking={e=>{hold.current=true;update(clamp(sec(e.currentTarget.currentTime),f.duration))}}
          onSeeked={e=>{hold.current=false;update(clamp(sec(e.currentTarget.currentTime),f.duration))}}>
          {/* The release host redirects range requests to generic binary storage.
              Declare the format before WebKit decides whether to start decoding. */}
          <source type="video/mp4" src={source} onError={()=>onFail(ch)}/>
          <track kind="captions" src={f.captions} srcLang="en" label="English"/>
        </video>
        {prefs.captions&&<div aria-hidden="true" className="watch-captions">{spoken>=0&&<span>{f.cues[spoken].text}</span>}</div>}
      </div>
      <div className="watch-strip">
        <input type="range" min={0} max={f.duration} step=".05" aria-label="Seek through film" value={time}
          aria-valuetext={stamp(time)+' of '+stamp(f.duration)+' · '+current.title} onChange={e=>goTo(e.target.valueAsNumber)}/>
        <div className="between">
          <div className="row">
            <button className="watch-toggle" aria-label={toggleLabel} title={toggleLabel} onClick={toggle}>
              {playing?<Pause size={19} fill="currentColor"/>:<Play size={19} fill="currentColor"/>}
              <span>{toggleLabel.split(' ')[0]}</span>
            </button>
            <span className="mono">{stamp(time)} / {stamp(f.duration)}</span>
            <button className="icon" aria-label={muteLabel} title={muteLabel} onClick={mute}>{sound.muted||!volume?<VolumeX/>:<Volume2/>}</button>
            <input type="range" min="0" max="1" step=".05" aria-label="Volume" value={sound.muted?0:volume} onChange={e=>setSound({muted:false,volume:e.target.valueAsNumber})}/>
          </div>
          <div className="row tight">
            <select value={speed} aria-label="Film speed" onChange={e=>pref({speed:Number(e.target.value)})}>{rates.map(rate=><option value={rate} key={rate}>{rate}×</option>)}</select>
            <button className="icon" aria-pressed={prefs.captions} aria-label="Captions" title="Captions" onClick={()=>pref({captions:!prefs.captions})}><Captions/></button>
            <FullScreen box={area}/>
          </div>
        </div>
      </div>
    </div>
    <span id="watch-keys" className="sr">When focused on the film, Space plays or pauses. Left and Right seek five seconds. C toggles captions, M mutes and F toggles full screen.</span>
    {edition.archive&&segment&&<div className="between">{details}{clipTools}</div>}
    {notice&&<p role="status">{notice}</p>}
    <div className="between watch-tools">
      <div className="actions">
        <button className="subtle" onClick={()=>{jump(replayAt(f,time));if(!playing)void play()}}><RotateCcw size={17}/> Replay last concept</button>
        <button className="subtle" onClick={()=>{pause();store(true)}}><Scissors size={17}/> Save clip</button>
      </div>
      <label className="row tight"><input type="checkbox" checked={prefs.continuous} onChange={e=>pref({continuous:e.target.checked})}/>Continuous viewing</label>
    </div>
    <small>{prefs.continuous?'Questions stay in the chapter list. Playback continues through them.':'Playback pauses at unanswered questions. Seeking keeps your existing responses.'}</small>
    {!!passed.length&&<div className="inkline stack-tight"><small role="status">You passed {passed.length} {passed.length===1?'question':'questions'} while seeking.</small>
      {passed.map(d=><button className="link" key={d.id} onClick={()=>askNow(d)}>Review at {stamp(d.time)} · {d.prompt}</button>)}
      <button className="subtle" onClick={()=>review([])}>Dismiss</button></div>}
    <div className="watch-content">
      <nav className="watch-toc" aria-label="Film chapters">{f.chapters.map((item,i)=><div key={item.time} className="watch-index-entry">
        <button aria-current={ch===i?'step':undefined} onClick={()=>jump(item.time)}><span className="mono">{stamp(item.time)}</span>{indexTitle(id,item.title,i,ch)}</button>
        {decisionFor(f,i)&&<button className="watch-review" onClick={()=>askNow(decisionFor(f,i)!)} aria-label={'Open question for '+item.title}>Question</button>}
      </div>)}</nav>
      <div className="stack">
        <div className="between"><span className="caption">Chapter {order(ch)} of {f.chapters.length}</span>
          <div className="row tight"><button aria-label="Previous film chapter" className="icon" disabled={ch===0} onClick={()=>jump(f.chapters[ch-1].time)}><ChevronLeft/></button>
          <button aria-label="Next film chapter" className="icon" disabled={ch===f.chapters.length-1} onClick={()=>jump(f.chapters[ch+1].time)}><ChevronRight/></button></div></div>
        <h2>{current.title}</h2>
        <p>{current.description}</p>
        {point&&<button className="link" onClick={()=>askNow(point)}>Visit the question at {stamp(point.time)}</button>}
        <Fold title="Time-coded transcript" open={id!=='06-03'}>
          <label className="field">Search narration<input type="search" value={find} onChange={e=>search(e.target.value)} placeholder="Find a word or phrase"/></label>
          <button className="link" onClick={findLine}>Find current line</button>
          {matches.length===0?<p role="status">No matching lines.</p>:<div className="watch-transcript" role="region" ref={transcript} aria-label="Transcript. Select a line to seek." tabIndex={0}>
            {matches.map(({cue,i})=><button key={i} data-line={i} aria-current={spoken===i?'time':undefined} onClick={()=>jump(cue.start)}>
              <span className="mono">{stamp(cue.start)}</span><span>{cue.text}</span></button>)}
          </div>}
        </Fold>
        <Fold title="Keyboard controls"><p>Focus the film with Tab. Space or K plays or pauses. Arrow keys seek five seconds. J and L seek ten seconds. Home and End jump to either end. C toggles captions, M mutes and F toggles full screen.</p></Fold>
        <a href={f.captions} download>Download English captions</a>
        <p className="caption">{f.credit}</p>
      </div>
    </div>
    {save&&<SaveClip film={f} time={time} close={()=>store(false)}/>}
    {pending&&<Modal title={'Question at '+stamp(pending.time)} close={closeQuestion}>
      <div className="stack"><Workshop r={r} index={decisionIndex(pending)} version={f.version}
        origin={edition.archive?readingCue(edition.archive,decisionIndex(pending)):undefined} prompt={pending} figure={pending}/>
        <p className="small">The film continues with the recorded settings. You can revisit this question from the chapter list.</p>
        <button className="primary" onClick={()=>continueAfter(pending)}><Play size={18}/> Resume film</button>
      </div>
    </Modal>}
  </div>
}
