import {testClock} from './testTime'
import type {Sheet} from './sheets'
import {vault} from './vault'
import {accounts} from '../account/client'

/** A clock continues outside the test page. Resume from a suspended or
 * closed tab using the stored deadline, never the time of the next visit.
 * Load the question code only when a timed test actually needs grading. */
export function observeDeadlines(){
  let alarm=0,revision=-1,scope='',busy=false,closed=false
  const active=()=>vault.scope==='guest'||accounts.snapshot().user?.id===vault.scope
  const valid=()=>!closed&&active()
  async function consider(force=false){
    if(closed||busy)return
    const nextScope=active()?vault.scope:''
    if(!force&&nextScope===scope&&vault.sheetSnapshot()===revision)return
    window.clearTimeout(alarm)
    scope=nextScope
    revision=vault.sheetSnapshot()
    if(!scope)return
    const remaining=vault.list<Sheet>('sheet:').reduce((due,{value:s})=>
      !s||s.finished||!s.deadline||!['chapter','cumulative'].includes(s.kind)||vault.entry('submit:'+s.id)?
        due:Math.min(due,s.deadline-testClock(s)),Infinity)
    if(!Number.isFinite(remaining))return
    if(remaining>0){
      alarm=window.setTimeout(refresh,Math.min(remaining,2_147_483_647))
      return
    }
    busy=true
    let failed=false
    try{
      const {expireAll}=await import('./cards')
      if(valid()&&vault.scope===scope)expireAll()
    }catch{failed=true}
    finally{
      busy=false
      if(!closed){
        if(failed)alarm=window.setTimeout(refresh,15000)
        else if(revision!==vault.sheetSnapshot()||scope!==vault.scope)refresh()
      }
    }
  }
  const refresh=()=>void consider(true)
  const update=()=>void consider()
  const unwatch=vault.subscribe(update)
  const detach=accounts.subscribe(update)
  window.addEventListener('focus',refresh)
  window.addEventListener('pageshow',refresh)
  document.addEventListener('visibilitychange',refresh)
  refresh()
  return ()=>{
    closed=true
    window.clearTimeout(alarm)
    window.removeEventListener('focus',refresh)
    window.removeEventListener('pageshow',refresh)
    document.removeEventListener('visibilitychange',refresh)
    unwatch();detach()
  }
}
