import {useSyncExternalStore} from 'react'
import {focusFragment} from './fragment'
import type {AnchorHTMLAttributes} from 'react'
const watch=(f:()=>void)=>{
  window.addEventListener('popstate',f)
  window.addEventListener('hashchange',f)
  return ()=>{
    window.removeEventListener('popstate',f)
    window.removeEventListener('hashchange',f)
  }
}
export const current=()=>location.pathname+location.search+location.hash
export const safeRoute=(url:unknown):url is string=>typeof url==='string'&&/^\/(?!\/)[a-z0-9/?=&.%#:_~-]*$/i.test(url)
export function go(to:string,replace=false){
  if(!safeRoute(to))return
  if(to===current())return
  history[replace?'replaceState':'pushState']({},'',to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
export function useRoute(){
  const url=useSyncExternalStore(watch,current,()=>'/')
  const u=new URL(url,'https://mechanical-mastery.vercel.app')
  const path=u.pathname.replace(/\/$/,'')||'/'
  const [section='',id='',mode='']=path.split('/').slice(1)
  return {path,section,id,mode,url,query:u.searchParams,hash:u.hash}
}
export function Link({href,onClick,children,...rest}:AnchorHTMLAttributes<HTMLAnchorElement>&{href:string}){
  return <a {...rest} href={href} onClick={e=>{
    onClick?.(e)
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||rest.target||rest.download!=null)return
    // A repeated jump emits no hashchange. Restore keyboard focus as well as
    // scroll position when the reader uses the same link a second time.
    if(location.hash&&(href===location.hash||href===current())){
      e.preventDefault()
      focusFragment(location.hash)
    }else if(safeRoute(href)){
      e.preventDefault()
      go(href)
    }
  }}>{children}</a>
}
export {digits,readable} from '../rigs/format'
export const shortDate=(at:number)=>new Date(at).toLocaleDateString(undefined,{month:'short',day:'numeric'})
