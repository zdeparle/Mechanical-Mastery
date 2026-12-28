import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,ChevronRight,Menu,Search,UserRound,X} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {skills,chapterFor} from '../course/catalog'
import {Modal} from './base'
import {useVault} from '../core/vault'

export function Logo(){
  return <Link href="/" className="brand" aria-label="Mechanical Mastery, home">
    <svg viewBox="0 0 56 40" width="56" height="40" aria-hidden="true"><path fill="currentColor" d="M1 39V22L26 1v21L1 39Zm25-17h8L54 1v38L26 22Z"/></svg><span>Mechanical Mastery</span>
  </Link>
}
export const primary=[['today','Today'],['learn','Lessons'],['lab','Workshop'],['practice','Practice'],['progress','Progress']]
export const more=[['reference','Equations & calculators'],['reference/glossary','Glossary'],['notebook','Notes & clips'],['mistakes','Mistake notebook'],['projects','Design projects'],['settings','Settings & data'],['about','Method & privacy'],['status','Build log']]
export function IndexList({close}:{close?:()=>void}){
  const [term,set]=useState('')
  const query=term.trim().toLowerCase().replace(/^(\d\d)\./,'$1-')
  const hits=(s:string)=>query.split(/\s+/).every(w=>s.toLowerCase().includes(w))
  const matches=skills.filter(s=>hits([s.title,s.id,chapterFor(s.id).name,chapterFor(s.id).machine,chapterFor(s.id).build,s.id==='06-03'?'night shoot why does the shot drift':''].join(' ')))
  const links=primary.concat(more).filter(([,label])=>hits(label))
  return <>
    <label className="line-search"><Search size={22}/><input type="search" aria-label="Find lessons, rigs and tools" autoFocus={!!close} placeholder="Preload, camera, 06.03…" value={term} onChange={e=>set(e.target.value)}/></label>
    <div className="search-results">
      {links.map(([path,name])=><Link href={'/'+path} key={path} onClick={close}>{name}<ChevronRight size={17}/></Link>)}
      {matches.map(s=><div key={s.id}><Link href={'/lesson/'+s.id} onClick={close}><small>{s.id.replace('-','.')}</small> {s.title}</Link><Link href={'/lab/'+s.id} onClick={close} aria-label={'Open '+s.title+' rig'}>Lab</Link></div>)}
      {!matches.length&&!links.length&&<p>No entries match that search. Try one word or open the <Link href="/reference" onClick={close}>equation index</Link>.</p>}
    </div>
  </>
}
export function Header(){
  const {section,url}=useRoute()
  const [search,setSearch]=useState(false),[menu,setMenu]=useState(false)
  const db=useVault()
  const initials=db.get<{initials:string}>('profile')?.initials
  const menuRef=useRef<HTMLDivElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  useEffect(()=>{setSearch(false);setMenu(false)},[url])
  useEffect(()=>{
    const shortcut=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){if(menu){setMenu(false);trigger.current?.focus()};return}
      if(document.querySelector('dialog[open]')||e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable]'))return
      if(((e.metaKey||e.ctrlKey)&&e.key==='k')||e.key==='/'){e.preventDefault();setSearch(true);setMenu(false)}
    }
    const outside=(e:PointerEvent)=>{if(e.target instanceof Element&&!menuRef.current?.contains(e.target))setMenu(false)}
    window.addEventListener('keydown',shortcut);window.addEventListener('pointerdown',outside)
    return()=>{window.removeEventListener('keydown',shortcut);window.removeEventListener('pointerdown',outside)}
  },[menu])
  return <header className="mast">
    <a className="skip" href="#content" onClick={()=>document.getElementById('content')?.focus()}>Skip to content</a>
    <Logo/>
    <nav className="main-nav" aria-label="Workshop">
      <Link href="/learn" aria-current={section==='learn'?'page':undefined}>Lessons</Link>
      <Link href="/lab" aria-current={section==='lab'?'page':undefined}>Workshop</Link>
      <button onClick={()=>setSearch(true)} aria-haspopup="dialog" title="Search the index (/)">Index</button>
    </nav>
    <div className="utilities" ref={menuRef}>
      <button ref={trigger} className="profile" title="Account and workshop menu" aria-label="Account and workshop menu" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>
        {menu?<X size={23}/>:<><span className="mobile-menu"><Menu/></span>
        {section===''&&!db.get('journey')&&db.scope==='guest'?<span className="guest-link">My desk <ArrowUpRight size={21}/></span>:<span className="avatar">{initials||<UserRound size={20}/>}</span>}</>}
      </button>
      {menu&&<nav className="nav-drawer" aria-label="All areas"><button onClick={()=>{setMenu(false);setSearch(true)}}>Search the index <Search size={18}/></button>{primary.concat(more).map(([path,name])=><Link href={'/'+path} key={path} onClick={()=>setMenu(false)}>{name}<ChevronRight size={17}/></Link>)}</nav>}
    </div>
    {search&&<Modal title="Index" close={()=>setSearch(false)}><IndexList close={()=>setSearch(false)}/></Modal>}
  </header>
}
export function Footer(){
  return <footer className="foot"><nav aria-label="Site map">{primary.concat([['index','Index'],['projects','Design projects'],['settings','Settings'],['about','Privacy']]).map(([key,label])=><Link key={key} href={'/'+key}>{label}</Link>)}</nav>
    <Link className="mono muted" href="/status">Edition 02 / {__BUILD__}</Link></footer>
}
