import {setupIds} from '../bank/scenario'
import {examProfile} from '../bank/blueprint'
import {exposed,reviewChoices,type Evidence} from './study'

/** Exhausting the available machines is possible. New values on the same
 * machine still make useful practice but cannot demonstrate transfer. */
export function familiarOnly(e:Evidence){
  if(!e.needsApplication)return false
  const seen=new Set(e.setups)
  return !reviewChoices(e).some(slot=>slot!=='concept'&&setupIds(e.skill,slot).some(s=>!seen.has(s)))
}
export function reviewLabel(e:Evidence){
  if(e.repair)return 'Recheck a recent miss'
  if(familiarOnly(e))return 'Familiar practice'
  return e.needsApplication?'Try a different application':'Recall from memory'
}
export function testOption(e:Evidence){
  if(!familiarOnly(e))return
  const chapter=e.skill.slice(0,2)
  const forms=(['A','B'] as const).map(form=>{
    const seen=new Set(e.rows.filter(r=>exposed(r)&&r.item.form===form&&['test1','test2'].includes(r.item.slot)).map(r=>r.item.slot))
    return {form,used:seen.size}
  })
  const next=forms.sort((a,b)=>a.used-b.used)[0]
  if(next.used<2)return {href:'/test/'+chapter+'?form='+next.form,title:'Chapter '+chapter+' · Form '+next.form,length:8}
  const form=examProfile(e.skill).form
  if(setupIds(e.skill,'exam').some(s=>!e.setups.includes(s)))return {href:'/exam?form='+form,title:'Cumulative exam · Form '+form,length:24}
}
