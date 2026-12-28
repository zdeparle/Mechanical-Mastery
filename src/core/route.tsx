import {useSyncExternalStore} from 'react'
import type {AnchorHTMLAttributes} from 'react'
const watch=(f:()=>void)=>{window.addEventListener('popstate',f);return ()=>window.removeEventListener('popstate',f)}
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
    if(!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&!e.shiftKey&&safeRoute(href)&&!rest.target){
      e.preventDefault();go(href)
    }
  }}>{children}</a>
}
/** Display rounding only. Guard floating point ties at a decimal half, e.g. 3.125 mm. */
export function digits(n:number,places=2){
  if(!Number.isFinite(n))return '—'
  const step=10**places
  const value=Math.round((Math.abs(n)+Number.EPSILON*Math.max(1,Math.abs(n))*2)*step)/step
  return (n<0&&value?'−':'')+value.toFixed(places)
}
export const readable=(n:number,d=2)=>digits(n,d).replace(/(\.[0-9]*?)0+$/,'$1').replace(/\.$/,'')
export const shortDate=(at:number)=>new Date(at).toLocaleDateString(undefined,{month:'short',day:'numeric'})
