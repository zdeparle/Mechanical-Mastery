import {ArrowLeftRight,ArrowRight,ArrowUpRight,Check} from 'lucide-react'
import {lazy,Suspense,useEffect,useRef,useState,type CSSProperties} from 'react'
import {Link,useRoute} from '../core/route'
import {useVault,usePrefs} from '../core/vault'
import {lastVisit,useBook} from '../core/shelf'
import {selectedTrial,todayKey,type Today} from '../core/daily'
import type {Submission} from '../core/study'
import {chapterFor,titleFor} from '../course/catalog'
import {hasStudies,studyFirst} from '../core/studyReturn'
import {drawCamera} from '../rigs/camera'
import {Canvas,Slider,Tag} from '../ui/base'
import type {Setup} from '../core/take'
import type {Sheet} from '../core/sheets'
import './home.css'
const CourseDesk=lazy(()=>import('../degree/CourseDesk'))
const SessionPlan=lazy(()=>import('./SessionPlan'))
const lessons=[['08-01','Why shift gears?'],['06-03','Why does the rail bend?'],['09-02','What drives a piston?']]
const builds=[['08-01','Gear trains'],['09-02','Piston motion'],['10-04','Inside a pump']]
type Plate='roadster-ink'|'roadster-dusk'|'harbor'|'rail-three-quarter'|'gears'|'piston'|'pump'|'carriage'
const originals:Record<Plate,[number,number]>={
  'roadster-ink':[2559,1350],'roadster-dusk':[2559,1350],harbor:[1800,732],'rail-three-quarter':[2333,1356],
  gears:[1024,792],piston:[1024,1069],pump:[1024,944],carriage:[1024,755]
}
const gallery:Record<string,Plate>={'08-01':'gears','06-03':'carriage','09-02':'piston','10-04':'pump'}
function PlateImage({name,alt='',fail,wait,ready}:{name:Plate,alt?:string,fail?:()=>void,wait?:boolean,ready?:()=>void}){
  const [w,h]=originals[name]
  const [settings]=usePrefs()
  if(wait)return <img alt="" width={w} height={h} className={'plate-'+name} style={{visibility:'hidden'}}/>
  const small=w===1024,light=settings.detail!=='auto'
  const widths=small?[240,288,440,660]:name==='harbor'?[560,920]:name==='rail-three-quarter'?[560,920,1500]:[560,784,920,1500]
  const base='/covers/'+name
  const path=(width:number)=>base+(width===w?'':'-'+width)+'.webp'
  const sizes=small?'(max-width:736px) 36vw, (max-width:1980px) 17vw, 340px':
    name.startsWith('roadster')?'(max-width:736px) 100vw, (max-width:1980px) 73.54vw, 1456px':
    '(max-width:736px) 96vw, (max-width:1980px) 65.4vw, 1296px'
  return <img alt={alt} draggable={false} width={w} height={h} className={'plate-'+name}
    sizes={sizes} src={path(widths[1])} onError={fail} onLoad={ready}
    srcSet={(light?widths.slice(0,1):[...widths,w]).map(v=>path(v)+' '+v+'w').join(', ')}
    fetchPriority={small?'low':'high'} loading={small?'lazy':'eager'} decoding="async"/>
}

/** Both plates use the same axle centers, tread diameter and chain pitch.
 * The native control is as wide as the illustration, including on touch. */
function Roadster(){
  const [ink,move]=useState(48.8)
  const [missing,miss]=useState({ink:false,dusk:false})
  const [ready,show]=useState({ink:false,dusk:false})
  const split=missing.ink?0:missing.dusk?100:ink
  const value=Math.round(split)
  const both=!missing.ink&&!missing.dusk
  // If only one file has arrived it can fill the entire page. Keep the
  // learner’s chosen position ready for the moment its companion loads.
  const reveal=both&&ready.ink!==ready.dusk?ready.ink?100:0:split
  if(missing.ink&&missing.dusk)return <div className="roadster-retry">
    <p>The motorcycle plates couldn’t load. You can still open any lesson.</p>
    <button className="link" onClick={()=>{show({ink:false,dusk:false});miss({ink:false,dusk:false})}}>Retry the illustrations</button>
  </div>
  return <figure className="roadster" style={{'--reveal':reveal+'%'} as CSSProperties}>
    <figcaption className="sr">A single-cylinder motorcycle in side view. Compare the spokes, coil spring and chain in the ink drawing and the same machine at dusk.</figcaption>
    {!missing.ink&&<PlateImage name="roadster-ink" ready={()=>show(r=>({...r,ink:true}))} fail={()=>miss(m=>({...m,ink:true}))}/>}
    {!missing.dusk&&<PlateImage name="roadster-dusk" ready={()=>show(r=>({...r,dusk:true}))} fail={()=>miss(m=>({...m,dusk:true}))}/>}
    {both&&<>
      <input type="range" min={0} max={100} step={.1} value={ink}
        aria-label="Reveal the motorcycle drawing" aria-describedby="move-divider"
        aria-valuetext={value===0?'Dusk view':value===100?'Ink drawing':value+'% drawing, '+(100-value)+'% dusk view'}
        onChange={e=>move(e.currentTarget.valueAsNumber)}
        onDoubleClick={()=>move(48.8)}
        onKeyDown={e=>{
          const inc=e.shiftKey?10:2
          if(e.key==='Enter'){e.preventDefault();move(48.8)}
          if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
            e.preventDefault()
            move(v=>Math.min(100,Math.max(0,v+(e.key==='ArrowRight'?inc:-inc))))
          }
        }}/>
      <span className="roadster-handle" aria-hidden="true"><ArrowLeftRight size={20}/></span>
      <span className="sr" id="move-divider">Drag or tap anywhere on the motorcycle. The arrow keys move the dividing line. Home shows the machine at dusk, End shows the drawing and Enter returns to the split view.</span>
    </>}
  </figure>
}

function NightPlate({href,open}:{href:string,open:()=>void}){
  const [missing,set]=useState(false)
  return <Link className="night-cover" href={href} onClick={open} aria-label="Open Night shoot">
    <PlateImage name="harbor"/>
    {missing?<span className="night-cover-backup surface"><Canvas label="Camera, carriage, rail and both supports." draw={(c,w,h)=>drawCamera(c,w,h,{position:.5,magnification:1})}/></span>
      :<PlateImage name="rail-three-quarter" fail={()=>set(true)}/>}
  </Link>
}

export function Home(){
  const {section,hash}=useRoute()
  const db=useVault(),book=useBook()
  const lead=useRef<HTMLDivElement>(null)
  const [shelf,showShelf]=useState(false)
  // The vignette boxes reserve their space immediately. Let the plates of the
  // main instrument share the connection first. Never wait on a stalled image.
  useEffect(()=>{
    const images=Array.from(lead.current?.querySelectorAll('img')??[])
    if(images.every(i=>i.complete)){showShelf(true);return}
    let active=true
    const show=()=>{if(active)showShelf(true)}
    const timer=window.setTimeout(show,1850)
    Promise.allSettled(images.map(i=>i.decode())).then(show)
    return ()=>{active=false;window.clearTimeout(timer)}
  },[])
  const last=lastVisit()
  const studying=section!=='welcome'&&hasStudies(db)
  const academic=studying&&!selectedTrial(hash)&&hash!=='#plan'&&studyFirst(db,last)
  const returning=(!!last||academic||section==='today')&&section!=='welcome'
  const rail=db.get<Setup>('rail-v2')
  const [prefs]=usePrefs()
  const start=last??{id:'06-03',route:'/lesson/06-03',minutes:11,name:'Night shoot',detail:''}
  const latest=last?.route.startsWith('/session/')?db.get<Submission>('submit:'+last.route.slice(9)):undefined
  const night=!returning||start.id==='06-03'&&['Night shoot','Bending stress and deflection'].includes(start.name)
  const [position,set]=useState(rail?.position??.5)
  const [adjusting,interact]=useState(false)
  useEffect(()=>{if(!adjusting)set(rail?.position??.5)},[rail?.position,adjusting])
  const visit=returning&&!!last
  const nightCover=!academic&&returning&&(night||!visit)
  const title=nightCover?<>Night <em>shoot</em></>:returning?start.name:<>How machines <em>work.</em></>
  const desc=visit?night&&(rail?.stage??1)===1?'The camera dips halfway through the shot. Can you steady it without adding weight?':start.detail:returning?'The camera dips halfway through the shot. Can you steady it without adding weight?':'Take a machine apart. Predict what happens when you change one thing. Then put it to the test.'
  const target=visit?start.route:'/lesson/06-03'
  const sheet=target.startsWith('/session/')?db.get<Sheet>('sheet:'+target.slice(9)):undefined
  const submitted=!!latest
  const checked=submitted||!!sheet?.finished
  const activePlan=target.startsWith('/today/session?')?db.get<Today>(todayKey(new URL(target,location.origin).searchParams.get('plan')??'')):undefined
  const action=!visit?'Try a lesson':
    activePlan?activePlan.finished?'Read session notes':'Resume session':
    submitted?latest.kind==='placement'?'View placement report':'View test report':
    checked?'Review my answers':
    target.startsWith('/practice/fault?')?start.minutes===1?'Review the diagnosis':'Resume investigation':
    target.startsWith('/lab/')?'Resume experiment':
    target.startsWith('/session/')?sheet?.deadline?'Resume timed test':'Resume practice':
    target.startsWith('/projects/')?'Resume project':
    target.startsWith('/watch/')?'Resume the explanation':'Resume lesson'
  const chapter=chapterFor(start.id)
  const click=()=>{
    if(adjusting&&(!visit||night)){
      const now=db.get<Setup>('rail-v2')
      if(now)db.put('rail-v2',{...now,position})
      else db.put('first-position',position)
    }
  }
  return <div className={returning?nightCover?'returning night-home':'returning':'welcome'}>
    {academic?<Suspense fallback={<section className="page stack"><h1>Your coursework</h1><Link href="/courses">Open courses</Link></section>}>
      <CourseDesk opening reminders={prefs.reminders} workshop={last&&{href:last.route,title:titleFor(last.id)}}/>
    </Suspense>:<div className="home-lead" ref={lead}>
      <div className="home-copy">
        {returning&&<Tag>{visit?'Continue learning':'Today'}</Tag>}
        <h1>{title}</h1><p>{checked?submitted?'See how you answered and choose a problem to revisit.':'Compare your first answers with the worked solutions.':desc}</p>
        <div className="actions"><Link className="primary" onClick={click} href={target}>{action} <ArrowRight/></Link>
          {!nightCover&&(returning?<Link className="link" href="/today#plan">Plan a session</Link>:<Link className="link" href="/learn">Browse lessons</Link>)}
        </div>
        {nightCover?<div className="mono night-reference">
          <span>06.03  /  {chapterFor('06-03').name}</span>
          <div><span>{visit?start.minutes:11} min</span> · <Link href="/today#plan">Plan a session</Link></div>
        </div>:returning&&<div className="mono">{start.id.replace('-','.')+'  /  '+chapter.name+(checked?' · Completed':' · '+start.minutes+' min')}</div>}
      </div>
      {!returning?<Roadster/>:nightCover?<NightPlate open={click} href={visit?target:'/lesson/06-03'}/>:<article className="stack sheet">
        <Tag>{chapter.machine}</Tag><h2>{chapter.build}</h2>
        <div className="stack-tight">{chapter.lessons.map(s=><Link key={s.id} className="ruled-row" href={'/lesson/'+s.id}><span>{s.title}</span>{book[s.id].independent!==undefined?<Check/>:<ArrowUpRight/>}</Link>)}</div>
      </article>}
    </div>}
    <section className="firsts" onFocus={()=>showShelf(true)} onPointerDown={()=>showShelf(true)}>
      <div className="between"><h2>{returning?'The workshop':'First lessons'}</h2><Link className="link mono" href={returning?'/lab':'/learn'}>{returning?'All projects':'View all'} <ArrowUpRight size={20}/></Link></div>
      <div className="first-row">{(returning?builds:lessons).map(([id,q])=><Link key={id} className="first-link" data-plate={gallery[id]} href={(returning?'/lab/':'/lesson/')+id}>
        <PlateImage name={gallery[id]} wait={!shelf}/>
        <div><h3>{!returning&&id==='06-03'?<>Why does <span>the rail bend?</span></>:q}</h3><span className="underline"/></div>
      </Link>)}</div>
    </section>
    {nightCover&&!visit&&<section className="page head-rule"><Link href="/learn">Choose a path through the lessons</Link></section>}
    {night&&!academic&&<section className="page split head-rule try-rail">
      <div className="stack">
        <Tag>06.03 / Camera rail</Tag>
        <h2>Set up the shot</h2>
        <p>Roll the carriage along the rail. Which part of the shot will be hardest to keep steady?</p>
        <Link className="link" href="/lesson/06-03" onClick={click}>Open the lesson at this position <ArrowRight size={18}/></Link>
      </div>
      <div className="lead-rail">
        <Link href="/lesson/06-03" onClick={click} className="hero-rig surface" aria-label="Open the camera experiment">
          <Canvas label="Cinema camera supported by a carriage on one rail." draw={(c,w,h)=>drawCamera(c,w,h,{position:position,edge:!!rail?.edge,flip:!!rail?.flip,loupe:!visit,dots:false,magnification:1})}/>
        </Link>
        <Slider compact hideValue label="Move the camera" min={0} max={1} step={.01} value={position} set={x=>{interact(true);set(x)}} format={n=>Math.round(n*1000)+' mm from A'}/>
      </div>
    </section>}
    {returning&&<Suspense fallback={<section className="page head-rule" aria-busy="true">Preparing your practice questions…</section>}>
      <SessionPlan book={book} studying={studying} last={last} latest={latest}/>
    </Suspense>}
    {academic?null:studying?<Suspense fallback={<section className="page head-rule"><Link href="/courses">Your coursework</Link></section>}><CourseDesk reminders={prefs.reminders}/></Suspense>:
    <section className="page split head-rule">
      <div className="stack"><Tag>Undergraduate coursework</Tag><h2>Start with calculus and physics</h2><Link href="/courses" className="link">See the eight terms <ArrowRight size={18}/></Link></div>
      <div className="stack"><p>Work through the math and the mechanics together. Each week includes worked examples, a problem set and a take-home engineering assignment.</p>
      <Link href="/courses/calc2">Calculus II</Link><Link href="/courses/physics1">Physics I · Mechanics</Link></div>
    </section>}
    {!returning&&<section className="page split head-rule"><div className="stack"><h2>Start at the conveyor</h2><p>Use distance, time and direction to catch a parcel as a belt reverses. Follow that thread all the way to the forces that stop it.</p><Link className="link" href="/learn/foundations">Review the foundations <ArrowRight size={18}/></Link></div>
      <div className="stack"><h2>Pick up an old skill</h2><p>Think you remember statics? Try a few questions without notes. See which assumptions you still spot and which ones need a second look.</p><Link className="link" href="/placement">Test what I know <ArrowRight size={18}/></Link></div></section>}
  </div>
}
