import {useState,type ReactNode} from 'react'
import {Link,shortDate} from '../core/route'
import {milestones,type Recheck} from '../core/learningChanges'
import {titleFor} from '../course/catalog'
import type {Attempt,Evidence} from '../core/study'
import {Fold} from '../ui/base'
import {ReviewItem,statusText} from '../ui/problem'

const recorded=new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'})
function Answer({a,children}:{a:Attempt,children:ReactNode}){
  return <section className="stack-tight sub-rule">
    <h3 className="minor">{children}</h3>
    <p className="caption"><time dateTime={new Date(a.at).toISOString()}>{recorded.format(a.at)}</time> · {statusText(a)}</p>
    <ReviewItem a={a}/>
  </section>
}

function Comparison({pair}:{pair:Recheck}){
  const {before,after,step,sameSetup}=pair
  const [show,set]=useState(false)
  return <Fold title={<span>{step??'Another version of the same task'}<br/>
    <small>{shortDate(before.at)} → {shortDate(after.at)} · {sameSetup?'Same setup':'Different setup'}</small></span>}
    whenOpened={()=>set(true)}>
    {show&&<div className="stack">
      <p>{sameSetup?'Both questions used the same setup.':
        'The second question asked you to use the same step in a different setup.'} You got the second one right on your first try without a hint or solution.</p>
      <Answer a={before}>Earlier response</Answer>
      <Answer a={after}>Independent check</Answer>
    </div>}
  </Fold>
}

export function AnswerHistory({e,pairs}:{e:Evidence,pairs:Recheck[]}){
  const {independent,retained}=milestones(e)
  const [show,set]=useState(false)
  if(!pairs.length&&!independent)return null
  return <section className="stack head-rule" aria-labelledby="evidence-steps">
    <h2 id="evidence-steps">What changed?</h2>
    {pairs.length>0&&<div>
      <p>Compare your answers to two questions that tested the same decision. Each pair shows one earlier miss and a fresh check.</p>
      {pairs.map(pair=><Comparison key={pair.after.id} pair={pair}/>)}
    </div>}
    {independent&&<Fold title="Which answers established independence?" whenOpened={()=>set(true)}>
      {show&&<div className="stack">
        <p>You solved two different kinds of problem on the first try without help. At least one required applying the idea.</p>
        <Answer a={independent.applied}>Application</Answer>
        <Answer a={independent.other}>Another problem family</Answer>
        {retained&&<><p>At least a week later, you solved an unfamiliar application in a separate session.</p>
          <Answer a={retained}>Retention check</Answer></>}
      </div>}
    </Fold>}
  </section>
}

export function RecentChanges({pairs}:{pairs:Recheck[]}){
  const [all,set]=useState(false)
  const recent=new Map<string,Recheck>()
  for(const pair of pairs){
    const id=pair.after.item.skill
    if(!recent.has(id))recent.set(id,pair)
  }
  if(!recent.size)return null
  return <section className="head-rule stack" aria-labelledby="recent-changes">
    <h2 id="recent-changes">Where did I improve?</h2>
    <p>These are steps you missed and then got right on a fresh question without help. Open a skill to compare the two answers.</p>
    <div>{[...recent].slice(0,all?recent.size:3).map(([id,{after,step,sameSetup}])=>
      <Link key={id} href={'/progress/'+id+'#evidence-steps'} className="ruled-row">
        <span>{titleFor(id)}<small>{step??'Same task, new question'} · {sameSetup?'Same setup':'Different setup'}</small></span>
        <small>{shortDate(after.at)}</small>
      </Link>)}</div>
    {recent.size>3&&<button type="button" className="link" aria-expanded={all} onClick={()=>set(!all)}>
      {all?'Show recent checks':'Show all '+recent.size+' skills with a fresh check'}
    </button>}
  </section>
}
