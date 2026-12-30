import type {Vault} from '../../core/vault'
import {stopKey,type GuidedItem,type Response} from './record'
import archive from './earlier.json' with {type:'json'}

type OldQuestion={prompt:string,math?:string,options:string[]}
export type EarlierExample=GuidedItem&{prompt:string,start:OldQuestion,pause:OldQuestion}
export type OldChoice={question:OldQuestion,stage:'start'|'pause',status:'Draft'|'Skipped'|'Your choice',text?:string}

// A position only has meaning in the original list of choices. Earlier
// work belongs to the reader, even when the assumptions have changed.
export function earlierSteps(db:Pick<Vault,'get'>,example:EarlierExample){
  const result:OldChoice[]=[]
  for(const stage of ['start','pause'] as const){
    const question=example[stage]
    const reply=db.get<Response>(stopKey(example,stage,'response'))
    if(reply){
      if(reply.choice===null)result.push({stage,question,status:'Skipped'})
      else result.push({stage,question,status:'Your choice',text:question.options[reply.choice]})
    }else{
      const draft=db.get<number>(stopKey(example,stage,'draft'))
      if(draft!=null)result.push({stage,question,status:'Draft',text:question.options[draft]})
      break
    }
  }
  return result
}

const former:EarlierExample[]=archive
export function priorExamples(db:Pick<Vault,'get'>,current:GuidedItem){
  return former.filter(row=>row.course===current.course&&row.week===current.week&&
    row.example===current.example&&row.edition!==current.edition)
    .map(example=>({example,steps:earlierSteps(db,example)})).filter(r=>r.steps.length)
}
