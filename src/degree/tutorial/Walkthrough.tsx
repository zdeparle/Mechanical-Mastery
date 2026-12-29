import {useId,useLayoutEffect,useRef} from 'react'
import {useVault} from '../../core/vault'
import {Fold} from '../../ui/base'
import {Equation} from '../../ui/formula'
import {displayed} from '../choices'
import {Steps} from '../WeekReader'
import type {Week} from '../types'
import {stopKey,type GuidedItem,type Phase,type Response} from './record'
import type {Fork,Tutorial} from './schema'

function Explanation({reply,question}:{reply:Response,question:Fork}){
  const selected=reply.choice===null?undefined:question.options[reply.choice]
  const best=question.options[question.correct]
  const match=reply.choice===question.correct
  return <div className="choice-reason stack-tight">
    <strong>{!selected?'Skipped':match?'That works.':'Check this step.'}</strong>
    {selected&&<><p>Your choice · {selected.text}</p><p>{selected.feedback}</p></>}
    {!match&&<><b>{best.text}</b><p>{best.feedback}</p></>}
    <Fold title="Compare the other answers">
      <div className="stack">{displayed(question).map(({option,index})=>index===reply.choice||index===question.correct?null:
        <div key={index}><b>{option.text}</b><p>{option.feedback}</p></div>)}</div>
    </Fold>
  </div>
}

function Decision({question,item,phase}:{question:Fork,item:GuidedItem,phase:Phase}){
  const db=useVault(),id=useId()
  const draftKey=stopKey(item,phase,'draft')
  const responseKey=stopKey(item,phase,'response')
  const selected=db.get<number>(draftKey)
  const reply=db.get<Response>(responseKey)
  const acted=useRef(false)
  const result=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    if(acted.current&&reply){
      acted.current=false
      result.current?.focus()
    }
  },[reply])
  function check(choice:number|null){
    if(reply||phase==='pause'&&!db.get(stopKey(item,'start','response')))return
    acted.current=true
    if(!db.put(responseKey,{choice}))acted.current=false
  }
  return <section className="stack-tight example-decision" aria-labelledby={id}>
    <h4>{phase==='start'?'Before you calculate':'Before the next step'}</h4>
    <p id={id}>{question.prompt}</p>
    {question.math&&<Equation value={question.math}/>}
    {reply?<div ref={result} tabIndex={-1} className="example-response" aria-label="Reasoning" role="group">
      <Explanation question={question} reply={reply}/>
    </div>:<form className="stack-tight" onSubmit={e=>{
      e.preventDefault()
      if(selected!==undefined)check(selected)
    }}>
      <fieldset className="choices" aria-labelledby={id}>
        {displayed(question).map(({index,option})=><label key={index}>
          <input type="radio" name={id} value={index} checked={selected===index} onChange={()=>db.put(draftKey,index)}/>
          <span>{option.text}</span>
        </label>)}
      </fieldset>
      <div className="actions">
        <button type="submit" className="primary" disabled={selected===undefined}>Check my reasoning</button>
        <button type="button" className="link" onClick={()=>check(null)}>Skip and read</button>
      </div>
    </form>}
  </section>
}

type Example=Week['worked'][number]
export default function Walkthrough({example,item,tutorial}:{example:Example,item:GuidedItem,tutorial:Tutorial}){
  const db=useVault()
  const start=db.get<Response>(stopKey(item,'start','response'))
  const pause=start&&db.get<Response>(stopKey(item,'pause','response'))
  return <div className="example-walk stack">
    <small>Choose an approach, read the first steps, then make a second decision. You can skip either one. These choices stay in your guided practice record.</small>
    <Decision item={item} phase="start" question={tutorial.start}/>
    {start&&<>
      <Steps rows={example.steps.slice(0,tutorial.after)}/>
      <Decision item={item} phase="pause" question={tutorial.pause}/>
      {pause&&<>
        <Steps rows={example.steps.slice(tutorial.after)}/>
        <p className="inkline">{example.check}</p>
        <a href="#problems" className="link">Try the problem set</a>
      </>}
    </>}
  </div>
}
