import {useEffect,useMemo,useState} from 'react'
import {vault,useVault,sessionId,uid} from './vault'
import type {Attempt,Exposure,Journey,Submission,Confidence,Activity,Clock} from './study'
import {clock,uniqueAttempts,evidenceFor,dayAt} from './study'
import type {Item,Answer,Grade} from '../bank/types'
import {safeRoute} from './route'
import {skillFor} from '../course/catalog'
export type SavedRun={id:string,skill:string,title:string,values:Record<string,number>,note?:string,time?:number,route?:string,success?:boolean,failed?:string}
export type BuildReview={id:string,title:string,skill:string,run:string,decision:string,evidence:string,assumption:string,test:string,passed:boolean,twist:boolean}
export function historyRows(){
  return uniqueAttempts([...vault.list<Attempt>('answer:').flatMap(r=>r.value?[r.value]:[]),
    ...vault.list<Submission>('submit:').flatMap(s=>s.value?.rows??[])])
}
export const exposureList=()=>vault.list<Exposure>('seen:').map(r=>r.value!)
export function useBook(){
  const db=useVault(),v=db.snapshot()
  const [day,set]=useState(()=>dayAt(Date.now()))
  useEffect(()=>{
    const tick=()=>set(dayAt(Date.now()))
    const token=setInterval(tick,30000)
    window.addEventListener('focus',tick)
    return ()=>{clearInterval(token);window.removeEventListener('focus',tick)}
  },[])
  return useMemo(()=>evidenceFor(historyRows(),exposureList()),[v,day])
}
export function makeAttempt(question:string,item:Item,answer:Answer,grade:Grade,activity:Activity,confidence:Confidence,hints=0,reveal=false,tries=1,timer:Clock=clock,id=uid()):Attempt{
  const at=timer.now()
  // Normalize any optional authoring fields before storage and transport.
  return JSON.parse(JSON.stringify({id,at,day:timer.day(at),session:sessionId,question,item,answer,grade,activity,confidence,hints,reveal,try:tries}))
}
export function record(a:Attempt){
  if(!vault.entry('answer:'+a.id))vault.put('answer:'+a.id,a)
}
export function see(skill:string,kind:Exposure['kind']){
  const key='seen:'+skill+':'+kind
  if(!vault.entry(key))vault.put(key,{skill,kind,at:Date.now()})
}
export function remember(j:Journey){
  if(!safeRoute(j.route)||!skillFor(j.id))return
  if(JSON.stringify(j)!==JSON.stringify(vault.get('journey')))vault.put('journey',j)
}
export function useJourney(j:Journey){
  const {id,name,detail,route,minutes}=j
  useEffect(()=>{remember({id,name,detail,route,minutes})},[id,name,detail,route,minutes])
}
export function lastVisit(){
  const j=vault.get<Journey>('journey')
  return j&&safeRoute(j.route)&&skillFor(j.id)?j:undefined
}
