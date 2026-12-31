import {useEffect,useMemo,useState,useSyncExternalStore} from 'react'
import {vault,sessionId,uid} from './vault'
import type {Attempt,Exposure,Journey,Submission,Confidence,Activity,Clock} from './study'
import {clock,uniqueAttempts,evidenceFor,dayAt} from './study'
import type {Assessment} from '../design/schema'
import type {Item,Answer,Grade} from '../bank/types'
import {safeRoute} from './route'
import {newerStudy} from './studyReturn'
import {skillFor} from '../course/catalog'
export type SavedRun={id:string,skill:string,title:string,values:Record<string,number>,note?:string,time?:number,route?:string,success?:boolean,failed?:string}
export type BuildReview={id:string,title:string,skill:string,run:string,decision:string,evidence:string,assumption:string,test:string,passed:boolean,twist:boolean,checked?:boolean,assessment?:Assessment}
let rowCache:{revision:number,rows:Attempt[]}|undefined
export function historyRows(){
  const revision=vault.evidenceSnapshot()
  if(rowCache?.revision!==revision){
    const rows=uniqueAttempts([...vault.list<Attempt>('answer:').flatMap(r=>r.value?[r.value]:[]),
      ...vault.list<Submission>('submit:').flatMap(s=>s.value?.rows??[])])
    rowCache={revision,rows}
  }
  return rowCache.rows.slice()
}
export const exposureList=()=>vault.list<Exposure>('seen:').map(r=>r.value!)
function calendarTick(){
  const now=Date.now()
  return dayAt(now)+'/'+Math.floor(now/60000)
}
export function useBook(){
  const revision=useSyncExternalStore(vault.subscribe,vault.evidenceSnapshot,vault.evidenceSnapshot)
  const [when,set]=useState(calendarTick)
  useEffect(()=>{
    const tick=()=>{if(!document.hidden)set(calendarTick())}
    const token=setInterval(tick,30000)
    window.addEventListener('focus',tick)
    document.addEventListener('visibilitychange',tick)
    return ()=>{
      clearInterval(token)
      window.removeEventListener('focus',tick)
      document.removeEventListener('visibilitychange',tick)
    }
  },[])
  return useMemo(()=>evidenceFor(historyRows(),exposureList()),[revision,when])
}
export function makeAttempt(question:string,item:Item,answer:Answer,grade:Grade,activity:Activity,confidence:Confidence,hints=0,reveal=false,tries=1,timer:Clock=clock,id=uid()):Attempt{
  const at=timer.now()
  // Normalize any optional authoring fields before storage and transport.
  const day=timer.day(at)
  return JSON.parse(JSON.stringify({id,at,day,session:sessionId(day),question,item,answer,grade,activity,confidence,hints,reveal,try:tries}))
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
  // Returning to an unchanged setup after working in a course is still
  // a new visit. Do not churn the saved clock on ordinary rerenders.
  if(JSON.stringify(j)!==JSON.stringify(vault.get('journey'))||newerStudy(vault))vault.put('journey',j)
}
export function useJourney(j:Journey,active=true){
  const {id,name,detail,route,minutes}=j
  useEffect(()=>{if(active)remember({id,name,detail,route,minutes})},[id,name,detail,route,minutes,active])
}
export function lastVisit(){
  const j=vault.get<Journey>('journey')
  return j&&safeRoute(j.route)&&skillFor(j.id)?j:undefined
}
