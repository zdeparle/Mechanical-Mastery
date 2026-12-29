import type {Sheet} from './sheets'

type Paper=Pick<Sheet,'id'|'started'|'deadline'|'observed'>
export const floorTime=(s:Paper,now:number)=>Math.max(now,s.started,s.observed??0)

/** Do not write a full exam every second. Within one page lifetime, use
 * elapsed monotonic time as a lower bound even if the wall clock moves back.
 * On another page/device, resume from the wall deadline and last edit. */
export function makeTestClock(){
  const anchors=new Map<string,{wall:number,tick:number}>()
  return (s:Paper,wall=Date.now(),tick=performance.now())=>{
    if(!s.deadline)return wall
    const key=s.id+'/'+s.started+'/'+s.deadline
    const old=anchors.get(key)
    const elapsed=old?old.wall+Math.max(0,tick-old.tick):s.started
    const current=Math.max(floorTime(s,wall),elapsed)
    if(current>=s.deadline){
      anchors.set(key,{wall:s.deadline,tick})
      if(anchors.size>512)anchors.delete(anchors.keys().next().value!)
      return s.deadline
    }
    if(!old||current>elapsed||tick<old.tick)anchors.set(key,{wall:current,tick})
    if(anchors.size>512)anchors.delete(anchors.keys().next().value!)
    return Math.floor(current)
  }
}
export const testClock=makeTestClock()
