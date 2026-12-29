import type {Exercise} from './types'

// A deterministic Fisher–Yates shuffle for presentation only. The public
// prompt identifies the question across devices, readers and worksheets.
// The value stored for a selection is still its original index. Neither the
// key nor the wording or length of an option affects its position.
export function displayed<T extends Pick<Extract<Exercise,{kind:'choice'}>,'options'|'prompt'>>(task:T){
  let state=2166136261
  for(const letter of task.prompt)state=Math.imul(state^letter.codePointAt(0)!,16777619)
  function next(){
    state=(state+0x6d2b79f5)|0
    let x=Math.imul(state^(state>>>15),1|state)
    x^=x+Math.imul(x^(x>>>7),x|61)
    return ((x^(x>>>14))>>>0)/4294967296
  }
  const order=task.options.map((option,index)=>({option,index}))
  for(let end=order.length-1;end>0;end--){
    const j=Math.floor(next()*(end+1)),temp=order[end]
    order[end]=order[j]
    order[j]=temp
  }
  return order
}
