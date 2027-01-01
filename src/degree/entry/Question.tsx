import {useId,useLayoutEffect,useRef,useState} from 'react'
import {Link} from '../../core/route'
import {useSaved,useVault} from '../../core/vault'
import {Fold} from '../../ui/base'
import {Measured} from '../Measured'
import {useStudyHelp} from '../useStudyHelp'
import {Diagram,type Drawing} from '../figures/Ink'
import {WarmUps} from './Preparation'
import {assignmentFor} from './assignment'
import {Equation} from '../Equation'
import {Steps} from '../WeekReader'
import {evaluate,answerGuide} from '../mark'
import {Conversion} from '../Conversion'
import {displayed} from '../choices'
import type {Exercise} from '../types'
import {blank,descriptions,entryKey,formatAnswer,outcome,recordResponse,
  type Draft,type Response,type Stage,type SubjectCheck} from './record'
import type {Entry} from './types'

function Result({task,reply}:{task:Exercise,reply:Response}){
  const state=outcome(task,reply)
  const result=evaluate(task,reply.entry)
  const generic=task.kind==='number'&&result.state==='miss'&&result.note.startsWith('Check the givens')
  return <>
    <div className="inkline stack-tight" tabIndex={-1} id="response">
      <h3>{descriptions[state]}</h3>
      {!reply.skipped&&<p className="entry-answer">Your answer · {formatAnswer(task,reply)}</p>}
      {!reply.skipped&&<Conversion task={task} entry={reply.entry}/>}
      {(reply.helped||reply.confidence)&&<small>{[reply.helped?'Hint opened':'',reply.confidence==='sure'?'Felt sure':reply.confidence==='unsure'?'Felt unsure':''].filter(Boolean).join(' · ')}</small>}
      {state==='skip'?<p>Start with the example below. This skip stays in your study record.</p>:
        <p>{generic?task.hint:result.note}</p>}
    </div>
    <Fold title="Worked solution">
      <Steps rows={task.solution}/>
      {result.note!==task.check&&<p className="caption">{task.check}</p>}
    </Fold>
  </>
}

export function Question({row,i,entry,stage,reply}:{row:SubjectCheck,i:number,entry:Entry,stage:Stage,reply?:Response}){
  return <FirstAttempt task={entry.checks[stage==='initial'?0:1]} reply={reply}
    drawing={entry.drawings?.[stage==='initial'?'a':'b']}
    field={part=>entryKey(row,i,stage,part)}/>
}

export function FirstAttempt({task,reply,field:key,prepare,drawing}:{task:Exercise,reply?:Response,drawing?:Drawing,
  field:(part:'draft'|'hint'|'answer')=>string,prepare?:(r:Response)=>Response}){
  const id=useId(),db=useVault()
  const [draft,save]=useSaved<Draft>(key('draft'),blank)
  const [helped,hint]=useSaved(key('hint'),false)
  const help=useStudyHelp(helped,()=>hint(true))
  const [warning,warn]=useState('')
  const move=useRef(false)
  useLayoutEffect(()=>{
    if(move.current&&reply){
      move.current=false
      document.getElementById('response')?.focus()
    }
  },[reply])
  function change(patch:Partial<Draft>){
    warn('')
    save(prev=>({...prev,...patch}))
  }
  function check(skip:boolean){
    const answer=recordResponse(task,draft,helped,skip)
    if(!answer){
      warn(evaluate(task,draft.entry).note)
      document.getElementById(id+'-value')?.focus()
      return
    }
    move.current=true
    if(!db.put(key('answer'),prepare?prepare(answer):answer)){
      move.current=false
      warn('Couldn’t save this response. Check for an earlier answer before trying again.')
      return
    }
  }
  return <>
    <p id={id} className="entry-prompt"><Measured text={task.prompt}/></p>
    <Diagram item={drawing} folio="Problem"/>
    {task.math&&<Equation value={task.math} wrap/>}
    {reply?<Result task={task} reply={reply}/>:<form className="stack" onSubmit={e=>{e.preventDefault();check(false)}}>
      {task.kind==='number'?<div className="stack-tight">
        <label htmlFor={id+'-value'}>{task.label}{task.unit?' ('+task.unit+')':''}</label>
        <input id={id+'-value'} type="text" maxLength={100} spellCheck={false} autoCapitalize="off"
          value={draft.entry} onChange={e=>change({entry:e.target.value})} autoComplete="off"
          aria-invalid={warning?true:undefined} aria-describedby={id+' '+id+'-range'+(warning?' '+id+'-error':'')}/>
        <small id={id+'-range'}>{answerGuide(task)}</small>
      </div>:<fieldset className="choices" aria-labelledby={id} aria-describedby={warning?id+'-error':undefined}>
        {displayed(task).map(({option,index},position)=><label key={index}><input type="radio" name={id} value={String(index)}
          id={position===0?id+'-value':undefined} aria-invalid={warning?true:undefined} aria-describedby={warning?id+'-error':undefined}
          checked={draft.entry===String(index)} onChange={()=>change({entry:String(index)})}/><span><Measured text={option.text}/></span></label>)}
      </fieldset>}
      <label className="field entry-confidence">How sure are you?
        <select value={draft.confidence} onChange={e=>change({confidence:e.target.value as Draft['confidence']})}>
          <option value="">Leave blank</option><option value="sure">I’m sure</option><option value="unsure">I’m unsure</option>
        </select>
      </label>
      <small>Checking or skipping saves your first response. A hint marks it as guided.</small>
      {warning&&<p role="alert" className="oxide" id={id+'-error'}>{warning}</p>}
      <div className="actions">
        <button type="submit" className="primary">Check answer</button>
        <button className="link" {...help.trigger}>{help.open?'Hide hint':'Get a hint'}</button>
        <button type="button" className="link" onClick={()=>check(true)}>Skip and review</button>
      </div>
      {help.open&&<p className="inkline" id={help.id} role="status"><strong>Hint. </strong><Measured text={task.hint}/></p>}
    </form>}
  </>
}

export function AssignedReading({url}:{url:string}){
  const assigned=assignmentFor(url)
  return assigned?<div className="stack-tight entry-source">
    <span className="mini">{assigned.week}</span>
    <Link href={assigned.href}>{assigned.text}</Link>
    <small>{assigned.pdf}</small>
  </div>:null
}

export function Refresher({repair}:{repair:Entry['repair']}){
  return <section className="sheet stack">
    <span className="mini">Worked refresher</span>
    <h3>{repair.title}</h3>
    <p>{repair.why}</p>
    <Steps rows={repair.steps}/>
    <WarmUps items={repair.preparation} Steps={Steps} live/>
    <Link href={repair.url}>{repair.related??'Study the underlying idea'}</Link>
    <AssignedReading url={repair.url}/>
  </section>
}
