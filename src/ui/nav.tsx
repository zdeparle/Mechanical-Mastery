import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {ArrowUpRight,ChevronRight,Menu,Search,UserRound,X} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {hits,subjects,workedCases} from '../course/handbook'
import {useHandbook} from '../course/useHandbook'
import {Modal} from './base'
import {accounts,useAccount} from '../account/client'
import {useVault} from '../core/vault'

export function Logo(){
  return <Link href="/" className="brand" aria-label="Mechanical Mastery, home">
    <svg viewBox="0 0 56 40" width="56" height="40" aria-hidden="true"><path fill="currentColor" d="M1 39V22L26 1v21L1 39Zm25-17h8L54 1v38L26 22Z"/></svg><span>Mechanical Mastery</span>
  </Link>
}
export const primary=[['today','Today'],['learn','Lessons'],['lab','Workshop'],['practice','Practice'],['progress','Progress']]
export const more=[['courses','Undergraduate courses'],['tools','Engineering tools'],['reference','Equations & calculators'],['reference/glossary','Glossary'],['math','Math refreshers'],['notebook','Notes & clips'],['mistakes','Mistake notebook'],['projects','Design projects'],['settings','Settings & data'],['about','Method & privacy'],['status','Build log']]
export function IndexList({close}:{close?:()=>void}){
  const [term,set]=useState('')
  const query=term.trim()
  const {value,error:indexError}=useHandbook(!!query)
  const matches=subjects(query,value)
  const examples=workedCases(query,value)
  const [lookup,showTools]=useState<typeof import('../tools/find')>()
  const [titles,updateTitles]=useState<Record<string,string>>({})
  const [study,setStudy]=useState<typeof import('../degree/discovery')>()
  useEffect(()=>{
    if(!query||study)return
    let current=true
    import('../degree/discovery').then(index=>{if(current)setStudy(index)}).catch(()=>{})
    return ()=>{current=false}
  },[!!query,study])
  const courseHits=study?.findStudy(query)??[]
  useEffect(()=>{
    if(!query||Object.keys(titles).length&&lookup)return
    let current=true
    if(!Object.keys(titles).length)import('../refresh/catalog').then(data=>{if(current)updateTitles(data.mathTitles)}).catch(()=>{})
    if(!lookup)import('../tools/find').then(data=>{if(current)showTools(data)}).catch(()=>{})
    return ()=>{current=false}
  },[!!query,lookup,titles])
  const matchesForTools=query&&lookup?lookup.matchingTools(query):[]
  const mathMatches=query?Object.entries(titles).filter(([id,title])=>hits(title+' '+id,query)):[]
  const tools=[['projects/rover','Save the rover'],['projects/ghost','Fix the ghost print'],['projects/cooling','Keep the camera cool'],
    ['harder/06-03?part=gauge','One gauge, two readings · camera and laser scanner'],['harder/06-03?part=stop','The third support · reactions and compatibility'],
    ['harder/06-03','Under the bracket · solid camera rail'],['harder/06-03?part=flanges','A narrower rail · I-section and flanges'],
    ['practice/fault','Weekly mystery fault'],['placement','Placement check'],['exam','Cumulative exam'],['account','Account & sign in'],['reference','Formula sheet']]
  const links=primary.concat(more,query?tools:[]).filter(([,label])=>hits(label,query))
  const termMatch=value?.some(a=>a.terms.some(([t])=>hits(t,query)))
  return <>
    <label className="line-search"><Search size={22}/><input type="search" maxLength={120} aria-label="Find lessons, rigs and tools" data-initial-focus={close?'':undefined} placeholder="Taylor series, camera, 06.03…" value={term} onChange={e=>set(e.target.value)}/></label>
    {query&&<small role="status">{matches.length} {matches.length===1?'lesson':'lessons'}{examples.length?' · '+examples.length+' worked '+(examples.length===1?'case':'cases'):''}{courseHits.length?' · '+courseHits.length+' coursework '+(courseHits.length===1?'match':'matches'):''}{indexError?' · Searching titles and subjects only':''}</small>}
    <div className="search-results">
      {query&&termMatch&&<Link href={'/reference/glossary?q='+encodeURIComponent(query)} onClick={close}>Definitions matching “{query}” <ChevronRight size={17}/></Link>}
      {links.map(([path,name])=><Link href={'/'+path} key={path} onClick={close}>{name}<ChevronRight size={17}/></Link>)}
      {courseHits.slice(0,6).map(r=><Link href={r.href} key={r.href} className="course-result" onClick={close}>
        <span><small>{r.caption}</small> {r.title}</span><ChevronRight size={17}/>
      </Link>)}
      {courseHits.length>6&&<Link href={'/courses?find='+encodeURIComponent(query)+'#sequence'} onClick={close}>All coursework matches <ChevronRight size={17}/></Link>}
      {matchesForTools.map(t=><Link href={'/tools/'+t.id} key={'tool-'+t.id} onClick={close}>
        <span><small>Calculator</small> {t.name}</span><ChevronRight size={17}/>
      </Link>)}
      {matches.map(s=><div key={s.id}><Link href={'/lesson/'+s.id} onClick={close}><small>{s.id.replace('-','.')}</small> <span>{s.title}</span></Link>{query&&<Link className="mini" href={'/reference/'+s.id} onClick={close} aria-label={'Formula · '+s.title}>Formula</Link>}<Link href={'/lab/'+s.id} onClick={close} aria-label={'Lab · '+s.title}>Lab</Link></div>)}
      {examples.map(c=><Link href={c.href} key={'case-'+c.id} onClick={close}>
        <span><small>Example · {c.id.replace('-','.')}</small> {c.title}</span><ChevronRight size={17}/>
      </Link>)}
      {mathMatches.map(([id,title])=><Link href={'/math/'+id} key={'math-'+id} onClick={close}>
        <span><small>Math · {id.replace('-','.')}</small> {title}</span><ChevronRight size={17}/>
      </Link>)}
      {!matches.length&&!links.length&&!examples.length&&!mathMatches.length&&!matchesForTools.length&&!courseHits.length&&<p>No entries match that search. Try one word or open the <Link href="/reference" onClick={close}>equation index</Link>.</p>}
    </div>
  </>
}
export function Header(){
  const {section,url}=useRoute()
  const [search,setSearch]=useState(false),[menu,setMenu]=useState(false)
  const db=useVault()
  const access=useAccount()
  const initials=access.user?.handle.slice(0,2).toUpperCase()
  const firstLook=(section===''&&!db.get('journey')||section==='welcome')&&db.scope==='guest'
  const direct=firstLook&&(access.mode==='private'||access.mode==='local')
  const menuRef=useRef<HTMLDivElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  useLayoutEffect(()=>{setSearch(false);setMenu(false)},[url])
  useEffect(()=>{
    const shortcut=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){if(menu){setMenu(false);trigger.current?.focus()};return}
      if(document.querySelector('dialog[open]')||e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable]'))return
      if((e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        if(menu)trigger.current?.focus()
        setSearch(true)
        setMenu(false)
      }
    }
    const outside=(e:PointerEvent)=>{if(e.target instanceof Element&&!menuRef.current?.contains(e.target))setMenu(false)}
    window.addEventListener('keydown',shortcut);window.addEventListener('pointerdown',outside)
    return()=>{window.removeEventListener('keydown',shortcut);window.removeEventListener('pointerdown',outside)}
  },[menu])
  return <header className="mast">
    <a className="skip" href="#content" onClick={()=>document.getElementById('content')?.focus()}>Skip to content</a>
    <Logo/>
    <nav className="main-nav" aria-label="Workshop">
      <Link href="/courses" aria-current={section==='courses'?'page':undefined}>Courses</Link>
      <Link href="/learn" aria-current={section==='learn'?'page':undefined}>Lessons</Link>
      <Link href="/lab" aria-current={section==='lab'?'page':undefined}>Workshop</Link>
      <button onClick={()=>setSearch(true)} aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" title="Search the index (Ctrl or ⌘ + K)">Index</button>
    </nav>
    <div className="utilities" ref={menuRef} onBlur={e=>{
      if(e.relatedTarget instanceof Node&&!e.currentTarget.contains(e.relatedTarget))setMenu(false)
    }}>
      {direct&&<Link className="guest-account" href="/account">Sign in <ArrowUpRight size={21}/></Link>}
      <button ref={trigger} className={direct?'profile compact-drawer':'profile'} title="Account and workshop menu" aria-label={menu?'Close account and workshop menu':(initials||'My desk')+' · Account and workshop menu'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}
        onKeyDown={e=>{
          // Enter an open drawer at its first destination even when the
          // browser omits links from the normal Tab order.
          if(!menu||e.key!=='Tab'||e.shiftKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return
          const first=menuRef.current?.querySelector<HTMLAnchorElement>('.nav-drawer a[href]')
          if(!first)return
          e.preventDefault()
          first.focus()
        }}>
        {menu?<X size={23}/>:<><span className="mobile-menu"><Menu/></span>
        {firstLook?<span className="guest-link">My desk <ArrowUpRight size={21}/></span>:<span className="avatar">{initials||<UserRound size={20}/>}</span>}</>}
      </button>
      {menu&&<nav tabIndex={-1} className="nav-drawer" aria-label="All areas"><Link href="/account" onClick={()=>setMenu(false)}>{access.user?'@'+access.user.handle:'Account & sign in'}<UserRound size={16}/></Link>{access.user&&<button disabled={access.syncing} onClick={()=>accounts.sync()}>{access.syncing?'Syncing…':db.dirty?'Sync now · '+db.dirty+' local':'Sync now'}</button>}<button aria-haspopup="dialog" onClick={()=>{trigger.current?.focus();setMenu(false);setSearch(true)}}>Search the index <Search size={18}/></button>{primary.concat(more).map(([path,name])=><Link href={'/'+path} key={path} onClick={()=>setMenu(false)}>{name}<ChevronRight size={17}/></Link>)}</nav>}
    </div>
    {search&&<Modal title="Index" close={()=>setSearch(false)}><IndexList close={()=>setSearch(false)}/></Modal>}
  </header>
}
export function Footer(){
  return <footer className="foot"><nav aria-label="Site map">{primary.concat([['index','Index'],['projects','Design projects'],['settings','Settings'],['about','Privacy']]).map(([key,label])=><Link key={key} href={'/'+key}>{label}</Link>)}</nav>
    <Link className="mono muted" href="/status">Edition 02 / {__BUILD__}</Link></footer>
}
