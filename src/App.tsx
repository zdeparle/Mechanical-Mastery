import {Component,lazy,Suspense,useEffect,useLayoutEffect,useRef} from 'react'
import type {ErrorInfo,ReactNode} from 'react'
import {isTool} from './tools/schema'
import {focusFragment} from './core/fragment'
import {Link,useRoute} from './core/route'
import {useMedia,usePrefs,useVault} from './core/vault'
import {skillFor,titleFor} from './course/catalog'
import {Header,Footer,IndexList} from './ui/nav'
import {Loader,Tag,Action} from './ui/base'
import {Home} from './views/Home'
import {useAccount} from './account/client'
import {volumeFor} from './degree/books/volumes'
import {findCourse,href} from './degree/catalog'
import {workbookKey} from './degree/workbookKey'
const Courses=lazy(()=>import('./degree/Courses').then(m=>({default:m.Courses})))
const Daily=lazy(()=>import('./views/Daily').then(m=>({default:m.Daily})))
const Rail=lazy(()=>import('./views/Rail').then(m=>({default:m.Rail})))
const RailSurvey=lazy(()=>import('./views/RailSurvey').then(m=>({default:m.RailSurvey})))
const RailStand=lazy(()=>import('./views/RailStand').then(m=>({default:m.RailStand})))
const Bracket=lazy(()=>import('./views/Bracket').then(m=>({default:m.Bracket})))

const Lab=lazy(()=>import('./views/Lab').then(m=>({default:m.Lab})))
const MathReview=lazy(()=>import('./views/MathReview').then(m=>({default:m.MathReview})))
const Learn=lazy(()=>import('./views/Learn').then(m=>({default:m.Learn})))
const Lesson=lazy(()=>import('./views/Lesson').then(m=>({default:m.Lesson})))
const Fault=lazy(()=>import('./views/Fault').then(m=>({default:m.Fault})))
const Practice=lazy(()=>import('./views/Practice').then(m=>({default:m.Practice})))
const Progress=lazy(()=>import('./views/Progress').then(m=>({default:m.Progress})))
const Mistakes=lazy(()=>import('./views/Progress').then(m=>({default:m.Mistakes})))
const Notebook=lazy(()=>import('./views/Progress').then(m=>({default:m.Notebook})))
const Settings=lazy(()=>import('./views/Settings').then(m=>({default:m.Settings})))
const Converter=lazy(()=>import('./tools/Converter').then(m=>({default:m.Converter})))
const Tools=lazy(()=>import('./tools').then(m=>({default:m.Tools})))
const Reference=lazy(()=>import('./views/Reference').then(m=>({default:m.Reference})))
const About=lazy(()=>import('./views/About').then(m=>({default:m.About})))
const Status=lazy(()=>import('./views/Status').then(m=>({default:m.Status})))
const Projects=lazy(()=>import('./projects').then(m=>({default:m.Projects})))
const Companion=lazy(()=>import('./views/Companion').then(m=>({default:m.Companion})))
const Account=lazy(()=>import('./account/Panel').then(m=>({default:m.Account})))
function InterruptedPage(){
  const {id,mode,path,query,hash}=useRoute()
  const db=useVault()
  // A changed page bundle may be unavailable offline. Keep the current
  // reader authoritative. Only the learner's own writing for this exact
  // week may be shown here, never a paper, mark or earlier solution.
  const course=path===href(id,mode)&&/^(0[1-9]|1[0-4])$/.test(mode)&&!query.size&&(!hash||hash==='#assignment')?findCourse(id):undefined
  const notes=course&&db.get<string>(workbookKey(course.id,mode,'notes'))
  return <div className="page narrow stack">
    <Tag>Page interrupted</Tag><h1>That page didn’t open.</h1>
    <p>A course update or an interrupted connection may have left a file unavailable. Reconnect and reload to open the current page.</p>
    {course&&typeof notes==='string'&&notes.trim()&&<details className="sheet">
      <summary>Read my saved assignment</summary>
      <label className="field">{course.title} · Week {mode}
        <textarea readOnly rows={7} value={notes}/>
      </label>
      <p>You can copy this text. Reopen the assignment to keep writing.</p>
    </details>}
    <div className="actions">
      <button className="primary" onClick={()=>location.reload()}>Reload</button>
      <Link href="/settings#data">Export my work</Link><Link href="/">Go home</Link>
    </div>
  </div>
}
class PageBoundary extends Component<{children:ReactNode},{error:boolean}>{
  state={error:false}
  static getDerivedStateFromError(){return {error:true}}
  componentDidCatch(error:Error,_info:ErrorInfo){
    // Never transmit answers, URL parameters or account identifiers.
    if(import.meta.env.DEV)console.warn('Page unavailable',error.name)
  }
  render(){return this.state.error?<InterruptedPage/>:this.props.children}
}
const titles:Record<string,string>={'':'How machines work',welcome:'How machines work',today:'Today',courses:'Undergraduate coursework',learn:'Lessons',math:'Math refreshers',lab:'Workshop',practice:'Practice',progress:'Progress',index:'Index',notebook:'Notes and clips',mistakes:'Mistake notebook',reference:'Reference',tools:'Engineering tools',settings:'Settings',account:'Workshop access',projects:'Design projects',about:'Method and privacy',status:'Build log',harder:'Under the bracket',quiz:'Independent check',placement:'Find a starting point',session:'Problem sheet',exam:'Exam',test:'Chapter test',review:'Recall',repair:'Check the groundwork',mix:'Mixed practice',watch:'Field notes',challenge:'Design review'}
export function Missing(){
  return <section className="page narrow flow"><Tag>404 / Out of sequence</Tag><h1>That page isn’t in this edition.</h1><p>Check the lesson number or search the index for the machine you were working on.</p><Action href="/index">Open the index</Action><Link href="/today">Return to my desk</Link></section>
}
function Page(){
  const {section,id,mode,query,path}=useRoute()
  if(path.split('/').length>4||path.includes('//'))return <Missing/>
  if(section==='courses')return <Courses id={id} mode={mode}/>
  if(section==='practice'&&id==='fault'&&!mode)return <Fault/>
  if(section==='today'&&id==='session'&&!mode)return <Daily/>
  if(['','today','welcome'].includes(section)&&!id&&!mode)return <Home/>
  if(section==='lesson'&&id==='06-03'&&!mode&&!query.has('step'))return <Rail/>
  if(section==='harder'&&id==='06-03'&&!mode){
    if(query.get('part')==='gauge')return <RailSurvey/>
    if(query.get('part')==='stop')return <RailStand/>
    return <Bracket/>
  }
  if(section==='index'&&!id)return <div className="page narrow stack"><Tag>Mechanical Mastery</Tag><h1>Index</h1><IndexList/></div>
  if(section==='lab'&&(!id||skillFor(id))&&!mode||section==='challenge'&&skillFor(id)&&id.endsWith('-04')&&!mode)return <Lab id={id} challenge={section==='challenge'}/>
  if(section==='math'&&(!id||skillFor(id))&&!mode)return <MathReview id={id}/>
  if(section==='learn'&&['','foundations','map'].includes(id)&&!mode)return <Learn/>
  if(section==='lesson'&&skillFor(id)&&['','text'].includes(mode))return <Lesson id={id} read={mode==='text'}/>
  if(!mode&&(['exam','placement','practice','mix'].includes(section)&&!id||['quiz','review','repair'].includes(section)&&skillFor(id)||section==='test'&&skillFor(id+'-01')||section==='session'&&/^[A-Za-z0-9_-]{8,90}$/.test(id)))return <Practice/>
  if(section==='progress'&&(!id||skillFor(id))&&!mode)return <Progress id={id}/>
  if(section==='mistakes'&&!id)return <Mistakes/>
  if(section==='notebook'&&!id)return <Notebook/>
  if(section==='settings'&&!id)return <Settings/>
  if(section==='tools'&&id==='converter'&&!mode)return <Converter/>
  if(section==='tools'&&(!id||isTool(id))&&!mode)return <Tools id={id}/>
  if(section==='reference'&&(!id||id==='glossary'||skillFor(id))&&!mode)return <Reference id={id}/>
  if(section==='about'&&!id)return <About/>
  if(section==='status'&&!id)return <Status/>
  if(section==='projects'&&['','rover','ghost','cooling'].includes(id)&&!mode)return <Projects id={id}/>
  if(section==='watch'&&skillFor(id)&&!mode)return <Companion id={id}/>
  if(section==='account'&&!id)return <Account/>
  return <Missing/>
}
export function App(){
  const {section,id,path,url,hash,query}=useRoute()
  const [prefs]=usePrefs()
  const dark=useMedia('(prefers-color-scheme:dark)')
  const db=useVault(),access=useAccount()
  const main=useRef<HTMLElement>(null)
  const previous=useRef('')
  useLayoutEffect(()=>{
    const root=document.documentElement
    root.dataset.theme=prefs.theme==='system'?(dark?'dark':'paper'):prefs.theme
    root.dataset.motion=prefs.motion
    root.dataset.hand=prefs.hand
    root.dataset.read=String(prefs.read)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(root).getPropertyValue('--paper').trim())
  },[dark,prefs.theme,prefs.motion,prefs.hand,prefs.read])
  useLayoutEffect(()=>{
    const topic=skillFor(id)?id==='06-03'?'Night shoot':titleFor(id):''
    const label=section==='tools'&&id==='converter'?'Unit converter':
      section==='harder'&&id==='06-03'&&query.get('part')==='flanges'?'A narrower rail':
      section==='harder'&&id==='06-03'&&query.get('part')==='gauge'?'One gauge, two readings':
      section==='harder'&&id==='06-03'&&query.get('part')==='stop'?'The third support':
      titles[section]??(topic?'':'Workshop')
    document.title=[label,topic,'Mechanical Mastery'].filter(Boolean).join(' · ')
    const changed=previous.current&&previous.current!==url
    previous.current=url
    if(hash)return focusFragment(hash)
    if(changed){
      window.scrollTo(0,0)
      main.current?.focus({preventScroll:true})
      // A browser closing a modal can clear focus after React commits the
      // next page. Leave any intentional focus set by that page untouched.
      const frame=requestAnimationFrame(()=>{
        if(document.activeElement===document.body)main.current?.focus({preventScroll:true})
      })
      return ()=>cancelAnimationFrame(frame)
    }
  },[path,section,id,hash,url])
  useEffect(()=>{document.documentElement.lang='en'},[])
  if(db.scope!=='guest'&&access.user?.id!==db.scope)return <main><Loader label="Opening your saved workspace…"/></main>
  return <>
    <Header/>
    {db.setAside>0&&section!=='settings'&&<p className="sheet" role="status">
      {db.setAside===1?'One saved entry needs attention.':db.setAside+' saved entries need attention.'} Your other work is available. <Link href="/settings#data">Review saved data</Link>
    </p>}
    {db.problem&&<p className="sheet" role="alert">{db.problem} <Link href="/settings">Data controls</Link></p>}
    <main id="content" data-volume={section==='courses'?volumeFor(id==='recall'?query.get('subject')??'':id):undefined} ref={main} tabIndex={-1}>
      <PageBoundary key={db.scope+url.split('#')[0]}><Suspense fallback={<Loader/>}><Page/></Suspense></PageBoundary>
    </main><Footer/>
  </>
}
