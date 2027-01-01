import {useState} from 'react'
import {go,Link,shortDate} from '../../../core/route'
import {calendarLabel,DAY} from '../../../core/study'
import {useVault} from '../../../core/vault'
import {Fold} from '../../../ui/base'
import {descriptions} from '../../entry/record'
import {field,level,practicePath,type Evidence} from './record'

function Start({result,goal}:{result:Evidence,goal?:string}){
  const db=useVault()
  const [error,warn]=useState('')
  const {method,next,independentAt,retainedAt,reviewDue}=result
  if(!next)return <small>{reviewDue?'You’ve used each fresh question in this set. Rebuild the argument on paper, then compare it with your last response.':
    'All four first responses are saved. Reopening one is a review.'}</small>
  if(next.blocked)return <small role="status">A response arrived before its opening record. Finish syncing or restoring this profile to continue.</small>
  const {from,due,edition,index,opened}=next
  const url=practicePath(method,edition,goal)
  if(opened!==undefined)return <Link href={url}>Continue application {index+1}</Link>
  function open(){
    const key=field(method,edition,'opened')
    if(db.get(key)||db.put(key,{from,due,offset:new Date().getTimezoneOffset()}))go(url)
    else warn('This device could not save the opening time. Check your storage before trying again.')
  }
  const earliest=independentAt!==undefined&&retainedAt===undefined?
    new Date(Math.ceil((independentAt+7*DAY)/60000)*60000):null
  return <>
    <small>{reviewDue?'Review due':('Next check · '+calendarLabel(due))} · Application {index+1} of {method.editions.length}</small>
    {earliest&&<small>For a seven-day check, first open the problem on or after {earliest.toLocaleString(undefined,{
      month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'
    })}. Waiting to submit an open question won’t count as a delay.</small>}
    <div><button className="secondary" type="button" onClick={open}>{reviewDue?'Try a new application':'Open early for practice'}</button></div>
    {error&&<p role="alert" className="oxide">{error}</p>}
  </>
}

export function Applications({results,goal}:{results:Evidence[],goal?:string}){
  if(!results.length)return null
  return <section className="head-rule stack" id="applications" aria-labelledby="apply-title">
    <h2 id="apply-title">Apply the method</h2>
    <p>Try the same idea in a new setting. Each question saves one first response and leaves your course marks unchanged.</p>
    {results.map(result=>{
      const {attempts,method,latest,retainedAt,independentAt}=result
      const repair=latest&&(!latest.verified||latest.state!=='correct')
      return <section className="stack-tight prior-method" key={method.editions[0]}>
        <span className="mini">Week {method.week} / {level(result)}</span>
        <h3>{method.title}</h3>
        <small>First responses counted · {result.fresh}{retainedAt!==undefined?' · Retained on '+shortDate(retainedAt):
          independentAt!==undefined?' · Independent on '+shortDate(independentAt):''}</small>
        {repair&&<p>{latest.verified?descriptions[latest.state]+' on the last application. ':'The timing of the last response is unclear. '}{method.repair.why}</p>}
        <Link href={method.repair.path}>{method.repair.title}</Link>
        <Start result={result} goal={goal}/>
        {attempts.length>0&&<Fold title="First responses">
          {attempts.map(r=><div className="stack-tight" key={r.edition}>
            <Link href={practicePath(method,r.edition,goal)}>
              Application {r.index+1} · {descriptions[r.state]}
            </Link>
            <small>Opened {shortDate(r.opened!)}{r.early?' · Early':''} · {r.state==='skip'?'Skipped':'Checked'} {shortDate(r.answered!)}</small>
            {!r.verified&&<small>The saved times do not establish the order of work. This answer stays in the record without adding to your independent checks.</small>}
          </div>)}
        </Fold>}
      </section>
    })}
    <Fold title="What the results mean">
      <p>These results describe one method. Two different applications answered correctly on the first try without a hint or an “unsure” rating establish independent work.</p>
      <p>Retention requires another such answer on an application first opened at least seven full days later. An early attempt can still be useful practice. A later miss flags a review and keeps earlier results on record.</p>
    </Fold>
  </section>
}
