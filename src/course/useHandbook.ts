import {useEffect,useState} from 'react'
import {parseHandbook,article} from './handbook'
import type {Index} from './handbook'
import {publicText} from '../core/publicText'
import {skills} from './catalog'

let request:Promise<Index>|undefined,ready:Index|undefined
async function read(){
  if(import.meta.env.DEV){
    const {getLesson}=await import('./book')
    return parseHandbook(await Promise.all(skills.map(async s=>article(await getLesson(s.id)))))
  }
  const res=await fetch(publicText('/handbook.json'))
  if(!res.ok)throw Error('The handbook could not load. Check your connection.')
  return parseHandbook(await res.json())
}
export function useHandbook(active=true){
  const [value,publish]=useState<Index|undefined>(ready)
  const [error,warn]=useState<string>()
  const [tries,attempt]=useState(0)
  useEffect(()=>{
    if(!active||value)return
    let live=true
    warn(undefined)
    request??=read().then(index=>(ready=index)).catch(e=>{request=undefined;throw e})
    request.then(index=>{if(live)publish(index)}).catch(()=>{if(live)warn('The full index isn’t available. Reconnect to load equation and glossary entries.')})
    return ()=>{live=false}
  },[active,tries,!!value])
  return {value,error,retry:()=>attempt(n=>n+1)}
}
