import {useEffect,useMemo,useState} from 'react'
import {useVault} from '../../core/vault'
import {history} from '../desk'
import {useToday} from '../recall/Reminder'
import {courseRecord} from '../record/track'
import type {Course} from '../catalog'
import {choose} from './choose'
import {findings,type Findings} from './findings'

const empty:Findings={items:[],samples:[],missing:false}
export function useAdvice(c:Course,week?:string){
  const db=useVault(),today=useToday(),revision=db.snapshot()
  const book=useMemo(()=>courseRecord(db,c,history(c.id),today),[db,c,today,revision])
  const [result,setResult]=useState<{book:typeof book,report:Findings,week?:string}>()
  const [attempt,setAttempt]=useState(0)
  useEffect(()=>{
    if(book.active.length)return
    let live=true
    findings(db,book,week).then(report=>{
      if(live&&db.snapshot()===revision)setResult({book,report,week})
    })
    return ()=>{live=false}
  },[db,book,revision,attempt,week])
  // Never let a delayed import from a previous course or profile fill this one.
  const fresh=result?.book===book&&result.week===week
  const loading=!book.active.length&&!fresh
  const report=fresh?result.report:empty
  return {book,selection:choose(book,report,week),loading,retry:()=>{
    setResult(undefined)
    setAttempt(n=>n+1)
  }}
}
