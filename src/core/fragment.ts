/** Follow a link into a lazy chapter when the target actually mounts. Stop
 * waiting if the visitor moves on, including within the loading page. */
export function focusFragment(hash:string){
  let id:string
  try{id=decodeURIComponent(hash.slice(1))}catch{return}
  if(!id)return
  const stop=new AbortController()
  const observer=new MutationObserver(check)
  const timer=window.setTimeout(finish,30000)
  function finish(){
    observer.disconnect()
    stop.abort()
    window.clearTimeout(timer)
  }
  function check(){
    const target=document.getElementById(id)
    if(!target||!target.isConnected)return
    finish()
    // Changing a linked choice in place must not scroll a focused control
    // away from its context on every arrow key.
    if(target===document.activeElement)return
    if(!target.hasAttribute('tabindex')&&target.tabIndex<0){
      target.tabIndex=-1
      target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true})
    }
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'start',behavior:'instant'})
  }
  for(const event of ['pointerdown','keydown','wheel','touchstart']){
    window.addEventListener(event,finish,{once:true,passive:true,capture:true,signal:stop.signal})
  }
  observer.observe(document.getElementById('root')??document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['id']})
  check()
  return finish
}
