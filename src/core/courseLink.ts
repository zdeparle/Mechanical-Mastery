import {safeRoute} from './route'

/** The public reader can receive focus before React has loaded a course.
 * Keep that link usable during the short interval between the two documents. */
export function keepCourseLink(root:HTMLElement){
  if(!/^\/courses(?:\/|$)/.test(location.pathname)||location.hash)return
  const paper=root.querySelector('main:not(#content)')
  if(!paper)return
  const start=location.href
  const stop=new AbortController()
  const observer=new MutationObserver(restore)
  const timer=window.setTimeout(finish,15000)
  let href:string|undefined

  function finish(){
    observer.disconnect()
    stop.abort()
    window.clearTimeout(timer)
  }
  function remember(){
    const a=document.activeElement
    if(!paper?.isConnected)return finish()
    const url=a instanceof HTMLAnchorElement&&paper.contains(a)&&!a.target&&!a.hasAttribute('download')
      ?a.getAttribute('href'):null
    href=safeRoute(url)&&url.startsWith('/courses')?url:undefined
  }
  function restore(){
    if(paper?.isConnected)return
    if(!href||location.href!==start||document.activeElement!==document.body)return finish()
    const next=Array.from(root.querySelectorAll<HTMLAnchorElement>('main#content a[href]'))
      .find(a=>a.getAttribute('href')===href&&a.getClientRects().length)
    if(!next)return
    finish()
    next.focus()
  }
  function key(event:KeyboardEvent){
    if(paper?.isConnected)return
    finish()
    if(!href||event.defaultPrevented||event.repeat||event.isComposing||event.key!=='Enter'||
      event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||location.href!==start||
      event.target!==document.body||document.activeElement!==document.body)return
    event.preventDefault()
    location.assign(href)
  }
  const options={signal:stop.signal}
  window.addEventListener('focusin',remember,options)
  window.addEventListener('keydown',key,options)
  for(const event of ['pointerdown','wheel','touchstart','pagehide','popstate','hashchange']){
    window.addEventListener(event,finish,{...options,passive:true,once:true})
  }
  remember()
  observer.observe(root,{childList:true,subtree:true})
}
