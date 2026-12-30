import type {KeyboardEvent} from 'react'

/** Native key scrolling varies by engine, including which ancestor moves.
 * Own unmodified horizontal navigation only inside an overflowing drawing
 * or equation. Leave text selections and browser shortcuts alone. */
export function panAcross(event:KeyboardEvent<HTMLDivElement>){
  if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return
  const view=event.currentTarget
  if(event.target!==view)return
  const end=view.scrollWidth-view.clientWidth
  if(end<=1)return
  const step=Math.min(96,Math.max(32,Math.round(view.clientWidth/6)))
  switch(event.key){
    case 'ArrowRight':view.scrollLeft=Math.min(end,view.scrollLeft+step);break
    case 'ArrowLeft':view.scrollLeft=Math.max(0,view.scrollLeft-step);break
    case 'Home':view.scrollLeft=0;break
    case 'End':view.scrollLeft=end;break
    default:return
  }
  event.preventDefault()
}
