/** Keep the next action in view when a learner's last button has gone away.
 * Called from the local action only, never from a timer or a synced answer. */
export function focusWorkshop(target:HTMLElement|null|undefined){
  if(!target)return
  target.focus({preventScroll:true})
  const field=target.closest<HTMLElement>('.field')
  const box=field&&field.offsetHeight<innerHeight-40?field:target
  const {top,bottom,height}=box.getBoundingClientRect()
  if(top<12||bottom>innerHeight-12){
    box.scrollIntoView({block:height>innerHeight-8?'start':'center',inline:'nearest'})
  }
}
