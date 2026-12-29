/** A reader can open the paper version well before the interactive lesson
 * arrives. Carry only disclosure keys and a screen position across the swap.
 * There is no account state in the static document. */
export interface ReadingStart {
  id:string
  opened:Set<string>
  active?:string
  anchor:string
  y:number
}
let pending:ReadingStart|undefined
export function keepReading(){
  const article=document.querySelector<HTMLElement>('article[data-reading]')
  const id=article?.dataset.reading
  if(!article||!id||!['/lesson/'+id,'/lesson/'+id+'/text'].includes(location.pathname.replace(/\/$/,'')))return
  const focused=document.activeElement?.closest<HTMLDetailsElement>('details[data-reveal]')
  const active=focused&&article.contains(focused)?focused.dataset.reveal:undefined
  const shown=[...article.querySelectorAll<HTMLDetailsElement>('details[data-reveal][open]')]
  // A fragment can focus a closed summary before the application starts.
  // That browser action alone is not a request to switch to the reader.
  if(!shown.length&&focused?.querySelector(':scope > summary:target'))return
  const anchor=active?focused:shown.find(d=>d.getBoundingClientRect().bottom>0)??shown.at(-1)
  if(!anchor?.dataset.reveal)return
  pending={id,opened:new Set(shown.map(d=>d.dataset.reveal!)),active,
    anchor:anchor.dataset.reveal,y:anchor.getBoundingClientRect().top}
  // On a direct lesson URL, interacting with the paper version is an
  // explicit choice to read. A normal visit still opens the machine.
  if(!location.pathname.replace(/\/$/,'').endsWith('/text')){
    history.replaceState(history.state,'','/lesson/'+id+'/text'+location.hash)
  }
  window.addEventListener('popstate',()=>{pending=undefined},{once:true})
}
export const readingStart=(id:string)=>pending?.id===id?pending:undefined
export function restoreReading(state?:ReadingStart){
  if(!state||state!==pending)return
  pending=undefined
  const article=document.querySelector('article[data-reading="'+state.id+'"]')
  if(!article)return
  const disclosures=article.querySelectorAll<HTMLDetailsElement>('details[data-reveal]')
  let anchor:HTMLDetailsElement|undefined
  for(const item of disclosures){
    const key=item.dataset.reveal!
    if(state.opened.has(key))item.open=true
    if(key===state.anchor)anchor=item
  }
  if(!anchor||document.activeElement!==document.body)return
  if(state.active)anchor.querySelector('summary')?.focus({preventScroll:true})
  const y=Math.min(Math.max(0,state.y),Math.max(0,innerHeight-60))
  window.scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:'instant'})
}
