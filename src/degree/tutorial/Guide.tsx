import {lazy,Suspense,useMemo,useState,useEffect} from 'react'
import {ChevronDown} from 'lucide-react'
import {useRoute} from '../../core/route'
import {useVault} from '../../core/vault'
import {EarlierGuide} from './EarlierGuide'
import {priorExamples} from './prior'
import {tutorials} from '../tutorials'
import type {Week} from '../types'
import {exampleId,exampleProgress,type GuidedItem} from './record'

type Props={item:GuidedItem,example:Week['worked'][number]}

export function Guide({item,example}:Props){
  const db=useVault()
  const id=exampleId(item.example)
  const {hash}=useRoute()
  const [opened,toggle]=useState(hash==='#'+id)
  useEffect(()=>{if(hash==='#'+id)toggle(true)},[id,hash])
  const state=exampleProgress(db,item)
  const total=state.skipped+state.tried
  const Body=useMemo(()=>lazy(async()=>{
    const pub=tutorials.find(s=>s.course===item.course)!
    const [{default:Page},rows]=await Promise.all([import('./Walkthrough'),pub.read()])
    const tutorial=rows.find(t=>t.week===item.week)!
    return {default:()=> <Page item={item} tutorial={tutorial} example={example}/>}
  }),[item,example])
  return <><details className="fold guided-example" open={opened} onToggle={e=>toggle(e.currentTarget.open)}>
    <summary>
      <span>{total===2?'Review the guided example':total||state.pending?'Continue the guided example':'Try two steps yourself'}</span>
      <ChevronDown size={17} aria-hidden/>
    </summary>
    {opened&&<Suspense fallback={<p role="status">Opening guided example…</p>}><Body/></Suspense>}
  </details>
  <EarlierGuide records={priorExamples(db,item)}/></>
}
