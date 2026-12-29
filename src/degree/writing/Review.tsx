import {lazy,Suspense,useMemo} from 'react'
import {Download} from 'lucide-react'
import {Fold} from '../../ui/base'
import {useSaved,useVault} from '../../core/vault'
import type {WeekEntry} from '../mark'
import type {Week} from '../types'
import {writing} from '../assignments'
import {assignments,blank,copyKey,empty,guideKey,labels,summary,writeup,
  type Annotation,type Copy,type Guide,type GuideInfo,type Reflection} from './record'
import './writing.css'

type Work=Week['assignment']
type Inputs={row:WeekEntry,work:Work}
type Details={info:GuideInfo,guide:Guide,work:Work}

function Evidence({info,instruction,criteria,i}:{info:GuideInfo,instruction:string,criteria:string,i:number}){
  const [assessment,save]=useSaved<Annotation>(guideKey(info,i),blank)
  return <li className="stack-tight">
    <p>{instruction}</p>
    <p className="inkline">{criteria}</p>
    <label className="field">Evidence for point {i+1}
      <select value={assessment.mark} onChange={e=>{
        const mark=e.target.value as Annotation['mark']
        save(r=>({...r,mark}))
      }}>
        {(['','shown','revise','unsure'] as const).map(m=><option key={m} value={m}>{labels[m]}</option>)}
      </select>
    </label>
    <label className="field">Line or page reference {i+1} (optional)
      <textarea rows={2} maxLength={700} placeholder="Quote your work or note what to fix." value={assessment.evidence}
        onChange={e=>{const evidence=e.target.value;save(r=>({...r,evidence}))}}/>
    </label>
  </li>
}

function ReviewNotes({info,guide,work}:Details){
  const db=useVault()
  const [reflection,save]=useSaved<Reflection>(guideKey(info),empty)
  const {shown,revisit,unread}=summary(assignments(db,info))
  return <div className="stack assignment-notes">
    <section className="stack head-rule">
      <h3>Find the flaw</h3>
      <p>Read this sample answer. Which step would you question?</p>
      <blockquote>{guide.excerpt}</blockquote>
      <label className="field">Your diagnosis (optional)
        <textarea rows={3} maxLength={1800} value={reflection.response}
          onChange={e=>{const response=e.target.value;save(r=>({...r,response}))}}/>
      </label>
      <button type="button" className="link" aria-expanded={reflection.revealed}
        onClick={()=>save(r=>({...r,revealed:!r.revealed}))}>
        {reflection.revealed?'Hide explanation':'Compare your diagnosis'}
      </button>
      {reflection.revealed&&<div className="sheet stack-tight">
        <h4>Where the argument breaks</h4>
        <p>{guide.diagnosis}</p>
        <h4>A corrected argument</h4>
        <p>{guide.revision}</p>
      </div>}
    </section>
    <section className="stack-tight head-rule">
      <h3>Check your evidence</h3>
      <p>Find the line in your work that supports each point. Mark anything you still need to justify.</p>
      <p className="caption" role="status">{shown} shown · {revisit} to revisit · {unread} unchecked. These are your own marks.</p>
      <Fold title="Review each point">
        <ol className="evidence-lines">{guide.criteria.map((criterion,i)=>
          <Evidence key={i} info={info} i={i} criteria={criterion} instruction={work.deliverables[i]}/>
        )}</ol>
      </Fold>
    </section>
  </div>
}

function DownloadNotes({row,work,info}:Inputs&{info?:GuideInfo}){
  const db=useVault()
  function saveFile(){
    const notes=writeup(db,row,work,info)
    const url=URL.createObjectURL(new Blob([notes],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=url
    a.download='assignment-'+row.course+'-'+row.id+'.txt'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  return <button type="button" className="link worksheet-button" onClick={saveFile}>
    <Download size={16} aria-hidden/>Download assignment notes
  </button>
}

export default function Review({row,work}:Inputs){
  const db=useVault()
  const original=db.get<Copy>(copyKey(row))
  const pub=writing.find(p=>p.course===row.course)
  const item=pub?.items.find(t=>t.week===row.id)
  const info=item?{...item,row}:undefined
  const Page=useMemo(()=>{
    if(!pub||!item)return null
    return lazy(async()=>{
      const guide=(await pub.read()).find(g=>g.week===item.week)!
      return {default:(props:{info:GuideInfo,work:Work})=><ReviewNotes {...props} guide={guide}/>}
    })
  },[item,pub])
  return <section className="stack assignment-saved">
    {original?.text.trim()?<Fold title={original.reviewed?'Saved after opening the review':'Your work at first review'}>
      <p className="draft-lines" tabIndex={0}>{original.text}</p>
      <p className="caption">Edit your answer above. This copy stays the same.</p>
    </Fold>:<p className="caption">{original?'No text was entered when you opened the review. Use your paper solution or write your reasoning above.':
      'You opened this review before draft comparisons were available. Your current notes are still editable.'}</p>}
    {info&&Page&&<Suspense fallback={<p role="status">Opening assignment notes…</p>}><Page info={info} work={work}/></Suspense>}
    <div className="actions"><a href="#assignment-work">Revise your work</a><DownloadNotes row={row} work={work} info={info}/></div>
  </section>
}
