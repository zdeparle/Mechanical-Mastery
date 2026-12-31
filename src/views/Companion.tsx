import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,Bookmark,BookOpen,Clapperboard} from 'lucide-react'
import {go,Link,useRoute} from '../core/route'
import {useSaved,vault} from '../core/vault'
import {see,useJourney} from '../core/shelf'
import type {LessonRecord} from '../course/book'
import {publicText} from '../core/publicText'
import {useReadingPlace} from './companionArchive'
import {courseVersion} from '../course/catalog'
import {Action,Back,Fold,Journal,Mark,Tag} from '../ui/base'
import {Issue,WithLesson} from '../ui/load'
import {useAsync} from '../ui/controls'
import {ModelNote} from '../ui/rig'
import {Player} from './CompanionPlayer'
import {Recall,Workshop} from './CompanionLab'
import {questionFor} from './companionQuestions'
import {bookIndex,chapterIndex,indexTitle,order,positionKey,readEdition,readingCue,readingIndex,readingRoute,readManuscript,transcriptOf} from './companionState'
import type {FilmPlace,VideoEdition} from './companionState'
import type {FilmManifest,Manuscript} from '../../media/types'
import './companion.css'

const release='https://github.com/zdeparle/Mechanical-Mastery/releases/download/workshop-v2/'
async function data(path:string){
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),10000)
  try{
    const response=await fetch(path,{signal:controller.signal})
    if(!response.ok||!response.headers.get('Content-Type')?.includes('json'))throw Error('Lesson unavailable')
    return await response.json()
  }finally{clearTimeout(timer)}
}

/** The release manifest is the publication boundary. Empty entries never create media elements. */
async function filmFor(s:LessonRecord):Promise<VideoEdition|null>{
  const index:FilmManifest=await data(publicText('/films/manifest.json'))
  if(index.schema!==1||!Array.isArray(index.films))throw Error('Unknown film index')
  const entry=index.films.find(row=>row.id===s.id)
  if(entry){
    const base=import.meta.env.VITE_FILM_BASE_URL||(import.meta.env.DEV?'/__films/':release)
    return readEdition(await data(publicText(s.media.edition)),s.id,base.replace(/\/?$/,'/'),entry)
  }
  if(import.meta.env.DEV&&s.id==='06-03'){
    try{return readEdition(await data('/__proofs/06-03.json'),s.id,'/__proofs/')}
    catch{return null}
  }
  return null
}

export function Companion({id}:{id:string}){
  return <WithLesson id={id}>{s=><Book s={s} key={id}/>}</WithLesson>
}

function Book({s}:{s:LessonRecord}){
  const text=useAsync(s.id,async()=>readManuscript(await data(publicText(s.media.companion)),s.id))
  const edition=useAsync(s.id,()=>filmFor(s))
  const {query,hash,url}=useRoute()
  const [choice,choose]=useState<'text'|'film'|undefined>()
  const [failure,fail]=useState(false)
  const [jump,begin]=useState<number>()
  const [current,focus]=useState<number>()
  const id=s.id,video=edition.value
  const wantsText=query.get('mode')==='read'||readingIndex(hash)!==undefined
  const reader=choice==='text'||!video||failure||choice!=='film'&&wantsText
  const transcript=!!(text.error&&video)
  const written=text.value??(transcript&&video?transcriptOf(video.film):undefined)
  const name=written?.title??video?.film.title??s.title
  useJourney({id,route:'/watch/'+id,name,detail:'Return to the explanation and try a setup.',minutes:4},!reader)
  useEffect(()=>{see(id,'entered')},[id])
  function showText(i:number,failed=false){
    focus(i)
    if(failed)fail(true)
    else choose('text')
    go(readingCue(url,i),true)
  }
  function watch(n:number){
    if(!video)return
    // Opening a chapter from the reader is an explicit change of place.
    // Save it before leaving a reading URL, which may remount the player.
    vault.put(positionKey(id,video.film.version),{time:n,chapter:chapterIndex(video.film.chapters,n)})
    begin(n)
    choose('film')
    go('/watch/'+id,true)
  }
  function retry(){
    fail(false)
    choose('film')
    if(edition.error)edition.retry()
    go(query.get('mode')==='read'?'/watch/'+id:url.split('#')[0],true)
  }
  if((!text.value&&!video&&!text.error)||(video===undefined&&!edition.error&&!wantsText))return <Issue retry={text.retry}/>
  return <article className="page stack watch">
    <header className="stack watch-head">
      <div className="between">
        <Back href={'/lesson/'+id}>{s.title}</Back>
        <div className="row tight"><Journal id={'watch-'+id} title={name}/><Mark id={'watch-'+id} title={name}/></div>
      </div>
      <Tag>{id.replace('-','.')} / {reader?'Scene by scene':'Film'}</Tag>
      <h1>{name}</h1>
    </header>
    {(failure||edition.error)&&<section className="stack-tight inkline" aria-label="Playback unavailable">
      <p role="alert">The film couldn’t load. {written?'The written explanation and experiment controls are available below.':'Check your connection.'}</p>
      <div className="actions"><button className="secondary" onClick={retry}>Retry film</button><Link href={'/lesson/'+id+'/text'}>Read the study guide</Link></div>
    </section>}
    {reader&&transcript&&<p role="status">The separate reading file couldn’t load. You can use the film transcript here.
      {' '}<button className="link" onClick={text.retry}>Retry reading file</button></p>}
    {reader?written?<Reader written={!transcript} s={s} text={written} video={!failure&&video?video:undefined} query={query} first={current}
      watch={watch}/>:<Issue error={text.error} retry={text.retry}/>:
      <Player edition={video} query={query} begin={jump} r={s.rig} onRead={showText}
        onFail={i=>showText(i,true)}/>}
    <footer className="stack head-rule">
      <Tag>Continue with {id.replace('-','.')}</Tag>
      <div className="actions">
        <Action href={'/lesson/'+id+'/text'}>Worked example</Action>
        <Link href={'/lab/'+id}>Open the workshop</Link>
        <Link href={'/quiz/'+id}>Independent check</Link>
      </div>
    </footer>
  </article>
}

type ReaderProps={written:boolean,s:LessonRecord,text:Manuscript,video?:VideoEdition,first?:number,query:URLSearchParams,watch:(n:number)=>void}
function Reader({written,s,text,video,first,query,watch}:ReaderProps){
  const {id,chapters}=text
  const version='read-'+(text.version??courseVersion)
  const {key,saved}=useReadingPlace(id,version)
  const {hash,url}=useRoute()
  // The latest selection in this reader wins over an old entry query.
  const cue=readingIndex(hash,chapters.length)
  const hint=cue??first??(video&&query.has('t')?chapterIndex(video.film.chapters,Number(query.get('t'))):undefined)
  const index=bookIndex(hint===undefined?query:new URLSearchParams(),chapters.length,hint??saved?.chapter)
  const requested=hint!==undefined||/^[1-9]\d*$/.test(query.get('chapter')??'')
  const [all,expand]=useState(false)
  const [mark,toggle]=useSaved<{route:string,title:string}|null>('bookmark:scene-'+id+'-'+index,null)
  const top=useRef<HTMLElement>(null)
  const chapter=chapters[index]
  const priorPrompt=written?chapters[index-1]?.decision:undefined
  const figure=chapter.decision??chapter.figure
  const last=index===chapters.length-1
  const route=readingRoute(id,index)
  useJourney({id,route,name:text.title,detail:'Section '+(index+1)+' · '+chapter.title,minutes:4})
  useEffect(()=>{
    // A passive visit must let late account records restore their own section.
    if(requested&&vault.get<FilmPlace>(key)?.chapter!==index)vault.put<FilmPlace>(key,{chapter:index,time:0})
  },[key,index,requested])
  const navigate=(i:number)=>{
    expand(false)
    if(cue!==i)go(readingCue(url,i),true)
    else{
      top.current?.focus({preventScroll:true})
      top.current?.scrollIntoView({block:'start'})
    }
  }
  const markLabel=mark?'Remove section bookmark':'Bookmark this section'
  const groups=Array.from({length:Math.ceil(chapter.lines.length/2)},(_,i)=>chapter.lines.slice(i*2,i*2+2).join(' '))
  return <div className="watch-content watch-book">
    <nav className="watch-toc" aria-label="Written chapters">
      <p className="caption">In this explanation</p>
      {chapters.map((c,i)=><div className="watch-index-entry" key={i}>
        <button onClick={()=>navigate(i)} aria-current={index===i?'step':undefined}>
          <span className="mono">{order(i)}</span>{indexTitle(id,c.title,i,index)}
          {c.decision&&<span className="sr"> · includes a question</span>}
        </button></div>)}
    </nav>
    <section className="stack watch-leaf" id={'scene-'+(index+1)} tabIndex={-1} ref={top} aria-labelledby="watch-heading">
      <div className="between">
        <div className="row"><span className="caption">Section {order(index)} of {chapters.length}</span>
          <button className="icon" aria-label={markLabel} title={markLabel} aria-pressed={!!mark} onClick={()=>toggle(mark?null:{title:chapter.title,route})}><Bookmark size={19} fill={mark?'currentColor':'none'}/></button></div>
        {video&&<button className="subtle" onClick={()=>watch(video.film.chapters[index]?.time??0)}><Clapperboard size={18}/>{video.proof?'Watch local proof':'Watch from here'}</button>}
      </div>
      <h2 id="watch-heading">{chapter.title}</h2>
      {priorPrompt&&<Recall key={'recall-'+version+'-'+index} r={s.rig} version={version} index={index-1} prompt={priorPrompt} reopen={()=>navigate(index-1)}/>}
      <div className="stack watch-copy">
        {groups.map((p,i)=><p key={index+'-'+i}>{p}</p>)}
      </div>
      <Fold title="What happens in the demonstration" key={'description-'+index}><p>{chapter.description}</p></Fold>
      {figure&&<Workshop written={written} r={s.rig} version={version} index={index} figure={figure} prompt={chapter.decision} key={'prompt-'+index}/>}
      <div className="between watch-next">
        {index>0?<button className="subtle" onClick={()=>navigate(index-1)}><ArrowLeft size={17}/> Previous section</button>:<span/>}
        {last?<Action href={'/lesson/'+id+'/text'}>Work through an example</Action>:<button className="primary" onClick={()=>navigate(index+1)}>
          {chapter.decision?'Continue the explanation':'Next section'} <ArrowRight size={18}/></button>}
      </div>
      <div>
        <Fold key={'model-'+index} title="Equation, assumptions and limits"><ModelNote r={s.rig} links={false}/></Fold>
        <button className="subtle watch-open" aria-expanded={all} onClick={()=>expand(!all)}><BookOpen size={18}/>{all?'Close full text':'Read all sections together'}</button>
        {all&&<div className="stack watch-full">{chapters.map((item,i)=><section className="stack" key={i}>
          <h3>{order(i)} · {item.title}</h3><p>{item.lines.join(' ')}</p>
          <p className="small">{item.description}</p>
          {written&&item.decision&&questionFor(id,i+1)?.given&&<p className="small">{questionFor(id,i+1).given}</p>}
          {item.decision&&<p className="inkline">{item.decision.prompt}</p>}
          <button className="link" onClick={()=>navigate(i)}>Open section {i+1}</button>
        </section>)}</div>}
      </div>
      <p className="caption">{text.credit}</p>
    </section>
  </div>
}
